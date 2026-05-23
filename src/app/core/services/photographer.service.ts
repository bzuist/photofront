import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PhotographerService {

  private api = 'http://localhost:8080/api/photographers';

  constructor(@Inject(HttpClient) private http: HttpClient) {}

  getAll(page = 0, size = 10): Observable<any> {
    return this.http.get(`${this.api}?page=${page}&size=${size}`);
  }

  search(params: any): Observable<any> {

    return this.http.get(`${this.api}/search`, {
      params
    });
  }

  create(data: any): Observable<any> {
    return this.http.post(`${this.api}/me`, data);
  }

  update(data: any): Observable<any> {
    return this.http.put(`${this.api}/me`, data);
  }
}