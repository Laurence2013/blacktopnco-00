import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../../testing/axe.helper';
import { SupplierInvoiceComponent } from './supplier-invoice';

describe('SupplierInvoiceComponent', () => {
  let fixture: ComponentFixture<SupplierInvoiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupplierInvoiceComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SupplierInvoiceComponent);
    await fixture.whenStable();
  });

  it('renders Supplier Invoices table layout matching Ledger with empty state row', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h2')?.textContent?.trim()).toBe('Supplier Invoices');
    expect(compiled.textContent).toContain('supplier-invoices-00');
    expect(compiled.querySelector('table.ledger-table')).toBeTruthy();
    expect(compiled.querySelector('.ledger-empty')?.textContent?.trim()).toBe(
      'No supplier invoice documents loaded yet.',
    );
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement, {
      rules: {
        // Rendered inside GoogleSheetsComponent which provides the page h1
        'page-has-heading-one': { enabled: false },
      },
    });
  });
});
