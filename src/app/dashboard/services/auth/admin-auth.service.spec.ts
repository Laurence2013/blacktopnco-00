import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { AdminAuthService } from './admin-auth.service';

describe('AdminAuthService', () => {
  it('emits false for isAdmin$ on server platform (SSR-safe)', async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });

    const service = TestBed.inject(AdminAuthService);
    expect(await firstValueFrom(service.isAdmin$)).toBe(false);
  });

  it('rejects signIn on server platform without browser Auth', async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });

    const service = TestBed.inject(AdminAuthService);
    await expect(firstValueFrom(service.signIn('admin@example.com', 'secret123'))).rejects.toThrow(
      'Authentication is only available in the browser.',
    );
  });
});
