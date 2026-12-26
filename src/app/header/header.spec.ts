import { TestBed } from '@angular/core/testing';
import { Header } from './header';
import { expectNoA11yViolations } from '../testing/axe.helper';

describe('Header', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
    }).compileComponents();
  });

  it('should create the header component', () => {
    const fixture = TestBed.createComponent(Header);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the BlackTop & Co brand heading', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('header.site-header')).toBeTruthy();
    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('BlackTop & Co');
  });

  it('should have no AXE accessibility violations', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();

    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
