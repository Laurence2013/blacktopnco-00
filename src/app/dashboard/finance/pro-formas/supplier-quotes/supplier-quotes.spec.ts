import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { expectNoA11yViolations } from '../../../../testing/axe.helper';
import { SupplierQuoteDoc } from '../../../interfaces/pro-formas.interface';
import { ProFormasService } from '../../../services/pro-formas/pro-formas.service';
import { SupplierQuotesComponent } from './supplier-quotes';

const MOCK_QUOTES: SupplierQuoteDoc[] = [
  {
    id: 'quote-01',
    supplier: 'Supplier A',
    unitPriceExVatGbp: 2.1,
    unitsOrdered: 100,
    carriagePalletFeeGbp: 15,
  },
  {
    id: 'quote-02',
    supplier: 'Supplier B',
    unitPriceExVatGbp: 1.95,
    unitsOrdered: 250,
    carriagePalletFeeGbp: 25,
  },
];

describe('SupplierQuotesComponent', () => {
  let fixture: ComponentFixture<SupplierQuotesComponent>;
  let quotesSubject: Subject<SupplierQuoteDoc[]>;

  beforeEach(async () => {
    quotesSubject = new Subject<SupplierQuoteDoc[]>();

    await TestBed.configureTestingModule({
      imports: [SupplierQuotesComponent],
      providers: [
        {
          provide: ProFormasService,
          useValue: { getSupplierQuotes: () => quotesSubject.asObservable() },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SupplierQuotesComponent);
    await fixture.whenStable();
  });

  it('initializes supplierQuotes to [] and updates when ProFormasService emits documents', () => {
    const component = fixture.componentInstance as unknown as {
      supplierQuotes: () => readonly SupplierQuoteDoc[];
    };

    expect(component.supplierQuotes()).toEqual([]);

    quotesSubject.next(MOCK_QUOTES);
    expect(component.supplierQuotes()).toEqual(MOCK_QUOTES);

    quotesSubject.next([]);
    expect(component.supplierQuotes()).toEqual([]);
  });

  it('automatically unsubscribes from ProFormasService.getSupplierQuotes() when destroyed', () => {
    expect(quotesSubject.observed).toBe(true);

    fixture.destroy();
    expect(quotesSubject.observed).toBe(false);
  });

  it('renders empty state initially and displays formatted quote rows once loaded', async () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h2')?.textContent?.trim()).toBe('Supplier Quotes');
    expect(compiled.querySelector('.ledger-empty')?.textContent?.trim()).toBe(
      'No supplier-quotes-00 documents loaded yet.',
    );

    quotesSubject.next(MOCK_QUOTES);
    await fixture.whenStable();

    const rows = compiled.querySelectorAll('tbody tr');
    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain('Supplier A');
    expect(rows[0].textContent).toContain('£2.10');
    expect(rows[0].textContent).toContain('100');
    expect(rows[0].textContent).toContain('£15.00');
    expect(rows[1].textContent).toContain('Supplier B');
    expect(rows[1].textContent).toContain('£1.95');
    expect(rows[1].textContent).toContain('250');
    expect(rows[1].textContent).toContain('£25.00');
  });

  it('has no AXE accessibility violations', async () => {
    quotesSubject.next(MOCK_QUOTES);
    await fixture.whenStable();

    await expectNoA11yViolations(fixture.nativeElement as HTMLElement, {
      rules: {
        'page-has-heading-one': { enabled: false },
      },
    });
  });
});
