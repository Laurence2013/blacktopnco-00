import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { expectNoA11yViolations } from '../../../../testing/axe.helper';
import { MasterCashbookDoc } from '../../../interfaces/bookkeeping.interface';
import { BookkeepingService } from '../../../services/bookkeeping/bookkeeping.service';
import { FinanceLinksService } from '../../../services/settings/finance-links.service';
import { LedgerComponent } from './ledger';

const MOCK_LEDGER_SHEET_URL = 'https://example.com/sheets/demo-ledger';

const UNSORTED_MOCK_DOCS: readonly MasterCashbookDoc[] = [
  {
    id: 'cb-020',
    date: '2026-12-27',
    counterparty: 'Demo Payment Gateway',
    description: 'Card Processing & Payout Fees',
    category: 'Payment Processing Fees',
    entryType: 'expense',
    cashflowDirection: 'out',
    paymentSource: 'Demo Bank Business',
    netGbp: 35,
    vatGbp: 7,
    grossGbp: 42,
    runningDemoBankBalanceGbp: 4547,
    runningDlaBalanceGbp: 1210,
    receiptLink: null,
  },
  {
    id: 'cb-018',
    date: '2026-12-23',
    counterparty: 'Storefront Customers (Batch)',
    description: 'Direct Storefront Orders – Batch DEMO-D1',
    category: 'Sales Revenue',
    entryType: 'revenue',
    cashflowDirection: 'in',
    paymentSource: 'Demo Bank Business',
    netGbp: 420,
    vatGbp: 84,
    grossGbp: 504,
    runningDemoBankBalanceGbp: 4229,
    runningDlaBalanceGbp: 1210,
    receiptLink: 'https://example.com/receipts/cb-018.pdf',
  },
];

describe('LedgerComponent', () => {
  async function createFixture(docs: readonly MasterCashbookDoc[]) {
    await TestBed.configureTestingModule({
      imports: [LedgerComponent],
      providers: [
        {
          provide: BookkeepingService,
          useValue: { getMasterCashbookDocs: () => of([...docs]) },
        },
        {
          provide: FinanceLinksService,
          useValue: {
            getFinanceLinks: () =>
              of({
                ledgerSheetUrl: MOCK_LEDGER_SHEET_URL,
                proFormasSheetUrl: 'https://example.com/sheets/demo-proformas',
              }),
          },
        },
      ],
    }).compileComponents();

    const fixture: ComponentFixture<LedgerComponent> = TestBed.createComponent(LedgerComponent);
    await fixture.whenStable();
    return fixture;
  }

  it('renders heading, empty state row, and the Google Sheets external link when no documents exist', async () => {
    const fixture = await createFixture([]);
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h2')?.textContent?.trim()).toBe('Ledger');
    expect(compiled.textContent).toContain('master-cashbook-00');
    expect(compiled.querySelector('.ledger-empty')?.textContent?.trim()).toBe(
      'No ledger documents loaded yet.',
    );

    const link = compiled.querySelector<HTMLAnchorElement>('a.sheet-link');
    expect(link?.textContent).toContain('Open in Google Sheets');
    expect(link?.getAttribute('href')).toBe(MOCK_LEDGER_SHEET_URL);
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('renders rows ordered chronologically by date from getLedgerDetails()', async () => {
    const fixture = await createFixture(UNSORTED_MOCK_DOCS);
    const compiled = fixture.nativeElement as HTMLElement;

    const rows = Array.from(compiled.querySelectorAll<HTMLTableRowElement>('tr.ledger-row'));
    expect(rows).toHaveLength(2);

    expect(rows[0].textContent).toContain('cb-018');
    expect(rows[0].textContent).toContain('2026-12-23');
    expect(rows[0].textContent).toContain('£504.00');
    expect(rows[0].querySelector('a.receipt-link')?.getAttribute('href')).toBe(
      'https://example.com/receipts/cb-018.pdf',
    );

    expect(rows[1].textContent).toContain('cb-020');
    expect(rows[1].textContent).toContain('2026-12-27');
    expect(rows[1].textContent).toContain('£42.00');
    expect(rows[1].querySelector('a.receipt-link')).toBeNull();
  });

  it('has no AXE accessibility violations with rendered rows', async () => {
    const fixture = await createFixture(UNSORTED_MOCK_DOCS);
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement, {
      rules: {
        // Rendered inside BookkeepingComponent / FinanceComponent which provides the page h1
        'page-has-heading-one': { enabled: false },
      },
    });
  });
});
