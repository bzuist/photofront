import { Injectable } from '@angular/core';

import { Client } from '@stomp/stompjs';

import SockJS from 'sockjs-client';

import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {

  private client!: Client;

  private messages = new Subject<any>();

  connect(): Observable<any> {

    this.client = new Client({

      webSocketFactory: () =>
        new SockJS('http://localhost:8080/ws'),

      reconnectDelay: 5000
    });

    this.client.onConnect = () => {

      this.client.subscribe('/topic/messages', message => {

        this.messages.next(
          JSON.parse(message.body)
        );
      });
    };

    this.client.activate();

    return this.messages.asObservable();
  }

  sendMessage(
    receiverId: number,
    text: string,
    image?: string
  ) {

    this.client.publish({

      destination: '/app/chat',

      body: JSON.stringify({

        receiverId,

        text,

        image
      })
    });
  }

  upload(file: File): Observable<string> {

    const formData = new FormData();

    formData.append('file', file);

    return fetch(
      'http://localhost:8080/api/files/upload',
      {
        method: 'POST',
        body: formData
      }
    )
    .then(res => res.text()) as any;
  }
}