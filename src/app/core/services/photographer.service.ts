import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { Photographer } from '../../models/photographer.model';

@Injectable({
  providedIn: 'root'
})
export class PhotographerService {

  private api = 'http://localhost:8080/api/photographers';

  private fileApi = 'http://localhost:8080/api/files';

  constructor(
    private http: HttpClient
  ) {}

  getAll(): Observable<any> {

    return this.http.get(this.api);
  }

  getMyProfile(): Observable<Photographer> {

    return this.http.get<Photographer>(
      `${this.api}/me`
    );
  }

  create(data: Photographer): Observable<Photographer> {

    return this.http.post<Photographer>(
      `${this.api}/me`,
      data
    );
  }

  update(data: Photographer): Observable<Photographer> {

    return this.http.put<Photographer>(
      `${this.api}/me`,
      data
    );
  }

  search(params: any): Observable<any> {

    return this.http.get(
      `${this.api}/search`,
      { params }
    );
  }

  uploadFile(file: File): Observable<string> {

    const formData = new FormData();

    formData.append('file', file);

    return this.http.post(
      `${this.fileApi}/upload`,
      formData,
      {
        responseType: 'text'
      }
    );
  }
}
