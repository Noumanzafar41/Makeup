import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AdminUser, LoginResponse } from './models';

const TOKEN_KEY = 'lumiere_admin_token';
const ADMIN_KEY = 'lumiere_admin_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  readonly admin = signal<AdminUser | null>(this.readAdmin());
  readonly isAuthenticated = computed(() => !!this.admin() && !!this.getToken());

  login(email: string, password: string) {
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/auth/login`, { email, password })
      .pipe(
        tap((response) => {
          localStorage.setItem(TOKEN_KEY, response.token);
          localStorage.setItem(ADMIN_KEY, JSON.stringify(response.admin));
          this.admin.set(response.admin);
        })
      );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ADMIN_KEY);
    this.admin.set(null);
    this.router.navigate(['/admin/login']);
  }

  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  private readAdmin(): AdminUser | null {
    const raw = localStorage.getItem(ADMIN_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AdminUser;
    } catch {
      return null;
    }
  }
}
