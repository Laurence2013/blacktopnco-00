import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { expectNoA11yViolations } from '../../testing/axe.helper';
import { DataNGrowthComponent } from './data-n-growth';

describe('DataNGrowthComponent', () => {
  let fixture: ComponentFixture<DataNGrowthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataNGrowthComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DataNGrowthComponent);
    await fixture.whenStable();
  });

  it('renders heading and child nav links for all Data & Growth sections', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Data & Growth');

    const links = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('nav a'));
    expect(links.map((link) => link.textContent?.trim())).toEqual([
      'Comparison Matrices',
      'Promotions',
      'Content & Guides',
    ]);
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
