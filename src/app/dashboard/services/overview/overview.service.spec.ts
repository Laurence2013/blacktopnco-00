import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { MOCK_KPI_CARDS } from '../../../data/overview-kpi.mock';
import { MasterCashbookEntry } from '../../interfaces/overview/cashbook-entry.interface';
import { calculateRevenueCashflow } from './helpers/revenue-cashflow-calculation';
import { OverviewService } from './overview.service';

function makeEntry(
  overrides: Partial<MasterCashbookEntry> & Pick<MasterCashbookEntry, 'id' | 'date'>,
): MasterCashbookEntry {
  return {
    counterparty: 'Demo Counterparty',
    description: 'Demo Entry',
    category: 'Sales Revenue',
    entryType: 'revenue',
    cashflowDirection: 'in',
    paymentSource: 'Demo Bank Business',
    netGbp: 100,
    vatGbp: 20,
    grossGbp: 120,
    runningDemoBankBalanceGbp: 1000,
    runningDlaBalanceGbp: 0,
    receiptLink: null,
    ...overrides,
  };
}

describe('OverviewService', () => {
  let service: OverviewService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OverviewService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('returns cloned 7d fallback KPI cards when no Firestore entries are loaded', async () => {
    const cards = await firstValueFrom(service.getKpiCards('7d'));

    expect(cards).toHaveLength(MOCK_KPI_CARDS['7d'].length);
    expect(cards).toEqual(MOCK_KPI_CARDS['7d']);
    expect(cards[0]).not.toBe(MOCK_KPI_CARDS['7d'][0]);
  });

  it('returns cloned 30d fallback KPI cards when no Firestore entries are loaded', async () => {
    const cards = await firstValueFrom(service.getKpiCards('30d'));

    expect(cards).toHaveLength(MOCK_KPI_CARDS['30d'].length);
    expect(cards).toEqual(MOCK_KPI_CARDS['30d']);
    expect(cards[0]).not.toBe(MOCK_KPI_CARDS['30d'][0]);
  });

  it('exposes 7d and 30d summaries via revenueCashflowCalc()', async () => {
    const summaries = await firstValueFrom(
      service.revenueCashflowCalc(new Date('2026-12-28T12:00:00Z')),
    );

    expect(summaries['7d'].formattedValue).toBe('£0');
    expect(summaries['7d'].formattedTrend).toBe('0.0% vs prev');
    expect(summaries['30d'].formattedValue).toBe('£0');
    expect(summaries['30d'].formattedTrend).toBe('0.0% vs prev');
  });
});

describe('calculateRevenueCashflow', () => {
  const referenceDate = new Date('2026-12-28T12:00:00Z');

  const sampleLedger: readonly MasterCashbookEntry[] = [
    // Outside 60d window & financing (must be excluded from revenue/expenses)
    makeEntry({ id: 'cb-003', date: '2026-10-04', entryType: 'financing', grossGbp: 1000 }),
    // Previous 30d window (30–59 days ago)
    makeEntry({ id: 'cb-009', date: '2026-11-08', entryType: 'revenue', grossGbp: 1080 }),
    makeEntry({ id: 'cb-010', date: '2026-11-16', entryType: 'revenue', grossGbp: 540 }),
    makeEntry({
      id: 'cb-011',
      date: '2026-11-23',
      entryType: 'expense',
      cashflowDirection: 'out',
      grossGbp: 144,
    }),
    // Earlier current 30d window (14–29 days ago)
    makeEntry({ id: 'cb-012', date: '2026-12-03', entryType: 'revenue', grossGbp: 660 }),
    makeEntry({ id: 'cb-013', date: '2026-12-08', entryType: 'revenue', grossGbp: 480 }),
    makeEntry({
      id: 'cb-014',
      date: '2026-12-12',
      entryType: 'expense',
      cashflowDirection: 'out',
      grossGbp: 240,
    }),
    // Previous 7d window (7–13 days ago)
    makeEntry({ id: 'cb-015', date: '2026-12-16', entryType: 'revenue', grossGbp: 420 }),
    makeEntry({ id: 'cb-016', date: '2026-12-18', entryType: 'revenue', grossGbp: 300 }),
    makeEntry({
      id: 'cb-017',
      date: '2026-12-20',
      entryType: 'expense',
      cashflowDirection: 'out',
      grossGbp: 72,
    }),
    // Current 7d window (0–6 days ago)
    makeEntry({ id: 'cb-018', date: '2026-12-23', entryType: 'revenue', grossGbp: 504 }),
    makeEntry({ id: 'cb-019', date: '2026-12-25', entryType: 'revenue', grossGbp: 360 }),
    makeEntry({
      id: 'cb-020',
      date: '2026-12-27',
      entryType: 'expense',
      cashflowDirection: 'out',
      grossGbp: 42,
    }),
    // Financing inside current 7d window (must not count as revenue or expense)
    makeEntry({ id: 'cb-fin', date: '2026-12-26', entryType: 'financing', grossGbp: 500 }),
    // Future date & malformed date (must be ignored)
    makeEntry({ id: 'cb-future', date: '2026-12-30', entryType: 'revenue', grossGbp: 999 }),
    makeEntry({ id: 'cb-invalid', date: 'invalid-date', entryType: 'revenue', grossGbp: 999 }),
  ];

  it('computes 7d revenue, expenses, net cashflow, and trend vs previous 7d', () => {
    const result = calculateRevenueCashflow(sampleLedger, '7d', referenceDate);

    expect(result.currentRevenueGbp).toBe(864);
    expect(result.previousRevenueGbp).toBe(720);
    expect(result.currentExpensesGbp).toBe(42);
    expect(result.previousExpensesGbp).toBe(72);
    expect(result.currentNetCashflowGbp).toBe(822);
    expect(result.previousNetCashflowGbp).toBe(648);
    expect(result.formattedValue).toBe('£864');
    expect(result.formattedTrend).toBe('+20.0% vs prev');
  });

  it('computes 30d revenue, expenses, net cashflow, and trend vs previous 30d', () => {
    const result = calculateRevenueCashflow(sampleLedger, '30d', referenceDate);

    expect(result.currentRevenueGbp).toBe(2724);
    expect(result.previousRevenueGbp).toBe(1620);
    expect(result.currentExpensesGbp).toBe(354);
    expect(result.previousExpensesGbp).toBe(144);
    expect(result.currentNetCashflowGbp).toBe(2370);
    expect(result.previousNetCashflowGbp).toBe(1476);
    expect(result.formattedValue).toBe('£2,724');
    expect(result.formattedTrend).toBe('+68.1% vs prev');
  });

  it('handles negative trends and zero previous revenue cleanly', () => {
    const declining = calculateRevenueCashflow(
      [
        makeEntry({ id: 'prev', date: '2026-12-18', grossGbp: 400 }),
        makeEntry({ id: 'curr', date: '2026-12-26', grossGbp: 300 }),
      ],
      '7d',
      referenceDate,
    );
    expect(declining.formattedTrend).toBe('-25.0% vs prev');

    const newRevenue = calculateRevenueCashflow(
      [makeEntry({ id: 'curr', date: '2026-12-26', grossGbp: 300 })],
      '7d',
      referenceDate,
    );
    expect(newRevenue.revenueTrendPercent).toBeNull();
    expect(newRevenue.formattedTrend).toBe('New vs prev');

    const empty = calculateRevenueCashflow([], '7d', referenceDate);
    expect(empty.formattedValue).toBe('£0');
    expect(empty.formattedTrend).toBe('0.0% vs prev');
  });
});
