import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { expectNoA11yViolations } from '../../testing/axe.helper';
import { NewsletterService } from '../services/newsletter/newsletter.service';
import { StorefrontSubscriptionsComponent } from './subscriptions';

describe('StorefrontSubscriptionsComponent', () => {
  let fixture: ComponentFixture<StorefrontSubscriptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StorefrontSubscriptionsComponent],
      providers: [
        provideRouter([]),
        { provide: NewsletterService, useValue: { subscribe: () => of(undefined) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(StorefrontSubscriptionsComponent);
    await fixture.whenStable();
  });

  it('renders Subscriptions heading, newsletter signup, and social links via shared landing page', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Subscriptions');
    expect(compiled.querySelector('app-storefront-landing-page')).toBeTruthy();
    expect(compiled.querySelector('form.newsletter-form')).toBeTruthy();
    expect(compiled.querySelector('.social-list')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
