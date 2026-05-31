import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MessageDto } from '../../models/message.model';

const API = 'http://localhost:8080/api/messages';

@Injectable({ providedIn: 'root' })
export class MessageService {
  constructor(private http: HttpClient) {}

  getDialog(userId: number): Observable<MessageDto[]> {
    return this.http.get<MessageDto[]>(`${API}/dialog/${userId}`);
  }

  getMyMessages(): Observable<MessageDto[]> {
    return this.http.get<MessageDto[]>(API);
  }

  send(receiverId: number, content: string, imageUrl?: string): Observable<void> {
    return this.http.post<void>(API, { receiverId, content, imageUrl });
  }
}
