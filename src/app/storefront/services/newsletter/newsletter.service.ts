import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID, Service } from '@angular/core';
import { addDoc, collection } from 'firebase/firestore';
import { from, map, Observable, throwError } from 'rxjs';
import { FirebaseService } from '../../../services/firebase.service';
import {
  NewsletterSourceRoute,
  NewsletterSubscriberDoc,
} from '../../interfaces/newsletter.interface';

const ALLOWED_SOURCE_ROUTES: ReadonlySet<string> = new Set<NewsletterSourceRoute>([
  'shop',
  'guides',
  'subscriptions',
  'cart',
  'account',
  'compare',
]);

@Service()
export class NewsletterService {
  private readonly firebase = inject(FirebaseService);
  private readonly platformId = inject(PLATFORM_ID);

  public emailSub(email: string, sourceRoute: string): Observable<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return throwError(
        () => new Error('Newsletter sign-up is only available in the browser.'),
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedRoute = sourceRoute.trim().toLowerCase();

    if (!normalizedEmail || !ALLOWED_SOURCE_ROUTES.has(normalizedRoute)) {
      return throwError(() => new Error('Invalid newsletter subscription details.'));
    }

    const payload: NewsletterSubscriberDoc = {
      email: normalizedEmail,
      sourceRoute: normalizedRoute as NewsletterSourceRoute,
      marketingConsent: true,
      subscribedAt: new Date().toISOString(),
    };

    const colRef = collection(this.firebase.firestore, 'newsletter-subscribers-00');
    return from(addDoc(colRef, payload)).pipe(map(() => undefined));
  }
}
