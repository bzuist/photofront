import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { MessageService } from '../../core/services/message.service';
import { WebsocketService } from '../../core/services/websocket.service';
import { PhotographerService } from '../../core/services/photographer.service';
import { AuthService } from '../../core/services/auth.service';
import { MessageDto } from '../../models/message.model';

interface DialogEntry {
  userId: number;
  userName: string;
  lastMessage: string;
  lastTime: string;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss']
})
export class ChatComponent implements OnInit, OnDestroy, AfterViewChecked {
  @ViewChild('messagesEnd') messagesEnd!: ElementRef;

  dialogs: DialogEntry[] = [];
  messages: MessageDto[] = [];
  text = '';
  imageFile: File | null = null;
  uploading = false;
  loadingMessages = false;
  receiverId: number | null = null;
  receiverName = '';

  // Мой числовой ID — определяется из первого загруженного диалога
  private myId: number | null = null;
  private wsSub?: Subscription;
  private scrollNeeded = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private msgSvc: MessageService,
    private ws: WebsocketService,
    private photoSvc: PhotographerService,
    private auth: AuthService
  ) {}

  ngOnInit() {
    // Сначала загружаем все сообщения чтобы определить myId
    this.msgSvc.getMyMessages().subscribe(allMsgs => {
      this.resolveMyId(allMsgs);
      this.buildDialogs(allMsgs);

      // Теперь проверяем query params
      this.route.queryParams.subscribe(params => {
        const uid = params['userId'];
        if (uid && !isNaN(+uid)) {
          this.openDialog(+uid, params['userName'] || '');
        }
      });
    });

    this.wsSub = this.ws.connect().subscribe(msg => {
      if (this.receiverId &&
          (msg.senderId === this.receiverId || msg.receiverId === this.receiverId)) {
        const exists = this.messages.some(m => m.id === msg.id);
        if (!exists) {
          this.messages.push(msg);
          this.scrollNeeded = true;
        }
      }
      // Обновляем список диалогов
      this.msgSvc.getMyMessages().subscribe(allMsgs => {
        this.resolveMyId(allMsgs);
        this.buildDialogs(allMsgs);
      });
    });
  }

  /**
   * Определяем свой числовой ID из сообщений открытого диалога.
   * Логика: в диалоге с receiverId, мой ID — тот участник который НЕ равен receiverId.
   * Если диалог ещё не открыт — ищем в любом сообщении через email из JWT.
   */
  private resolveMyId(msgs: MessageDto[]) {
    if (this.myId !== null) return;

    // Если открыт диалог — определяем точно
    if (this.receiverId !== null && this.messages.length > 0) {
      const sample = this.messages[0];
      this.myId = sample.receiverId === this.receiverId
        ? sample.senderId
        : sample.receiverId;
      return;
    }

    // Иначе ищем через пересечение sender/receiver:
    // В любом сообщении один из участников — я.
    // Если найдём два сообщения с разными парами — тот ID который повторяется в обоих = мой.
    if (msgs.length >= 2) {
      const ids0 = new Set([msgs[0].senderId, msgs[0].receiverId]);
      const ids1 = new Set([msgs[1].senderId, msgs[1].receiverId]);
      for (const id of ids0) {
        if (ids1.has(id)) { this.myId = id; return; }
      }
    }

    // Если только одно сообщение — не можем определить, оставляем null
  }

  private buildDialogs(msgs: MessageDto[]) {
    if (this.myId === null) {
      // Не знаем кто мы — не можем правильно построить список
      return;
    }

    const map = new Map<number, DialogEntry>();

    for (const m of msgs) {
      const iAmSender = m.senderId === this.myId;
      const otherId   = iAmSender ? m.receiverId : m.senderId;
      const otherName = iAmSender ? '' : m.senderName;

      // msgs отсортированы DESC — первое вхождение = последнее сообщение
      if (!map.has(otherId)) {
        map.set(otherId, {
          userId: otherId,
          userName: otherName || this.dialogs.find(d => d.userId === otherId)?.userName || `#${otherId}`,
          lastMessage: m.content || '📎 Фото',
          lastTime: m.createdAt
        });
      }
    }

    this.dialogs = Array.from(map.values());
  }

  loadDialogs() {
    this.msgSvc.getMyMessages().subscribe(msgs => {
      this.resolveMyId(msgs);
      this.buildDialogs(msgs);
    });
  }

  openDialog(userId: number, userName: string) {
    this.receiverId = userId;
    this.receiverName = userName;
    this.loadingMessages = true;
    this.router.navigate([], { queryParams: { userId }, replaceUrl: true });

    this.msgSvc.getDialog(userId).subscribe(msgs => {
      this.messages = msgs;

      // Определяем myId из этого диалога — здесь мы точно знаем receiverId
      if (this.myId === null && msgs.length > 0) {
        const sample = msgs[0];
        // В диалоге с userId один участник — userId, другой — мы
        this.myId = sample.senderId === userId ? sample.receiverId : sample.senderId;
        this.buildDialogs([]);  // перестроим при следующем loadDialogs
        this.loadDialogs();
      }

      // Подставляем имя собеседника из сообщений если не передано
      if (!userName && msgs.length > 0) {
        const incoming = msgs.find(m => m.senderId === userId);
        if (incoming) this.receiverName = incoming.senderName;
      }

      // Обновляем имя в списке диалогов
      const dialog = this.dialogs.find(d => d.userId === userId);
      if (dialog && this.receiverName) dialog.userName = this.receiverName;

      this.loadingMessages = false;
      this.scrollNeeded = true;
    });
  }

  send() {
    if (!this.receiverId) return;
    const content = this.text.trim();
    if (!content && !this.imageFile) return;

    if (this.imageFile) {
      this.uploading = true;
      this.photoSvc.uploadFile(this.imageFile).subscribe(fileName => {
        this.ws.send(this.receiverId!, content, fileName);
        this.text = '';
        this.imageFile = null;
        this.uploading = false;
      });
    } else {
      this.ws.send(this.receiverId!, content);
      this.text = '';
    }
  }

  onKey(e: KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); this.send(); }
  }

  onFile(e: any) { this.imageFile = e.target.files[0] ?? null; }
  removeFile() { this.imageFile = null; }

  imgUrl(name: string): string {
    return name.startsWith('http') ? name : `http://localhost:8080/uploads/${name}`;
  }

  isMine(msg: MessageDto): boolean {
    if (this.myId !== null) return msg.senderId === this.myId;
    // fallback: если receiverId открытого диалога совпадает с senderId — это не моё
    return this.receiverId !== null && msg.senderId !== this.receiverId;
  }

  ngAfterViewChecked() {
    if (this.scrollNeeded) {
      this.messagesEnd?.nativeElement?.scrollIntoView({ behavior: 'smooth' });
      this.scrollNeeded = false;
    }
  }

  ngOnDestroy() {
    this.wsSub?.unsubscribe();
    this.ws.disconnect();
  }
}