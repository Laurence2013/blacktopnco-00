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
import { FirebaseService } from '../../../services/firebase.service';
import { MasterCashbookEntry } from '../../interfaces/cashbook-entry.interface';
import { KpiCardData, OverviewTimeframe } from '../../interfaces/overview-kpi.interface';

const MS_PER_DAY = 86_400_000;
const ISO_DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export interface RevenueCashflowSummary {
  currentRevenueGbp: number;
  previousRevenueGbp: number;
  currentExpensesGbp: number;
  previousExpensesGbp: number;
  currentNetCashflowGbp: number;
  previousNetCashflowGbp: number;
  revenueTrendPercent: number | null;
  formattedValue: string;
  formattedTrend: string;
}

function parseIsoDateUtcMs(dateStr: string): number | null {
  const match = ISO_DATE_ONLY_PATTERN.exec(dateStr);
  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return Date.UTC(year, month - 1, day);
}

function toUtcDayStartMs(date: Date): number {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

/**
 * Calculates rolling 7d or 30d revenue & cashflow metrics from raw ledger entries,
 * comparing [0..windowDays-1] days ago against [windowDays..windowDays*2-1] days ago.
 */
export function calculateRevenueCashflow(
  entries: readonly MasterCashbookEntry[],
  timeframe: OverviewTimeframe,
  referenceDate: Date = new Date(),
): RevenueCashflowSummary {
  const windowDays = timeframe === '7d' ? 7 : 30;
  const refUtcMs = toUtcDayStartMs(referenceDate);

  let currentRevenueGbp = 0;
  let previousRevenueGbp = 0;
  let currentExpensesGbp = 0;
  let previousExpensesGbp = 0;

  for (const entry of entries) {
    const entryUtcMs = parseIsoDateUtcMs(entry.date);
    if (entryUtcMs === null) {
      continue;
    }

    const diffDays = Math.floor((refUtcMs - entryUtcMs) / MS_PER_DAY);
    const inCurrentWindow = diffDays >= 0 && diffDays < windowDays;
    const inPreviousWindow = diffDays >= windowDays && diffDays < windowDays * 2;

    if (!inCurrentWindow && !inPreviousWindow) {
      continue;
    }

    if (entry.entryType === 'revenue') {
      if (inCurrentWindow) {
        currentRevenueGbp += entry.grossGbp;
      } else {
        previousRevenueGbp += entry.grossGbp;
      }
    } else if (entry.entryType === 'expense') {
      if (inCurrentWindow) {
        currentExpensesGbp += entry.grossGbp;
      } else {
        previousExpensesGbp += entry.grossGbp;
      }
    }
  }

  const currentNetCashflowGbp = currentRevenueGbp - currentExpensesGbp;
  const previousNetCashflowGbp = previousRevenueGbp - previousExpensesGbp;

  let revenueTrendPercent: number | null = null;
  let formattedTrend: string;

  if (previousRevenueGbp === 0) {
    formattedTrend = currentRevenueGbp > 0 ? 'New vs prev' : '0.0% vs prev';
  } else {
    revenueTrendPercent = ((currentRevenueGbp - previousRevenueGbp) / previousRevenueGbp) * 100;
    const sign = revenueTrendPercent >= 0 ? '+' : '';
    formattedTrend = `${sign}${revenueTrendPercent.toFixed(1)}% vs prev`;
  }

  const formattedValue = `£${Math.round(currentRevenueGbp).toLocaleString('en-GB')}`;

  return {
    currentRevenueGbp,
    previousRevenueGbp,
    currentExpensesGbp,
    previousExpensesGbp,
    currentNetCashflowGbp,
    previousNetCashflowGbp,
    revenueTrendPercent,
    formattedValue,
    formattedTrend,
  };
}

@Service()
export class OverviewService {
  private readonly firebase = inject(FirebaseService);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly fallbackKpiCards$ = new BehaviorSubject<
    Record<OverviewTimeframe, readonly KpiCardData[]>
  >({
    '7d': MOCK_KPI_CARDS['7d'],
    '30d': MOCK_KPI_CARDS['30d'],
  });

  /**
   * Streams raw cashbook entries from Firestore once an authenticated user is present.
   * Falls back to an empty list when unauthenticated, during SSR, or on permission errors.
   */
  readonly cashbookEntries$: Observable<readonly MasterCashbookEntry[]> = isPlatformBrowser(
    this.platformId,
  )
    ? this.firebase.authUser$.pipe(
        switchMap((user) => (user ? this.fetchCashbookEntries() : of([]))),
        startWith<readonly MasterCashbookEntry[]>([]),
        shareReplay({ bufferSize: 1, refCount: true }),
      )
    : of([]);

  public getKpiCards(timeframe: OverviewTimeframe): Observable<KpiCardData[]> {
    return combineLatest([this.fallbackKpiCards$, this.cashbookEntries$]).pipe(
      map(([cardsByRange, entries]) => {
        const cards = cardsByRange[timeframe].map((card) => ({ ...card }));

        if (entries.length === 0) {
          return cards;
        }

        const summary = calculateRevenueCashflow(entries, timeframe);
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
