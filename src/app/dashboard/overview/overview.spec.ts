import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MOCK_KPI_CARDS } from '../../data/overview-kpi.mock';
import { expectNoA11yViolations } from '../../testing/axe.helper';
import { OverviewComponent } from './overview';

describe('OverviewComponent', () => {
  let fixture: ComponentFixture<OverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverviewComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(OverviewComponent);
    await fixture.whenStable();
  });

  it('creates cleanly and renders heading, timeframe toggle, and annotation controls', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(fixture.componentInstance).toBeTruthy();
    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Overview');

    const toggleButtons = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.timeframe-toggle .toggle-btn'),
    );
    expect(toggleButtons.map((btn) => btn.textContent?.trim())).toEqual(['7d', '30d']);
    expect(toggleButtons[0].classList.contains('active')).toBe(true);
    expect(toggleButtons[1].classList.contains('active')).toBe(false);

    expect(compiled.querySelector('.annotations-toggle-btn')?.textContent).toContain(
      'Wireframe Annotations: ON',
    );
  });

  it('renders only the Revenue / Cashflow KPI card for 7d and updates when switching to 30d', async () => {
    const compiled = fixture.nativeElement as HTMLElement;

    const verifyRevenueCard = (expectedCards: typeof MOCK_KPI_CARDS['7d']) => {
      const expected = expectedCards.filter((card) => card.id === 'revenue');
      const cards = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('a.kpi-card'));
      expect(cards).toHaveLength(1);

      expect(cards[0].querySelector('.kpi-label')?.textContent?.trim()).toBe(expected[0].label);
      expect(cards[0].querySelector('.kpi-value')?.textContent?.trim()).toBe(expected[0].value);
      expect(cards[0].querySelector('.kpi-trend')?.textContent?.trim()).toBe(expected[0].trend);
      expect(cards[0].querySelector('.kpi-route')?.textContent?.trim()).toBe(
        `-> ${expected[0].routeLink}`,
      );
      expect(cards[0].getAttribute('href')).toBe(expected[0].routeLink);
    };

    verifyRevenueCard(MOCK_KPI_CARDS['7d']);

    const buttons = compiled.querySelectorAll<HTMLButtonElement>('.timeframe-toggle .toggle-btn');
    buttons[1].click();
    await fixture.whenStable();

    expect(buttons[1].classList.contains('active')).toBe(true);
    verifyRevenueCard(MOCK_KPI_CARDS['30d']);
  });

  it('toggles wireframe annotation pills on and off', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const toggleBtn = compiled.querySelector<HTMLButtonElement>('.annotations-toggle-btn');

    expect(compiled.querySelectorAll('.annotation-pill')).toHaveLength(3);

    toggleBtn?.click();
    await fixture.whenStable();

    expect(compiled.querySelectorAll('.annotation-pill')).toHaveLength(0);
    expect(toggleBtn?.textContent).toContain('Wireframe Annotations: OFF');
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
