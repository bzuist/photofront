import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from '../../core/services/message.service';
import { WebsocketService } from '../../core/services/websocket.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html'
})
export class ChatComponent implements OnInit {

  messages: any[] = [];
  messageText: string = '';
  imageFile: File | null = null;
  receiverId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private messageService: MessageService,
    private ws: WebsocketService
  ) {}

  ngOnInit(): void {
    this.receiverId = +this.route.snapshot.paramMap.get('id')!;
    this.loadMessages();
    this.ws.connect().subscribe(msg => {
      if (msg.senderId === this.receiverId || msg.receiverId === this.receiverId) {
        this.messages.push(msg);
      }
    });
  }

  loadMessages() {
    this.messageService.getDialog(this.receiverId).subscribe(msgs => this.messages = msgs);
  }

  sendMessage() {
    if (this.imageFile) {
      this.ws.upload(this.imageFile).subscribe(fileName => {
        this.ws.sendMessage(this.receiverId, this.messageText, fileName);
        this.messageText = '';
        this.imageFile = null;
      });
    } else {
      this.ws.sendMessage(this.receiverId, this.messageText);
      this.messageText = '';
    }
  }

  onFileChange(event: any) {
    this.imageFile = event.target.files[0];
  }
}
