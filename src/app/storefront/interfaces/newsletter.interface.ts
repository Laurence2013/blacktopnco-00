export type NewsletterSourceRoute =
  | 'shop'
  | 'guides'
  | 'subscriptions'
  | 'cart'
  | 'account'
  | 'compare';

export interface NewsletterSubscriberDoc {
  email: string;
  sourceRoute: NewsletterSourceRoute;
  marketingConsent: true;
  subscribedAt: string;
}
