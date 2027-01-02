import { Component, computed, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { email, form, FormField, required } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { catchError, exhaustMap, map, of, startWith, Subject, tap } from 'rxjs';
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

type SubmitAction =
  | { readonly kind: 'invalid'; readonly message: string }
  | { readonly kind: 'valid'; readonly email: string; readonly sourceRoute: NewsletterSourceRoute };

type SubmitState =
  | { readonly status: 'idle'; readonly errorMessage: null }
  | { readonly status: 'submitting'; readonly errorMessage: null }
  | { readonly status: 'submitted'; readonly errorMessage: null }
  | { readonly status: 'error'; readonly errorMessage: string };

const INITIAL_SUBMIT_STATE: SubmitState = { status: 'idle', errorMessage: null };

@Component({
  selector: 'app-storefront-landing-page',
  imports: [FormField, RouterLink],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class StorefrontLandingPageComponent {
  private readonly newsletterService = inject(NewsletterService);
  private readonly submitTrigger$ = new Subject<SubmitAction>();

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

  private readonly submitState = toSignal(
    this.submitTrigger$.pipe(
      exhaustMap((action) => {
        if (action.kind === 'invalid') {
          return of<SubmitState>({ status: 'error', errorMessage: action.message });
        }

        return this.newsletterService.emailSub(action.email, action.sourceRoute).pipe(
          tap(() => this.formModel.set({ email: '', marketingConsent: false })),
          map((): SubmitState => ({ status: 'submitted', errorMessage: null })),
          startWith<SubmitState>({ status: 'submitting', errorMessage: null }),
          catchError(() =>
            of<SubmitState>({
              status: 'error',
              errorMessage: 'Could not complete sign-up right now. Please try again shortly.',
            }),
          ),
        );
      }),
    ),
    { initialValue: INITIAL_SUBMIT_STATE },
  );

  protected readonly submitting = computed(() => this.submitState().status === 'submitting');
  protected readonly submitted = computed(() => this.submitState().status === 'submitted');
  protected readonly errorMessage = computed(() => this.submitState().errorMessage);

  protected onSubmit(event: Event): void {
    event.preventDefault();

    if (this.newsletterForm().invalid() || !this.formModel().marketingConsent) {
      this.submitTrigger$.next({
        kind: 'invalid',
        message: 'Please enter a valid email address and tick the consent box.',
      });
      return;
    }

    this.submitTrigger$.next({
      kind: 'valid',
      email: this.formModel().email,
      sourceRoute: this.sourceRoute(),
    });
  }
}
