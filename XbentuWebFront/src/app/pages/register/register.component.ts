import { Component, inject, AfterViewInit, ElementRef, OnInit } from '@angular/core';
import { FormsModule, NgForm, FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '../../auth/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,        
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  template: `
    <div class="login-container" #container>
      <mat-card class="login-card">
        <mat-card-header>
          <mat-card-title>Create Account</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="registerForm" (ngSubmit)="register()" #f="ngForm">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Display Name</mat-label>
              <input matInput formControlName="displayName" required />
              <mat-error *ngIf="registerForm.get('displayName')?.hasError('required')">
                Display name is required
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email" required />
              <mat-error *ngIf="registerForm.get('email')?.hasError('required')">
                Email is required
              </mat-error>
              <mat-error *ngIf="registerForm.get('email')?.hasError('email')">
                Please enter a valid email
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Password</mat-label>
              <input matInput type="password" formControlName="password" required />
              <mat-error *ngIf="registerForm.get('password')?.hasError('required')">
                Password is required
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Confirm Password</mat-label>
              <input matInput type="password" formControlName="confirmPassword" required />
              <mat-error *ngIf="registerForm.get('confirmPassword')?.hasError('required')">
                Please confirm your password
              </mat-error>
              <mat-error *ngIf="registerForm.hasError('passwordsDontMatch')">
                Passwords do not match
              </mat-error>
            </mat-form-field>

            <button mat-raised-button color="accent" type="submit" class="full-width"
                    [disabled]="registerForm.invalid || isLoading">
              {{ isLoading ? 'Creating Account...' : 'Register' }}
            </button>

            <div class="mt-3 text-center">
              <a routerLink="/login" class="text-link">Already have an account? Login</a>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    /* Your existing beautiful styles stay 100% unchanged */
    .login-container {
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #121212;
    }
    .login-card { 
      width: 0px; 
      opacity: 0;
      transform: translateY(1200px) rotateX(360deg) rotateY(180deg);
      animation: grow 3s ease-out forwards, glow 1s infinite alternate;
      transition: opacity 2s ease-out, transform 1.5s ease-out;
    }
    .login-card.visible {
      opacity: 1;
      transform: translateY(0) rotateX(0deg) rotateY(0deg);
      box-shadow: 0 0 60px rgba(0, 150, 50, 0.8);
    }
    @keyframes glow { to { box-shadow: 0 0 200px rgba(0, 50, 150, 1); } }
    @keyframes grow { from { width: 0px; } to { width: 500px; } }
    .full-width { width: 100%; margin: 10px 0; }
    .text-link { color: #90caf9; text-decoration: none; }
    .text-link:hover { text-decoration: underline; }
    .mt-3 { margin-top: 1rem; }
  `]
})
export class RegisterComponent implements AfterViewInit, OnInit {
  private el = inject(ElementRef);
  private auth = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  registerForm!: FormGroup;
  isLoading = false;

  ngOnInit() {
    this.registerForm = this.fb.group({
      displayName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordsMatch });
  }

  passwordsMatch(group: FormGroup) {
    const password = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return password === confirm ? null : { passwordsDontMatch: true };
  }

  ngAfterViewInit(): void {
    requestAnimationFrame(() => {
      this.el.nativeElement.querySelector('.login-card')?.classList.add('visible');
    });
  }

  register() {
    if (this.registerForm.invalid) return;

    this.isLoading = true;

    const { displayName, email, password } = this.registerForm.value;

    this.auth.register({ email, displayName, password })
      .subscribe({
        next: () => this.router.navigate(['/home']),
        error: (err) => {
          this.isLoading = false;
          alert('Registration failed: ' + (err.error ?? 'Please try again'));
        },
        complete: () => this.isLoading = false
      });
  }
}