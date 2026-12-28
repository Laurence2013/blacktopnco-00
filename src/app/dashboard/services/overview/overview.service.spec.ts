import { TestBed } from '@angular/core/testing';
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
});

describe('calculateRevenueCashflow', () => {
  const referenceDate = new Date('2026-12-28T12:00:00Z');

  const sampleLedger: readonly MasterCashbookEntry[] = [
    makeEntry({ id: 'cb-003', date: '2026-10-04', entryType: 'financing', grossGbp: 1000 }),
    makeEntry({ id: 'cb-009', date: '2026-11-08', entryType: 'revenue', grossGbp: 1080 }),
    makeEntry({ id: 'cb-010', date: '2026-11-16', entryType: 'revenue', grossGbp: 540 }),
    makeEntry({
      id: 'cb-011',
      date: '2026-11-23',
      entryType: 'expense',
      cashflowDirection: 'out',
      grossGbp: 144,
    }),
    makeEntry({ id: 'cb-012', date: '2026-12-03', entryType: 'revenue', grossGbp: 660 }),
    makeEntry({ id: 'cb-013', date: '2026-12-08', entryType: 'revenue', grossGbp: 480 }),
    makeEntry({
      id: 'cb-014',
      date: '2026-12-12',
      entryType: 'expense',
      cashflowDirection: 'out',
      grossGbp: 240,
    }),
    makeEntry({ id: 'cb-015', date: '2026-12-16', entryType: 'revenue', grossGbp: 420 }),
    makeEntry({ id: 'cb-016', date: '2026-12-18', entryType: 'revenue', grossGbp: 300 }),
    makeEntry({
      id: 'cb-017',
      date: '2026-12-20',
      entryType: 'expense',
      cashflowDirection: 'out',
      grossGbp: 72,
    }),
    makeEntry({ id: 'cb-018', date: '2026-12-23', entryType: 'revenue', grossGbp: 504 }),
    makeEntry({ id: 'cb-019', date: '2026-12-25', entryType: 'revenue', grossGbp: 360 }),
    makeEntry({
      id: 'cb-020',
      date: '2026-12-27',
      entryType: 'expense',
      cashflowDirection: 'out',
      grossGbp: 42,
    }),
    makeEntry({ id: 'cb-fin', date: '2026-12-26', entryType: 'financing', grossGbp: 500 }),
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
