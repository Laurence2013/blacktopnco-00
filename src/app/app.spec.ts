import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { expectNoA11yViolations } from './testing/axe.helper';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the under construction landing page and eBay link at root route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('app-header h1')?.textContent?.trim()).toBe('BlackTop & Co');
    expect(compiled.querySelector('app-landing h1')?.textContent).toContain(
      'We are under construction',
    );
    expect(compiled.querySelector('.description')?.textContent).toContain(
      'Please go to our eBay page to see our products',
    );

    const link = compiled.querySelector<HTMLAnchorElement>('a.cta-link');
    expect(link?.getAttribute('href')).toBe('https://www.ebay.co.uk/usr/blacktopnco');
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toBe('noopener noreferrer');

    const card = compiled.querySelector('section.card');
    expect(card?.textContent).toContain('SHOP NOW');
    expect(card?.textContent).toContain(
      'While our full web storefront is in development, browse and order our current range directly through our official eBay Business store:',
    );
    const shopLink = card?.querySelector<HTMLAnchorElement>('a.inline-link');
    expect(shopLink?.getAttribute('href')).toBe('https://www.ebay.co.uk/usr/blacktopnco');
    expect(shopLink?.getAttribute('target')).toBe('_blank');
    expect(shopLink?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(shopLink?.textContent).toContain('https://www.ebay.co.uk/usr/blacktopnco');

    expect(compiled.querySelector('app-footer')).toBeTruthy();
  });

  it('should lazy-load the dashboard shell and default to /dashboard/finance/ledger', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/dashboard');
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(router.url).toBe('/dashboard/finance/ledger');
    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('app-dashboard')).toBeTruthy();
    expect(compiled.querySelector('app-finance')).toBeTruthy();
    expect(compiled.querySelector('app-ledger')).toBeTruthy();
    expect(compiled.querySelector('app-ledger h1')?.textContent?.trim()).toBe('Ledger');
    expect(compiled.querySelector('app-footer')).toBeTruthy();

    await expectNoA11yViolations(compiled);
  });

  it('should have no AXE accessibility violations on root route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await fixture.whenStable();

    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
