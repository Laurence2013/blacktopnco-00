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

export function getSafeReturnUrl(candidate: string | null): string {
  if (candidate === null) {
    return '/dashboard/overview';
  }

  const trimmed = candidate.trim();
  const isDashboardPath = trimmed === '/dashboard' || trimmed.startsWith('/dashboard/');
  const isLoginPath =
    trimmed === '/dashboard/login' ||
    trimmed.startsWith('/dashboard/login/') ||
    trimmed.startsWith('/dashboard/login?');
  const hasUnsafeSequence = trimmed.includes('//') || trimmed.includes('\\');

  if (isDashboardPath && !isLoginPath && !hasUnsafeSequence) {
    return trimmed;
  }

  return '/dashboard/overview';
}

function extractFirebaseErrorCode(error: unknown): string | null {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    const code = (error as { code?: unknown }).code;
    if (typeof code === 'string') {
      return code;
    }
  }

  if (error instanceof Error) {
    const match = /\((auth\/[a-z0-9-]+)\)/.exec(error.message);
    if (match) {
      return match[1];
    }
  }

  return null;
}

export function mapAuthError(error: unknown): string {
  const code = extractFirebaseErrorCode(error);

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-email':
      return 'Invalid email or password.';
    case 'auth/too-many-requests':
      return 'Too many sign-in attempts. Please wait a few minutes and try again.';
    case 'auth/network-request-failed':
      return 'Network error while signing in. Please check your connection and try again.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
  }

  if (error instanceof Error && error.message.includes('admin access')) {
    return 'This account does not have admin access.';
  }

  return 'Sign-in failed. Please try again.';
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
