import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, Subject, throwError } from 'rxjs';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { NewsletterService } from '../../services/newsletter/newsletter.service';
import { StorefrontLandingPageComponent } from './landing-page';

describe('StorefrontLandingPageComponent', () => {
  let fixture: ComponentFixture<StorefrontLandingPageComponent>;
  let emailSubMock: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    emailSubMock = vi.fn().mockReturnValue(of(undefined));

    await TestBed.configureTestingModule({
      imports: [StorefrontLandingPageComponent],
      providers: [
        provideRouter([]),
        {
          provide: NewsletterService,
          useValue: { emailSub: emailSubMock },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(StorefrontLandingPageComponent);
    fixture.componentRef.setInput('pageTitle', 'Shop');
    fixture.componentRef.setInput('sectionHeading', 'Store Launching Soon');
    fixture.componentRef.setInput('description', 'Curated detailing products coming soon.');
    fixture.componentRef.setInput('sourceRoute', 'shop');
    await fixture.whenStable();
  });

  it('renders heading, badge, description, social badges, and quick links without empty href anchors', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Shop');
    expect(compiled.querySelector('.status-badge')?.textContent).toContain('Coming Soon');
    expect(compiled.querySelector('.section-heading')?.textContent?.trim()).toBe(
      'Store Launching Soon',
    );
    expect(compiled.querySelector('.description')?.textContent?.trim()).toBe(
      'Curated detailing products coming soon.',
    );

    const socialText = compiled.querySelector('.social-list')?.textContent ?? '';
    expect(socialText).toContain('Facebook');
    expect(socialText).toContain('Instagram');
    expect(socialText).toContain('TikTok');
    expect(compiled.querySelector('a[href=""]')).toBeNull();

    const compareLink = compiled.querySelector<HTMLAnchorElement>('a.primary-link');
    expect(compareLink?.getAttribute('href')).toBe('/compare');
    const ebayLink = compiled.querySelector<HTMLAnchorElement>('a.secondary-link');
    expect(ebayLink?.getAttribute('href')).toBe('https://www.ebay.co.uk/usr/blacktopnco');
    expect(ebayLink?.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('shows validation alert when submitted with invalid email or missing consent', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(emailSubMock).not.toHaveBeenCalled();
    expect(compiled.querySelector('[role="alert"]')?.textContent).toContain(
      'Please enter a valid email address and tick the consent box.',
    );
  });

  it('submits valid newsletter signup to Firestore service and displays status message', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const emailInput = compiled.querySelector<HTMLInputElement>('input[type="email"]');
    const consentInput = compiled.querySelector<HTMLInputElement>('input[type="checkbox"]');

    if (emailInput && consentInput) {
      emailInput.value = 'driver@example.com';
      emailInput.dispatchEvent(new Event('input'));
      consentInput.click();
    }
    await fixture.whenStable();

    compiled.querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(emailSubMock).toHaveBeenCalledWith('driver@example.com', 'shop');
    expect(compiled.querySelector('[role="status"]')?.textContent).toContain('Thanks for signing up');
  });

  it('ignores duplicate submissions while a request is in flight via exhaustMap', async () => {
    const pending$ = new Subject<void>();
    emailSubMock.mockReturnValue(pending$.asObservable());

    const compiled = fixture.nativeElement as HTMLElement;
    const emailInput = compiled.querySelector<HTMLInputElement>('input[type="email"]');
    const consentInput = compiled.querySelector<HTMLInputElement>('input[type="checkbox"]');
    const formEl = compiled.querySelector<HTMLFormElement>('form');

    if (emailInput && consentInput) {
      emailInput.value = 'driver@example.com';
      emailInput.dispatchEvent(new Event('input'));
      consentInput.click();
    }
    await fixture.whenStable();

    formEl?.dispatchEvent(new Event('submit'));
    formEl?.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(emailSubMock).toHaveBeenCalledTimes(1);
    expect(compiled.querySelector<HTMLButtonElement>('button[type="submit"]')?.disabled).toBe(true);

    pending$.next();
    pending$.complete();
    await fixture.whenStable();

    expect(compiled.querySelector<HTMLButtonElement>('button[type="submit"]')?.disabled).toBe(false);
    expect(compiled.querySelector('[role="status"]')?.textContent).toContain('Thanks for signing up');
  });

  it('shows user-friendly alert when NewsletterService fails and allows retrying', async () => {
    emailSubMock.mockReturnValueOnce(throwError(() => new Error('permission-denied')));
    const compiled = fixture.nativeElement as HTMLElement;
    const emailInput = compiled.querySelector<HTMLInputElement>('input[type="email"]');
    const consentInput = compiled.querySelector<HTMLInputElement>('input[type="checkbox"]');
    const formEl = compiled.querySelector<HTMLFormElement>('form');

    if (emailInput && consentInput) {
      emailInput.value = 'driver@example.com';
      emailInput.dispatchEvent(new Event('input'));
      consentInput.click();
    }
    await fixture.whenStable();

    formEl?.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(compiled.querySelector('[role="alert"]')?.textContent?.trim()).toBe(
      'Could not complete sign-up right now. Please try again shortly.',
    );

    emailSubMock.mockReturnValueOnce(of(undefined));
    formEl?.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(compiled.querySelector('[role="alert"]')).toBeNull();
    expect(compiled.querySelector('[role="status"]')?.textContent).toContain('Thanks for signing up');
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
