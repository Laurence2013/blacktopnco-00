import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID, Service } from '@angular/core';
import { collection, getDocs } from 'firebase/firestore';
import { catchError, from, map, Observable, of } from 'rxjs';
import { FirebaseService } from '../../../../services/firebase.service';
import { MasterCashbookDoc } from '../interfaces/master-cashbook-doc.interface';

@Service()
export class LedgerService {
  private readonly firebase = inject(FirebaseService);
  private readonly platformId = inject(PLATFORM_ID);

  public getMasterCashbookDocs(): Observable<MasterCashbookDoc[]> {
    if (!isPlatformBrowser(this.platformId)) {
      return of([]);
    }

    const cashbookRef = collection(this.firebase.firestore, 'master-cashbook-00');
    return from(getDocs(cashbookRef)).pipe(
      map((snapshot) =>
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<MasterCashbookDoc, 'id'>),
        })),
      ),
      catchError((error: unknown) => {
        console.error('[LedgerService] Failed to fetch master-cashbook-00:', error);
        return of([]);
      }),
    );
  }
}
