import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import { routes } from '../app.routes';
import { expectNoA11yViolations } from '../testing/axe.helper';
import { DashboardComponent } from './dashboard';
import { AdminAuthService } from './services/auth/admin-auth.service';
import { BookkeepingService } from './services/bookkeeping/bookkeeping.service';
import { ProFormasService } from './services/pro-formas/pro-formas.service';
import { FinanceLinksService } from './services/settings/finance-links.service';

describe('DashboardComponent', () => {
  let isAdminSubject: BehaviorSubject<boolean>;

  beforeEach(async () => {
    isAdminSubject = new BehaviorSubject<boolean>(true);

    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        provideRouter(routes),
        {
          provide: AdminAuthService,
          useValue: {
            isAdmin$: isAdminSubject.asObservable(),
            signOut: () => of(undefined),
          },
        },
        {
          provide: BookkeepingService,
          useValue: { getMasterCashbookDocs: () => of([]) },
        },
        {
          provide: ProFormasService,
          useValue: { getInputs: () => of([]) },
        },
        {
          provide: FinanceLinksService,
          useValue: { getFinanceLinks: () => of(null) },
        },
      ],
    }).compileComponents();
  });

  it('renders Overview, Finance, Operations, Community, Data & Growth, Subscriptions, and Settings nav links', async () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const railHeading = compiled.querySelector('.rail-heading')?.textContent;
    expect(railHeading).toContain('Admin');
    expect(railHeading).toContain('Dashboard');

    const navLinks = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('nav a'));
    const linkTexts = navLinks.map((link) => link.textContent?.trim());

    expect(linkTexts).toEqual([
      'Overview',
      'Finance',
      'Operations',
      'Community',
      'Data & Growth',
      'Subscriptions',
      'Settings',
    ]);
  });

  it('redirects /dashboard to /dashboard/overview and navigates between all child routes', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(DashboardComponent);

    await router.navigateByUrl('/dashboard');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/overview');

    await router.navigateByUrl('/dashboard/finance');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/finance/bookkeeping');

    await router.navigateByUrl('/dashboard/finance/pro-formas');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/finance/pro-formas');

    await router.navigateByUrl('/dashboard/operations');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/operations/suppliers');

    await router.navigateByUrl('/dashboard/operations/orders');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/operations/orders');

    await router.navigateByUrl('/dashboard/operations/customers');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/operations/customers');

    await router.navigateByUrl('/dashboard/operations/products');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/operations/products');

    await router.navigateByUrl('/dashboard/operations/products/california-scents');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/operations/products/california-scents');

    await router.navigateByUrl('/dashboard/operations/categories-attributes');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/operations/categories-attributes');

    await router.navigateByUrl('/dashboard/community');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/community/review-ratings');

    await router.navigateByUrl('/dashboard/community/comments');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/community/comments');

    await router.navigateByUrl('/dashboard/community/moderate-queue');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/community/moderate-queue');

    await router.navigateByUrl('/dashboard/community/users');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/community/users');

    await router.navigateByUrl('/dashboard/data-n-growth');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/data-n-growth/comparison-matrices');

    await router.navigateByUrl('/dashboard/data-n-growth/promotions');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/data-n-growth/promotions');

    await router.navigateByUrl('/dashboard/data-n-growth/content-guides');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/data-n-growth/content-guides');

    await router.navigateByUrl('/dashboard/subscriptions');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/subscriptions/b2c');

    await router.navigateByUrl('/dashboard/subscriptions/b2b');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/subscriptions/b2b');

    await router.navigateByUrl('/dashboard/subscriptions/pro-membership');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/subscriptions/pro-membership');

    await router.navigateByUrl('/dashboard/settings');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/settings');
  });

  it('renders the admin footer', async () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const footer = compiled.querySelector('footer.admin-footer');
    expect(footer?.textContent?.trim()).toBe('© 2027 BlackTop & Co.');
  });

  it('redirects to /dashboard/login when isAdmin$ emits false mid-session', async () => {
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    const fixture = TestBed.createComponent(DashboardComponent);
    await fixture.whenStable();

    expect(navSpy).not.toHaveBeenCalled();

    isAdminSubject.next(false);
    await fixture.whenStable();

    expect(navSpy).toHaveBeenCalledWith('/dashboard/login');
  });

  it('has no AXE accessibility violations', async () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    await fixture.whenStable();

    await expectNoA11yViolations(fixture.nativeElement as HTMLElement, {
      rules: {
        // Standalone shell test does not render a routed child heading
        'page-has-heading-one': { enabled: false },
      },
    });
  });
});
