import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../auth/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="login-container">
      <mat-card class="login-card">
        <mat-card-header>
          <mat-card-title>Welcome Back</mat-card-title>
        </mat-card-header>
        <mat-card-content>

          <form (ngSubmit)="login()" #loginForm="ngForm">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput type="email" [(ngModel)]="email" name="email" required />
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Password</mat-label>
              <input matInput type="password" [(ngModel)]="password" name="password" required />
            </mat-form-field>

            <button mat-raised-button color="primary" type="submit" class="full-width"
                    [disabled]="!loginForm.valid || isLoading">
              <span *ngIf="!isLoading">Login</span>
              <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
            </button>

            <div class="error-msg" *ngIf="errorMessage">
              {{ errorMessage }}
            </div>

            <div class="mt-3 text-center">
              <a routerLink="/register" class="text-link">Don't have an account? Register</a>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .login-container { 
      height: 100vh; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      background: #121212; 
    }
    .login-card { 
      width: 420px; 
      padding: 20px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.5);
    }
    .full-width { width: 100%; margin: 12px 0; }
    .error-msg {
      color: #ff6b6b;
      text-align: center;
      margin-top: 16px;
      font-size: 0.9rem;
    }
    .text-link { color: #90caf9; text-decoration: none; }
    .text-link:hover { text-decoration: underline; }
    .mt-3 { margin-top: 1rem; }
  `]
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  isLoading = false;
  errorMessage = '';

  login() {
    if (!this.email || !this.password) return;

    this.isLoading = true;
    this.errorMessage = '';

    this.auth.login({ email: this.email.trim(), password: this.password })
      .subscribe({
        next: () => {
          this.isLoading = false;
          this.router.navigate(['/home']);
        },
        error: (err) => {
          this.isLoading = false;
          const msg = err.error?.message 
                   || err.error 
                   || err.message 
                   || 'Login failed. Please check your credentials.';
          this.errorMessage = msg;
          console.error('Login error:', err);
        }
      });
  }
}