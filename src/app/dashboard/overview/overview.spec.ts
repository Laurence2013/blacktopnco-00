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

  it('renders all 5 KPI cards for 7d and updates when switching to 30d', async () => {
    const compiled = fixture.nativeElement as HTMLElement;

    const verifyCards = (expected: typeof MOCK_KPI_CARDS['7d']) => {
      const cards = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('a.kpi-card'));
      expect(cards).toHaveLength(expected.length);

      cards.forEach((card, index) => {
        expect(card.querySelector('.kpi-label')?.textContent?.trim()).toBe(expected[index].label);
        expect(card.querySelector('.kpi-value')?.textContent?.trim()).toBe(expected[index].value);
        expect(card.querySelector('.kpi-trend')?.textContent?.trim()).toBe(expected[index].trend);
        expect(card.querySelector('.kpi-route')?.textContent?.trim()).toBe(
          `-> ${expected[index].routeLink}`,
        );
        expect(card.getAttribute('href')).toBe(expected[index].routeLink);
      });
    };

    verifyCards(MOCK_KPI_CARDS['7d']);

    const buttons = compiled.querySelectorAll<HTMLButtonElement>('.timeframe-toggle .toggle-btn');
    buttons[1].click();
    await fixture.whenStable();

    expect(buttons[1].classList.contains('active')).toBe(true);
    verifyCards(MOCK_KPI_CARDS['30d']);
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
