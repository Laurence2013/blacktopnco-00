import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from '../app.routes';
import { expectNoA11yViolations } from '../testing/axe.helper';
import { DashboardComponent } from './dashboard';

describe('DashboardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('renders Finance, Operations, and Products nav links', async () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const railHeading = compiled.querySelector('.rail-heading')?.textContent;
    expect(railHeading).toContain('Admin');
    expect(railHeading).toContain('Dashboard');

    const navLinks = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('nav a'));
    const linkTexts = navLinks.map((link) => link.textContent?.trim());

    expect(linkTexts).toEqual(['Finance', 'Operations', 'Products']);
  });

  it('redirects /dashboard to /dashboard/finance/ledger and navigates between all child routes', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(DashboardComponent);

    await router.navigateByUrl('/dashboard');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/finance/ledger');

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

    await router.navigateByUrl('/dashboard/operations/categories-attributes');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/operations/categories-attributes');

    await router.navigateByUrl('/dashboard/products');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/products');

    await router.navigateByUrl('/dashboard/products/california-scents');
    await fixture.whenStable();
    expect(router.url).toBe('/dashboard/products/california-scents');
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
