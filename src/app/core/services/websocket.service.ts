import { Injectable } from '@angular/core';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { Observable, Subject } from 'rxjs';
import { MessageDto } from '../../models/message.model';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class WebsocketService {
  private client?: Client;
  private messages$ = new Subject<MessageDto>();

  constructor(private auth: AuthService) {}

  connect(): Observable<MessageDto> {
    const token = this.auth.getToken();

    this.client = new Client({
      webSocketFactory: () =>
        new SockJS(`http://localhost:8080/ws?token=${token}`),
      reconnectDelay: 5000
    });

    this.client.onConnect = () => {
      this.client!.subscribe('/user/queue/messages', msg => {
        this.messages$.next(JSON.parse(msg.body));
      });
    };

    this.client.activate();
    return this.messages$.asObservable();
  }

  send(receiverId: number, content: string, imageUrl?: string) {
    this.client?.publish({
      destination: '/app/chat',
      body: JSON.stringify({ receiverId, content, imageUrl })
    });
  }

  disconnect() {
    this.client?.deactivate();
  }
}
