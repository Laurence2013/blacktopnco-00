import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';
import { AdminAuthService } from './dashboard/services/auth/admin-auth.service';
import { expectNoA11yViolations } from './testing/axe.helper';

describe('App', () => {
  let isAdminSubject: BehaviorSubject<boolean>;

  beforeEach(async () => {
    isAdminSubject = new BehaviorSubject<boolean>(false);

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes),
        {
          provide: AdminAuthService,
          useValue: {
            isAdmin$: isAdminSubject.asObservable(),
            signIn: () => of(true),
            signOut: () => of(undefined),
          },
        },
      ],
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

    expect(compiled.querySelector('app-storefront')).toBeTruthy();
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

  it('should redirect unauthenticated /dashboard requests to /dashboard/login', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/dashboard');
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(router.url).toBe('/dashboard/login');
    expect(compiled.querySelector('app-admin-login')).toBeTruthy();
    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Admin Sign In');

    await expectNoA11yViolations(compiled);
  });

  it('should lazy-load the dashboard shell for authenticated admins and default to /dashboard/overview without storefront chrome', async () => {
    isAdminSubject.next(true);

    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/dashboard');
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(router.url).toBe('/dashboard/overview');
    expect(compiled.querySelector('app-storefront')).toBeNull();
    expect(compiled.querySelector('app-header')).toBeNull();
    expect(compiled.querySelector('app-footer')).toBeNull();
    expect(compiled.querySelector('app-dashboard')).toBeTruthy();
    expect(compiled.querySelector('app-overview')).toBeTruthy();
    expect(compiled.querySelector('app-overview h1')?.textContent?.trim()).toBe('Overview');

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
