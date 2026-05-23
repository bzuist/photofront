import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  private api = 'http://localhost:8080/api/messages';

  constructor(@Inject(HttpClient) private http: HttpClient) {}

  getDialog(userId: number) {
    return this.http.get(`${this.api}/${userId}`);
  }
}