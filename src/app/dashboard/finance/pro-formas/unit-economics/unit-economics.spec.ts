import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { expectNoA11yViolations } from '../../../../testing/axe.helper';
import { UnitEconomicsSectionDoc } from '../../../interfaces/pro-formas.interface';
import { ProFormasService } from '../../../services/pro-formas/pro-formas.service';
import { UnitEconomicsComponent } from './unit-economics';

const MOCK_SECTIONS: UnitEconomicsSectionDoc[] = [
  {
    id: 'cycle-1-opening-allocation-landed-cost',
    sectionOrder: 1,
    category: '1. CYCLE #1 OPENING ALLOCATION & LANDED COST',
    layout: 'metrics',
    metrics: {
      cycle1UnitsOrdered: {
        label: 'Cycle #1 Units Ordered',
        value: 250,
        unit: 'units',
        notes: 'Demo order quantity',
      },
    },
  },
  {
    id: 'channel-unit-economics-waterfall',
    sectionOrder: 2,
    category: '2. CHANNEL UNIT ECONOMICS WATERFALL (PRE-VAT VS. POST-VAT REGISTRATION)',
    layout: 'waterfall',
    rows: {
      grossRetailPrice: {
        label: 'Gross Retail Price',
        unit: '£',
        ebayPreVat: 6.99,
        ebayPostVat: 6.99,
        amazonFbaPreVat: 7.99,
        amazonFbaPostVat: 7.99,
        webAppDtcPreVat: 12.99,
        webAppDtcPostVat: 12.99,
      },
    },
  },
];

describe('UnitEconomicsComponent', () => {
  let fixture: ComponentFixture<UnitEconomicsComponent>;
  let sectionsSubject: Subject<UnitEconomicsSectionDoc[]>;

  beforeEach(async () => {
    sectionsSubject = new Subject<UnitEconomicsSectionDoc[]>();

    await TestBed.configureTestingModule({
      imports: [UnitEconomicsComponent],
      providers: [
        {
          provide: ProFormasService,
          useValue: { getUnitEconomics: () => sectionsSubject.asObservable() },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(UnitEconomicsComponent);
    await fixture.whenStable();
  });

  it('initializes unitEconomics to [] and updates when ProFormasService emits documents', () => {
    const component = fixture.componentInstance as unknown as {
      unitEconomics: () => readonly UnitEconomicsSectionDoc[];
    };

    expect(component.unitEconomics()).toEqual([]);

    sectionsSubject.next(MOCK_SECTIONS);
    expect(component.unitEconomics()).toEqual(MOCK_SECTIONS);

    sectionsSubject.next([]);
    expect(component.unitEconomics()).toEqual([]);
  });

  it('automatically unsubscribes from ProFormasService.getUnitEconomics() when destroyed', () => {
    expect(sectionsSubject.observed).toBe(true);

    fixture.destroy();
    expect(sectionsSubject.observed).toBe(false);
  });

  it('renders empty state initially and displays formatted metrics and waterfall tables once loaded', async () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h2')?.textContent?.trim()).toBe('Unit Economics');
    expect(compiled.querySelector('.ledger-empty')?.textContent?.trim()).toBe(
      'No unit-economics-00 documents loaded yet.',
    );

    sectionsSubject.next(MOCK_SECTIONS);
    await fixture.whenStable();

    const tables = compiled.querySelectorAll('table.ledger-table');
    expect(tables.length).toBe(2);

    expect(tables[0].textContent).toContain('Cycle #1 Units Ordered');
    expect(tables[0].textContent).toContain('250');

    expect(tables[1].textContent).toContain('Gross Retail Price');
    expect(tables[1].textContent).toContain('£6.99');
    expect(tables[1].textContent).toContain('£7.99');
    expect(tables[1].textContent).toContain('£12.99');
  });

  it('has no AXE accessibility violations', async () => {
    sectionsSubject.next(MOCK_SECTIONS);
    await fixture.whenStable();

    await expectNoA11yViolations(fixture.nativeElement as HTMLElement, {
      rules: {
        'page-has-heading-one': { enabled: false },
      },
    });
  });
});
