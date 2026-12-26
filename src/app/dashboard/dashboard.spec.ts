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

  it('renders Ledger and Pro formas nav links and omits Suppliers and Products', async () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const navLinks = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('nav a'));
    const linkTexts = navLinks.map((link) => link.textContent?.trim());

    expect(linkTexts).toEqual(['Ledger', 'Pro formas']);
    expect(compiled.textContent).not.toContain('Suppliers');
    expect(compiled.textContent).not.toContain('Products');
  });

  it('redirects /dashboard to /dashboard/ledger and navigates between child routes', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(DashboardComponent);

    await router.navigateByUrl('/dashboard');
    await fixture.whenStable();

    expect(router.url).toBe('/dashboard/ledger');

    await router.navigateByUrl('/dashboard/pro-formas');
    await fixture.whenStable();

    expect(router.url).toBe('/dashboard/pro-formas');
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
