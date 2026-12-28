import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID, Service } from '@angular/core';

import { collection, getDocs } from 'firebase/firestore';
import {
  BehaviorSubject,
  catchError,
  combineLatest,
  from,
  map,
  Observable,
  of,
  shareReplay,
  startWith,
  switchMap,
} from 'rxjs';

import { MOCK_KPI_CARDS } from '../../../data/overview-kpi.mock';
import { MasterCashbookEntry } from '../../interfaces/overview/cashbook-entry.interface';
import { KpiCardData, OverviewTimeframe } from '../../interfaces/overview/overview-kpi.interface';
import { RevenueCashflowSummary } from '../../interfaces/overview/revenue-cashflow.interface';

import { FirebaseService } from '../../../services/firebase.service';

import { calculateRevenueCashflow } from './helpers/revenue-cashflow-calculation';

@Service()
export class OverviewService {
  private readonly firebase = inject(FirebaseService);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly fallbackKpiCards$ = new BehaviorSubject<Record<OverviewTimeframe, readonly KpiCardData[]>>({
    '7d': MOCK_KPI_CARDS['7d'],
    '30d': MOCK_KPI_CARDS['30d'],
  });

  readonly cashbookEntries$: Observable<readonly MasterCashbookEntry[]> = isPlatformBrowser(
    this.platformId,
  )
    ? this.firebase.authUser$.pipe(
        switchMap((user) => (user ? this.fetchCashbookEntries() : of([]))),
        startWith<readonly MasterCashbookEntry[]>([]),
        shareReplay({ bufferSize: 1, refCount: true }),
      )
    : of([]);

  public revenueCashflowCalc(referenceDate: Date = new Date()): Observable<Record<OverviewTimeframe, RevenueCashflowSummary>> {
    return this.cashbookEntries$.pipe(
      map((entries) => ({
        '7d': calculateRevenueCashflow(entries, '7d', referenceDate),
        '30d': calculateRevenueCashflow(entries, '30d', referenceDate),
      })),
    );
  }
  public getKpiCards(timeframe: OverviewTimeframe): Observable<KpiCardData[]> {
    return combineLatest([
      this.fallbackKpiCards$,
      this.cashbookEntries$,
      this.revenueCashflowCalc(),
    ]).pipe(
      map(([cardsByRange, entries, summaries]) => {
        const cards = cardsByRange[timeframe].map((card) => ({ ...card }));

        if (entries.length === 0) {
          return cards;
        }

        const summary = summaries[timeframe];
        return cards.map((card) =>
          card.id === 'revenue'
            ? {
                ...card,
                value: summary.formattedValue,
                trend: summary.formattedTrend,
              }
            : card,
        );
      }),
    );
  }
  private fetchCashbookEntries(): Observable<readonly MasterCashbookEntry[]> {
    const cashbookRef = collection(this.firebase.firestore, 'master-cashbook-00');
    return from(getDocs(cashbookRef)).pipe(
      map((snapshot) =>
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<MasterCashbookEntry, 'id'>),
        })),
      ),
      catchError(() => of([])),
    );
  }
}
