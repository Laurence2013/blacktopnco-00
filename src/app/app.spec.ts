import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';
import { AdminAuthService } from './dashboard/services/auth/admin-auth.service';
import { NewsletterService } from './storefront/services/newsletter/newsletter.service';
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
        {
          provide: NewsletterService,
          useValue: { subscribe: () => of(undefined) },
        },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should redirect root route to /compare inside the storefront shell', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(router.url).toBe('/compare');
    expect(compiled.querySelector('app-storefront')).toBeTruthy();
    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('app-header h1')?.textContent?.trim()).toBe('BlackTop & Co');
    expect(compiled.querySelector('app-compare')).toBeTruthy();
    expect(compiled.querySelector('app-compare h1')?.textContent?.trim()).toBe('Compare');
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

  it('sets noindex, nofollow robots meta tag on non-indexable routes and removes it on /compare', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const meta = TestBed.inject(Meta);

    for (const path of ['/dashboard/login', '/shop', '/guides', '/subscriptions', '/cart', '/account']) {
      await router.navigateByUrl(path);
      await fixture.whenStable();
      expect(meta.getTag("name='robots'")?.content).toBe('noindex, nofollow');
    }

    isAdminSubject.next(true);
    await router.navigateByUrl('/dashboard/overview');
    await fixture.whenStable();
    expect(meta.getTag("name='robots'")?.content).toBe('noindex, nofollow');

    await router.navigateByUrl('/compare');
    await fixture.whenStable();
    expect(meta.getTag("name='robots'")).toBeNull();
  });

  it('redirects already-authenticated admins away from /dashboard/login to /dashboard/overview', async () => {
    isAdminSubject.next(true);

    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/dashboard/login');
    await fixture.whenStable();

    expect(router.url).toBe('/dashboard/overview');
  });

  it('redirects active dashboard sessions back to /dashboard/login when admin auth is lost', async () => {
    isAdminSubject.next(true);

    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/dashboard/overview');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/overview');

    isAdminSubject.next(false);
    await fixture.whenStable();

    expect(router.url).toBe('/dashboard/login');
  });
});
