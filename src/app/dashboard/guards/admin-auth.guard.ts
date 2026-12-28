import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map, take } from 'rxjs';
import { AdminAuthService } from '../services/auth/admin-auth.service';

export const adminAuthGuard: CanActivateFn = (_route, state) => {
  const adminAuth = inject(AdminAuthService);
  const router = inject(Router);

  return adminAuth.isAdmin$.pipe(
    take(1),
    map((isAdmin) => {
      if (isAdmin) {
        return true;
      }

      return router.createUrlTree(
        ['/dashboard/login'],
        state.url && state.url !== '/dashboard' && state.url !== '/dashboard/overview'
          ? { queryParams: { returnUrl: state.url } }
          : undefined,
      );
    }),
  );
};
