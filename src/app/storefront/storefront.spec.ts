import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { routes } from '../app.routes';
import { expectNoA11yViolations } from '../testing/axe.helper';
import { NewsletterService } from './services/newsletter/newsletter.service';
import { StorefrontComponent } from './storefront';

describe('StorefrontComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StorefrontComponent],
      providers: [
        provideRouter(routes),
        { provide: NewsletterService, useValue: { subscribe: () => of(undefined) } },
      ],
    }).compileComponents();
  });

  it('redirects root route to /compare, renders header and footer, and navigates between all storefront routes', async () => {
    const harness = await RouterTestingHarness.create('/');
    const router = TestBed.inject(Router);

    const compiled = harness.routeNativeElement as HTMLElement;
    expect(router.url).toBe('/compare');
    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('app-compare')).toBeTruthy();
    expect(compiled.querySelector('app-footer')).toBeTruthy();

    const navLinks = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('header nav a'));
    expect(navLinks.map((link) => link.textContent?.trim())).toEqual([
      'Shop',
      'Compare',
      'Guides',
      'Subscriptions',
      'Cart',
      'Account',
    ]);

    for (const path of ['/shop', '/compare', '/guides', '/subscriptions', '/cart', '/account']) {
      await harness.navigateByUrl(path);
      expect(router.url).toBe(path);
    }
  });

  it('has no AXE accessibility violations', async () => {
    const harness = await RouterTestingHarness.create('/shop');
    await expectNoA11yViolations(harness.routeNativeElement as HTMLElement);
  });
});
