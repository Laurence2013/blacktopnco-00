import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map, take } from 'rxjs';
import { AdminAuthService } from '../services/auth/admin-auth.service';

export const adminGuestGuard: CanActivateFn = () => {
  const adminAuth = inject(AdminAuthService);
  const router = inject(Router);

  return adminAuth.isAdmin$.pipe(
    take(1),
    map((isAdmin) => (isAdmin ? router.createUrlTree(['/dashboard/overview']) : true)),
  );
};
