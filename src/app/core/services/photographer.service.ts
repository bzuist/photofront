import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PhotographerDto, Page } from '../../models/photographer.model';

const API = 'http://localhost:8080/api/photographers';

@Injectable({ providedIn: 'root' })
export class PhotographerService {
  constructor(private http: HttpClient) {}

  getAll(page = 0, size = 12): Observable<Page<PhotographerDto>> {
    return this.http.get<Page<PhotographerDto>>(API, {
      params: { page, size }
    });
  }

  search(city?: string, price?: number, serviceType?: string, page = 0, size = 12): Observable<Page<PhotographerDto>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (city) params = params.set('city', city);
    if (price != null) params = params.set('price', price);
    if (serviceType) params = params.set('serviceType', serviceType);
    return this.http.get<Page<PhotographerDto>>(`${API}/search`, { params });
  }

  getMe(): Observable<PhotographerDto> {
    return this.http.get<PhotographerDto>(`${API}/me`);
  }

  uploadFile(file: File): Observable<string> {
    const fd = new FormData();
    fd.append('file', file);
    return this.http.post('http://localhost:8080/api/files/upload', fd, { responseType: 'text' });
  }
}
