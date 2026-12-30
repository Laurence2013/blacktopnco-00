import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID, Service } from '@angular/core';
import { doc, getDoc } from 'firebase/firestore';
import { catchError, from, map, Observable, of, shareReplay } from 'rxjs';
import { FirebaseService } from '../../../services/firebase.service';
import { FinanceLinksDoc } from '../../interfaces/finance-links.interface';

function isSafeHttpUrl(url: unknown): url is string {
  return typeof url === 'string' && /^https?:\/\//.test(url);
}

@Service()
export class FinanceLinksService {
  private readonly firebase = inject(FirebaseService);
  private readonly platformId = inject(PLATFORM_ID);
  private financeLinksCache$: Observable<FinanceLinksDoc | null> | null = null;

  public getFinanceLinks(): Observable<FinanceLinksDoc | null> {
    if (!isPlatformBrowser(this.platformId)) {
      return of(null);
    }

    if (!this.financeLinksCache$) {
      const linksRef = doc(this.firebase.firestore, 'settings-00', 'finance-links');
      this.financeLinksCache$ = from(getDoc(linksRef)).pipe(
        map((snapshot) => {
          if (!snapshot.exists()) {
            return null;
          }
          const data = snapshot.data() as Partial<FinanceLinksDoc>;
          if (!isSafeHttpUrl(data.ledgerSheetUrl) || !isSafeHttpUrl(data.proFormasSheetUrl)) {
            return null;
          }
          return {
            ledgerSheetUrl: data.ledgerSheetUrl,
            proFormasSheetUrl: data.proFormasSheetUrl,
          };
        }),
        catchError((error: unknown) => {
          console.error('[FinanceLinksService] Failed to fetch settings-00/finance-links:', error);
          this.financeLinksCache$ = null;
          return of(null);
        }),
        shareReplay({ bufferSize: 1, refCount: false }),
      );
    }

    return this.financeLinksCache$;
  }
}
