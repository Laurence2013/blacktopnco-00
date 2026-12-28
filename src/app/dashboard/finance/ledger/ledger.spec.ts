import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { LedgerService } from '../../services/finance/ledger/ledger.service';
import { LedgerComponent } from './ledger';

describe('LedgerComponent', () => {
  let fixture: ComponentFixture<LedgerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LedgerComponent],
      providers: [
        {
          provide: LedgerService,
          useValue: { getMasterCashbookDocs: () => of([]) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LedgerComponent);
    await fixture.whenStable();
  });

  it('renders heading, tab placeholders, and the Google Sheets external link', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Ledger');
    expect(compiled.textContent).toContain('master-cashbook-00');
    expect(compiled.textContent).toContain('supplier-invoices-00');

    const link = compiled.querySelector<HTMLAnchorElement>('a.sheet-link');
    expect(link?.textContent).toContain('Open in Google Sheets');
    expect(link?.getAttribute('href')).toBe(
      'https://docs.google.com/spreadsheets/d/1o15uwdAEsj-yQj6OJkh-A7DJNfXb7NBjb5AgSWqW-Z4/edit',
    );
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
