import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID, Service } from '@angular/core';
import { collection, getDocs } from 'firebase/firestore';
import { catchError, from, map, Observable, of } from 'rxjs';
import { FirebaseService } from '../../../services/firebase.service';
import {
  InputSectionDoc,
  SupplierQuoteDoc,
  UnitEconomicsSectionDoc,
} from '../../interfaces/pro-formas.interface';

@Service()
export class ProFormasService {
  private readonly firebase = inject(FirebaseService);
  private readonly platformId = inject(PLATFORM_ID);

  public getInputs(): Observable<InputSectionDoc[]> {
    if (!isPlatformBrowser(this.platformId)) {
      return of([]);
    }

    const inputsRef = collection(this.firebase.firestore, 'inputs-00');
    return from(getDocs(inputsRef)).pipe(
      map((snapshot) =>
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<InputSectionDoc, 'id'>),
        })),
      ),
      catchError((error: unknown) => {
        console.error('[ProFormasService] Failed to fetch inputs-00:', error);
        return of([]);
      }),
    );
  }
  public getSupplierQuotes(): Observable<SupplierQuoteDoc[]> {
    if (!isPlatformBrowser(this.platformId)) {
      return of([]);
    }

    const quotesRef = collection(this.firebase.firestore, 'supplier-quotes-00');
    return from(getDocs(quotesRef)).pipe(
      map((snapshot) =>
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<SupplierQuoteDoc, 'id'>),
        })),
      ),
      catchError((error: unknown) => {
        console.error('[ProFormasService] Failed to fetch supplier-quotes-00:', error);
        return of([]);
      }),
    );
  }

  public getUnitEconomics(): Observable<UnitEconomicsSectionDoc[]> {
    if (!isPlatformBrowser(this.platformId)) {
      return of([]);
    }

    const unitEconomicsRef = collection(this.firebase.firestore, 'unit-economics-00');
    return from(getDocs(unitEconomicsRef)).pipe(
      map((snapshot) =>
        snapshot.docs.map((doc) => ({
          ...(doc.data() as UnitEconomicsSectionDoc),
          id: doc.id,
        })),
      ),
      catchError((error: unknown) => {
        console.error('[ProFormasService] Failed to fetch unit-economics-00:', error);
        return of([]);
      }),
    );
  }
}
