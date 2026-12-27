import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { expectNoA11yViolations } from '../../testing/axe.helper';
import { Header } from './header';

describe('Header', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the header component', () => {
    const fixture = TestBed.createComponent(Header);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the BlackTop & Co brand heading and storefront nav links', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('header.site-header')).toBeTruthy();
    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('BlackTop & Co');

    const navLinks = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('nav a'));
    expect(navLinks.map((link) => link.textContent?.trim())).toEqual([
      'Shop',
      'Compare',
      'Guides',
      'Subscriptions',
      'Cart',
      'Account',
    ]);
  });

  it('should have no AXE accessibility violations', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();

    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
