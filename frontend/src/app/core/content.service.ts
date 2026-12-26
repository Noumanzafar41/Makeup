import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly http = inject(HttpClient);

  sendContact(payload: { name: string; email: string; subject: string; message: string }) {
    return this.http.post<{ message: string }>(`${environment.apiUrl}/contact`, payload);
  }

  subscribe(email: string) {
    return this.http.post<{ message: string }>(`${environment.apiUrl}/newsletter`, { email });
  }
}
