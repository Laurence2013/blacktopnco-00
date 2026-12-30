import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { email, form, FormField, required } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { catchError, EMPTY, finalize } from 'rxjs';
import { NewsletterSourceRoute } from '../../interfaces/newsletter.interface';
import { NewsletterService } from '../../services/newsletter/newsletter.service';

interface NewsletterFormModel {
  email: string;
  marketingConsent: boolean;
}

export interface SocialLinkItem {
  readonly label: string;
  readonly url: string;
}

@Component({
  selector: 'app-storefront-landing-page',
  imports: [FormField, RouterLink],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class StorefrontLandingPageComponent {
  private readonly newsletterService = inject(NewsletterService);
  private readonly destroyRef = inject(DestroyRef);

  readonly pageTitle = input.required<string>();
  readonly sectionHeading = input.required<string>();
  readonly description = input.required<string>();
  readonly sourceRoute = input.required<NewsletterSourceRoute>();

  protected readonly ebayUrl = 'https://www.ebay.co.uk/usr/blacktopnco';

  protected readonly socialLinks: readonly SocialLinkItem[] = [
    { label: 'Facebook', url: '' },
    { label: 'Instagram', url: '' },
    { label: 'TikTok', url: '' },
  ];

  protected readonly submitting = signal(false);
  protected readonly submitted = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly formModel = signal<NewsletterFormModel>({
    email: '',
    marketingConsent: false,
  });

  protected readonly newsletterForm = form(this.formModel, (schemaPath) => {
    required(schemaPath.email, { message: 'Email address is required.' });
    email(schemaPath.email, { message: 'Enter a valid email address.' });
    required(schemaPath.marketingConsent, {
      message: 'Please confirm you agree to receive email updates.',
    });
  });

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.errorMessage.set(null);
    this.submitted.set(false);

    if (this.newsletterForm().invalid() || !this.formModel().marketingConsent) {
      this.errorMessage.set('Please enter a valid email address and tick the consent box.');
      return;
    }

    this.submitting.set(true);


    this.newsletterService
      .emailSub(this.formModel().email, this.sourceRoute())
      .pipe(
        catchError(() => {
          this.errorMessage.set('Could not complete sign-up right now. Please try again shortly.');
          return EMPTY;
        }),
        finalize(() => this.submitting.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.submitted.set(true);
        this.formModel.set({ email: '', marketingConsent: false });
      });
  }
}
