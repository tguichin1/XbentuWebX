import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CurrentUserService } from '../../auth/services/current-user.service';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatButtonModule],
  template: `
    <div class="home-container">
      <h1>Welcome, {{ displayName }}!</h1>
      <p>You are successfully logged in.</p>
      <p><small>{{ email }}</small></p>
      <button mat-raised-button color="warn" (click)="logout()">Logout</button>
    </div>
  `,
  styles: [`
    .home-container { 
      padding: 40px; text-align: center; color: white; 
      min-height: 100vh; background: linear-gradient(135deg, #1e1e1e, #2d2d2d); 
    }
    h1 { font-size: 3.5rem; margin-bottom: 20px; background: linear-gradient(90deg, #00ff88, #0099ff); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    small { color: #888; }
  `]
})
export class HomeComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  private currentUserService = inject(CurrentUserService);
  private router = inject(Router);

  displayName = 'User';
  email = '';

  ngOnInit() {
    this.currentUserService.currentUser$
      .pipe(takeUntil(this.destroy$))
      .subscribe(user => {
        this.displayName = user?.displayName || 'User';
        this.email = user?.email || '';
      });

    this.currentUserService.loadUserFromStorage();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  logout() {
    this.currentUserService.clearUser();
    this.router.navigate(['/login']);
  }
}