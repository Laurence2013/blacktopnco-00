import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { email, form, FormField, required } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, EMPTY, finalize } from 'rxjs';
import { AdminAuthService } from '../services/auth/admin-auth.service';

interface AdminLoginModel {
  email: string;
  password: string;
}

function getSafeReturnUrl(candidate: string | null): string {
  if (candidate && candidate.startsWith('/dashboard') && !candidate.startsWith('/dashboard/login')) {
    return candidate;
  }
  return '/dashboard/overview';
}

function mapAuthError(error: unknown): string {
  if (error instanceof Error) {
    if (error.message.includes('admin access')) {
      return error.message;
    }
    if (
      error.message.includes('auth/invalid-credential') ||
      error.message.includes('auth/wrong-password') ||
      error.message.includes('auth/user-not-found')
    ) {
      return 'Invalid email or password.';
    }
  }
  return 'Sign-in failed. Check your credentials and ensure the Auth Emulator is running.';
}

@Component({
  selector: 'app-admin-login',
  imports: [FormField, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class AdminLoginComponent {
  private readonly adminAuth = inject(AdminAuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly credentials = signal<AdminLoginModel>({
    email: '',
    password: '',
  });

  protected readonly loginForm = form(this.credentials, (schemaPath) => {
    required(schemaPath.email, { message: 'Email is required.' });
    email(schemaPath.email, { message: 'Enter a valid email address.' });
    required(schemaPath.password, { message: 'Password is required.' });
  });

  protected onSubmit(event: Event): void {
    event.preventDefault();

    if (this.loginForm().invalid()) {
      this.errorMessage.set('Please enter a valid email and password.');
      return;
    }

    const { email: emailValue, password } = this.credentials();
    this.submitting.set(true);
    this.errorMessage.set(null);

    const targetUrl = getSafeReturnUrl(this.route.snapshot.queryParamMap.get('returnUrl'));

    this.adminAuth
      .signIn(emailValue.trim(), password)
      .pipe(
        catchError((error: unknown) => {
          this.errorMessage.set(mapAuthError(error));
          return EMPTY;
        }),
        finalize(() => this.submitting.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        void this.router.navigateByUrl(targetUrl);
      });
  }
}
