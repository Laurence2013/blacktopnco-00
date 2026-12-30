import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { expectNoA11yViolations } from '../../../../testing/axe.helper';
import { SupplierInvoiceDocs } from '../../../interfaces/bookkeeping.interface';
import { BookkeepingService } from '../../../services/bookkeeping/bookkeeping.service';
import { FinanceLinksService } from '../../../services/settings/finance-links.service';
import { SupplierInvoiceComponent } from './supplier-invoice';

const MOCK_LEDGER_SHEET_URL = 'https://example.com/sheets/demo-ledger';

const UNSORTED_MOCK_INVOICES: readonly SupplierInvoiceDocs[] = [
  {
    id: 'inv-demo-5006',
    invoiceDate: '2026-12-22',
    invoiceNumber: 'DEMO-5006',
    supplier: 'Harbour Fragrance Imports Ltd',
    supplierTier: 'Tier 2 (Regional Wholesaler)',
    netGoodsGbp: 410,
    carriageFreightGbp: 20,
    vatGbp: 86,
    grossPaidGbp: 516,
    paymentMethod: 'Demo Bank Business',
    orderAndDeliveryStatus: 'Pro-Forma Paid',
    goodsInVariance: 'Pending Delivery',
    invoicePdfLink: 'https://example.com/invoices/demo-5006.pdf',
  },
  {
    id: 'inv-demo-5001',
    invoiceDate: '2026-10-18',
    invoiceNumber: 'DEMO-5001',
    supplier: 'Acme Wholesale Distributors Ltd',
    supplierTier: 'Tier 1 (Master Distributor)',
    netGoodsGbp: 250,
    carriageFreightGbp: 0,
    vatGbp: 50,
    grossPaidGbp: 300,
    paymentMethod: 'Demo Bank Business',
    orderAndDeliveryStatus: 'Delivered',
    goodsInVariance: 'None (Exact Match)',
    invoicePdfLink: 'https://example.com/invoices/demo-5001.pdf',
  },
];

describe('SupplierInvoiceComponent', () => {
  async function createFixture(docs: readonly SupplierInvoiceDocs[]) {
    await TestBed.configureTestingModule({
      imports: [SupplierInvoiceComponent],
      providers: [
        {
          provide: BookkeepingService,
          useValue: { getSupplierInvoiceDocs: () => of([...docs]) },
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

    const fixture: ComponentFixture<SupplierInvoiceComponent> =
      TestBed.createComponent(SupplierInvoiceComponent);
    await fixture.whenStable();
    return fixture;
  }

  it('renders Supplier Invoices table layout matching Ledger with empty state row', async () => {
    const fixture = await createFixture([]);
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h2')?.textContent?.trim()).toBe('Supplier Invoices');
    expect(compiled.textContent).toContain('supplier-invoices-00');
    expect(compiled.querySelector('table.ledger-table')).toBeTruthy();
    expect(compiled.querySelector('.ledger-empty')?.textContent?.trim()).toBe(
      'No supplier invoice documents loaded yet.',
    );

    const link = compiled.querySelector<HTMLAnchorElement>('a.sheet-link');
    expect(link?.getAttribute('href')).toBe(MOCK_LEDGER_SHEET_URL);
  });

  it('renders rows ordered chronologically by invoiceDate from getSupplierInvoices()', async () => {
    const fixture = await createFixture(UNSORTED_MOCK_INVOICES);
    const compiled = fixture.nativeElement as HTMLElement;

    const rows = Array.from(compiled.querySelectorAll<HTMLTableRowElement>('tr.ledger-row'));
    expect(rows).toHaveLength(2);

    // Earlier date (inv-demo-5001, 2026-10-18) must appear before later date (inv-demo-5006, 2026-12-22)
    expect(rows[0].textContent).toContain('inv-demo-5001');
    expect(rows[0].textContent).toContain('2026-10-18');
    expect(rows[0].textContent).toContain('£300.00');
    expect(rows[0].querySelector('a.receipt-link')?.getAttribute('href')).toBe(
      'https://example.com/invoices/demo-5001.pdf',
    );

    expect(rows[1].textContent).toContain('inv-demo-5006');
    expect(rows[1].textContent).toContain('2026-12-22');
    expect(rows[1].textContent).toContain('£516.00');
  });

  it('has no AXE accessibility violations with rendered rows', async () => {
    const fixture = await createFixture(UNSORTED_MOCK_INVOICES);
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement, {
      rules: {
        // Rendered inside BookkeepingComponent / FinanceComponent which provides the page h1
        'page-has-heading-one': { enabled: false },
      },
    });
  });
});
