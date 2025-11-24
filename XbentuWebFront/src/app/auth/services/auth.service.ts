import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { CurrentUserService } from './current-user.service';

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  email: string;
  displayName: string;
  password: string;
}

export interface AuthResponseDto {
  displayName?: string;
  email: string;
  token: string;
  refreshToken: string;
  expires: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);     
  private router = inject(Router);
  private currentUserService = inject(CurrentUserService);
  private apiUrl = '/api/auth';


  login(credentials: LoginDto): Observable<AuthResponseDto> {
    return this.http
      .post<AuthResponseDto>(`${this.apiUrl}/login`, credentials)
      .pipe(tap(response => this.currentUserService.setUser(response)));
  }

  register(data: RegisterDto) {
    return this.http
      .post<AuthResponseDto>(`${this.apiUrl}/register`, data)
      .pipe(tap(res => this.setSession(res)));
  }

  private setSession(res: AuthResponseDto) {
    localStorage.setItem('token', res.token);
    localStorage.setItem('refreshToken', res.refreshToken);
    localStorage.setItem('expiresAt', res.expires);
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    const expires = localStorage.getItem('expiresAt');
    return expires ? new Date().getTime() < new Date(expires).getTime() : false;
  }
}