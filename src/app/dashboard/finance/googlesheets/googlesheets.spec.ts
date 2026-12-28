import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { LedgerService } from '../../services/finance/ledger/ledger.service';
import { GoogleSheetsComponent } from './googlesheets';

describe('GoogleSheetsComponent', () => {
  let fixture: ComponentFixture<GoogleSheetsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoogleSheetsComponent],
      providers: [
        {
          provide: LedgerService,
          useValue: { getMasterCashbookDocs: () => of([]) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(GoogleSheetsComponent);
    await fixture.whenStable();
  });

  it('renders Google Sheets heading with Ledger tab active by default and switches to Supplier Invoices', async () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Google Sheets');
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
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
