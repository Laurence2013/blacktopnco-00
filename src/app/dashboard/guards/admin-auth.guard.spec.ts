import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { firstValueFrom, Observable, of } from 'rxjs';
import { AdminAuthService } from '../services/auth/admin-auth.service';
import { adminAuthGuard } from './admin-auth.guard';

describe('adminAuthGuard', () => {
  function runGuard(isAdmin: boolean, targetUrl: string) {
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
      adminAuthGuard({} as never, { url: targetUrl } as RouterStateSnapshot),
    ) as Observable<boolean | UrlTree>;

    return { router, result$ };
  }

  it('allows activation when user is an admin', async () => {
    const { result$ } = runGuard(true, '/dashboard/overview');
    expect(await firstValueFrom(result$)).toBe(true);
  });

  it('redirects to /dashboard/login when user is not an admin', async () => {
    const { router, result$ } = runGuard(false, '/dashboard');
    const result = await firstValueFrom(result$);

    expect(result instanceof UrlTree).toBe(true);
    expect(router.serializeUrl(result as UrlTree)).toBe('/dashboard/login');
  });

  it('preserves returnUrl query param when redirecting from a nested dashboard route', async () => {
    const { router, result$ } = runGuard(false, '/dashboard/finance/ledger');
    const result = await firstValueFrom(result$);

    expect(result instanceof UrlTree).toBe(true);
    expect(router.serializeUrl(result as UrlTree)).toBe(
      '/dashboard/login?returnUrl=%2Fdashboard%2Ffinance%2Fledger',
    );
  });
});
