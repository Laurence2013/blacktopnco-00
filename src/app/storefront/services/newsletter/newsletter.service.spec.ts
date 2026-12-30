import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { FirebaseService } from '../../../services/firebase.service';
import { NewsletterService } from './newsletter.service';

describe('NewsletterService', () => {
  it('rejects subscription attempts on the server platform without calling Firestore', async () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: PLATFORM_ID, useValue: 'server' },
        { provide: FirebaseService, useValue: { firestore: {} } },
      ],
    });

    const service = TestBed.inject(NewsletterService);

    await expect(firstValueFrom(service.subscribe('test@example.com', 'shop'))).rejects.toThrow(
      'Newsletter sign-up is only available in the browser.',
    );
  });

  it('rejects empty email or disallowed sourceRoute before touching Firestore', async () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: PLATFORM_ID, useValue: 'browser' },
        { provide: FirebaseService, useValue: { firestore: {} } },
      ],
    });

    const service = TestBed.inject(NewsletterService);

    await expect(firstValueFrom(service.subscribe('   ', 'shop'))).rejects.toThrow(
      'Invalid newsletter subscription details.',
    );
    await expect(
      firstValueFrom(service.subscribe('test@example.com', 'unknown-route')),
    ).rejects.toThrow('Invalid newsletter subscription details.');
  });
});
