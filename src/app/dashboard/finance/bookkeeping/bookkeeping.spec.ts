import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { BookkeepingService } from '../../services/bookkeeping/bookkeeping.service';
import { FinanceLinksService } from '../../services/settings/finance-links.service';
import { BookkeepingComponent } from './bookkeeping';

describe('BookkeepingComponent', () => {
  let fixture: ComponentFixture<BookkeepingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookkeepingComponent],
      providers: [
        {
          provide: BookkeepingService,
          useValue: {
            getMasterCashbookDocs: () => of([]),
            getSupplierInvoiceDocs: () => of([]),
          },
        },
        {
          provide: FinanceLinksService,
          useValue: { getFinanceLinks: () => of(null) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(BookkeepingComponent);
    await fixture.whenStable();
  });

  it('renders Ledger tab active by default and switches to Supplier Invoices', async () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-ledger')).toBeTruthy();
    expect(compiled.querySelector('app-supplier-invoice')).toBeNull();

    const tabs = compiled.querySelectorAll<HTMLButtonElement>('button[role="tab"]');
    expect(tabs).toHaveLength(2);
    tabs[1].click();
    await fixture.whenStable();

    expect(compiled.querySelector('app-ledger')).toBeNull();
    expect(compiled.querySelector('app-supplier-invoice')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement, {
      rules: {
        'page-has-heading-one': { enabled: false },
      },
    });
  });
});
