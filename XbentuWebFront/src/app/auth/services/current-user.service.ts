import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { AuthResponseDto } from './auth.service';

export interface CurrentUser {
  displayName: string;
  email: string;
  token: string;
  refreshToken?: string;
  expiresAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CurrentUserService {
  private currentUserSubject = new BehaviorSubject<CurrentUser | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  get currentUser(): CurrentUser | null {
    return this.currentUserSubject.value;
  }

  setUser(userData: AuthResponseDto) {  
    const user: CurrentUser = {
      displayName: userData.displayName || userData.email.split('@')[0],
      email: userData.email,
      token: userData.token,
      refreshToken: userData.refreshToken,
      expiresAt: userData.expires
    };

    this.currentUserSubject.next(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  loadUserFromStorage() {
    const saved = localStorage.getItem('currentUser');
    if (saved) {
      this.currentUserSubject.next(JSON.parse(saved));
    }
  }

  clearUser() {
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
  }
}