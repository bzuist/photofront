import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  private api = 'http://localhost:8080/api/messages';

  constructor(@Inject(HttpClient) private http: HttpClient) {}

  getDialog(id: number): Observable<any[]> {

  return this.http.get<any[]>(
    `${this.api}/dialog/${id}`
  );
}
}