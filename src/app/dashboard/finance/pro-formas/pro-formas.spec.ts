import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { ProFormasService } from '../../services/pro-formas/pro-formas.service';
import { FinanceLinksService } from '../../services/settings/finance-links.service';
import { ProFormasComponent } from './pro-formas';

const MOCK_PROFORMAS_SHEET_URL = 'https://example.com/sheets/demo-proformas';

describe('ProFormasComponent', () => {
  let fixture: ComponentFixture<ProFormasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProFormasComponent],
      providers: [
        {
          provide: ProFormasService,
          useValue: {
            getInputs: () => of([]),
            getSupplierQuotes: () => of([]),
            getUnitEconomics: () => of([]),
          },
        },
        {
          provide: FinanceLinksService,
          useValue: {
            getFinanceLinks: () =>
              of({
                ledgerSheetUrl: 'https://example.com/sheets/demo-ledger',
                proFormasSheetUrl: MOCK_PROFORMAS_SHEET_URL,
              }),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProFormasComponent);
    await fixture.whenStable();
  });

  it('renders Inputs tab by default, switches across all 3 tabs, and renders the Google Sheets link', async () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-inputs')).toBeTruthy();
    expect(compiled.querySelector('app-supplier-quotes')).toBeNull();
    expect(compiled.querySelector('app-unit-economics')).toBeNull();

    const tabs = compiled.querySelectorAll<HTMLButtonElement>('button[role="tab"]');
    expect(Array.from(tabs).map((tab) => tab.textContent?.trim())).toEqual([
      'Inputs',
      'Supplier Quotes',
      'Unit Economics',
    ]);

    tabs[1].click();
    await fixture.whenStable();
    expect(compiled.querySelector('app-supplier-quotes')).toBeTruthy();

    tabs[2].click();
    await fixture.whenStable();
    expect(compiled.querySelector('app-unit-economics')).toBeTruthy();

    const link = compiled.querySelector<HTMLAnchorElement>('a.sheet-link');
    expect(link?.textContent).toContain('Open in Google Sheets');
    expect(link?.getAttribute('href')).toBe(MOCK_PROFORMAS_SHEET_URL);
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement, {
      rules: {
        'page-has-heading-one': { enabled: false },
      },
    });
  });
});
