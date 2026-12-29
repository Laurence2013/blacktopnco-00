import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { expectNoA11yViolations } from '../../../../testing/axe.helper';
import { InputSectionDoc } from '../../../interfaces/pro-formas.interface';
import { ProFormasService } from '../../../services/pro-formas/pro-formas.service';
import { InputsComponent } from './inputs';

const UNSORTED_MOCK_SECTIONS: readonly InputSectionDoc[] = [
  {
    id: 'fixed-opex-velocity',
    sectionOrder: 4,
    category: '4. FIXED OPEX & VELOCITY (DAY-1 ESSENTIALS)',
    variables: {
      monthlyFixedOpEx: {
        label: 'Monthly Fixed OpEx',
        baselineValue: 40,
        unit: '£/mo',
        notes: 'Demo workspace email + hosting',
      },
    },
  },
  {
    id: 'capital-tax-vat-switch',
    sectionOrder: 1,
    category: '1. CAPITAL, TAX & VAT SWITCH',
    variables: {
      initialCapitalCommitment: {
        label: 'Initial Capital Commitment',
        baselineValue: 1500,
        unit: '£',
        notes: 'Starting demo seed capital',
      },
      ukStandardVatRate: {
        label: 'UK Standard VAT Rate',
        baselineValue: 0.2,
        unit: '%',
        notes: 'Standard UK VAT',
      },
      vatRegistered: {
        label: 'VAT Registered Toggle',
        baselineValue: false,
        unit: 'YES/NO',
        notes: 'Switch to YES once rolling 12m turnover > £90k',
      },
    },
  },
];

describe('InputsComponent', () => {
  async function createFixture(docs: readonly InputSectionDoc[]) {
    await TestBed.configureTestingModule({
      imports: [InputsComponent],
      providers: [
        {
          provide: ProFormasService,
          useValue: { getInputs: () => of([...docs]) },
        },
      ],
    }).compileComponents();

    const fixture: ComponentFixture<InputsComponent> = TestBed.createComponent(InputsComponent);
    await fixture.whenStable();
    return fixture;
  }

  it('renders heading and empty state when no inputs-00 documents exist', async () => {
    const fixture = await createFixture([]);
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h2')?.textContent?.trim()).toBe('Inputs');
    expect(compiled.querySelector('.ledger-empty')?.textContent?.trim()).toBe(
      'No inputs-00 documents loaded yet.',
    );
  });

  it('renders sections ordered by sectionOrder with formatted £, %, and YES/NO values', async () => {
    const fixture = await createFixture(UNSORTED_MOCK_SECTIONS);
    const compiled = fixture.nativeElement as HTMLElement;

    const sectionTitles = Array.from(
      compiled.querySelectorAll<HTMLHeadingElement>('section.ledger-section h3'),
    ).map((el) => el.textContent?.trim());
    expect(sectionTitles).toEqual([
      '1. CAPITAL, TAX & VAT SWITCH',
      '4. FIXED OPEX & VELOCITY (DAY-1 ESSENTIALS)',
    ]);

    const rows = Array.from(compiled.querySelectorAll<HTMLTableRowElement>('tr.ledger-row'));
    expect(rows).toHaveLength(4);
    expect(rows[0].textContent).toContain('£1,500.00');
    expect(rows[1].textContent).toContain('20.0%');
    expect(rows[2].textContent).toContain('NO');
    expect(rows[3].textContent).toContain('£40.00');
  });

  it('has no AXE accessibility violations with rendered tables', async () => {
    const fixture = await createFixture(UNSORTED_MOCK_SECTIONS);
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement, {
      rules: {
        'page-has-heading-one': { enabled: false },
      },
    });
  });
});
