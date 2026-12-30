import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { firstValueFrom, Observable, of } from 'rxjs';
import { AdminAuthService } from '../services/auth/admin-auth.service';
import { adminGuestGuard } from './admin-guest.guard';

describe('adminGuestGuard', () => {
  function runGuard(isAdmin: boolean) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: AdminAuthService,
          useValue: { isAdmin$: of(isAdmin) },
        },
      ],
    });

    const router = TestBed.inject(Router);
    const result$ = TestBed.runInInjectionContext(() =>
      adminGuestGuard({} as never, { url: '/dashboard/login' } as RouterStateSnapshot),
    ) as Observable<boolean | UrlTree>;

    return { router, result$ };
  }

  it('redirects authenticated admins from /dashboard/login to /dashboard/overview', async () => {
    const { router, result$ } = runGuard(true);
    const result = await firstValueFrom(result$);

    expect(result instanceof UrlTree).toBe(true);
    expect(router.serializeUrl(result as UrlTree)).toBe('/dashboard/overview');
  });

  it('allows unauthenticated or non-admin users to access /dashboard/login', async () => {
    const { result$ } = runGuard(false);
    expect(await firstValueFrom(result$)).toBe(true);
  });
});
