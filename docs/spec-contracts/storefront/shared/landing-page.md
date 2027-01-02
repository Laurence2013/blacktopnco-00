# Do not execute this .md file unless explicitly told to do so!
# ID is the draft ID
# Status is either completed or in-progress
# Implement is where to implement the EARS, which file
# Verify is how to confirm the implementation passes
# Contract defines dependencies, exposed API/state, and scope
# Requirements (EARS) define testable behavior using THE/WHEN/IF/WHILE ... SHALL ...

ID: draft-00
Status: completed
Implement: [
	src/app/storefront/interfaces/newsletter.interface.ts,
	src/app/storefront/services/newsletter/newsletter.service.ts,
	firestore.rules
]
Verify: ng test --include=src/app/storefront/services/newsletter/newsletter.service.spec.ts
Contract:
- Depends on: FirebaseService, PLATFORM_ID
- Exposes: NewsletterSubscriberDoc interface and public emailSub(email: string, sourceRoute: string): Observable<void>
- Scope: Write-only newsletter signup persistence in Firestore collection 'newsletter-subscribers-00' (no public reads, no email sending).

Requirements (EARS):
1. THE NewsletterService SHALL expose public emailSub(email: string, sourceRoute: string): Observable<void> using @Service() and inject().
2. IF the platform is not a browser (!isPlatformBrowser(this.platformId)), THEN emailSub() SHALL return throwError(...) without calling Firestore.
3. WHEN emailSub(email, sourceRoute) is called in a browser, THE service SHALL trim and lowercase email, validate sourceRoute is non-empty, and create a document in Firestore collection 'newsletter-subscribers-00' containing email, sourceRoute, marketingConsent: true, and subscribedAt (ISO-8601 timestamp).
4. IF Firestore rejects the write, THEN emailSub() SHALL propagate an Observable error for the calling component to display a user-friendly alert.
5. THE firestore.rules file SHALL allow public create on 'newsletter-subscribers-00/{subscriberId}' ONLY when the payload passes strict field allowlist, length, email regex, sourceRoute allowlist ('shop' | 'guides' | 'subscriptions' | 'cart' | 'account' | 'compare'), marketingConsent == true, and ISO-8601 timestamp validation, AND SHALL restrict read, update, and delete strictly to isAdmin().

ID: draft-01
Status: completed
Implement: [
	src/app/storefront/shared/landing-page/landing-page.ts,
	src/app/storefront/shared/landing-page/landing-page.html,
	src/app/storefront/shared/landing-page/landing-page.css
]
Verify: ng test --include=src/app/storefront/shared/landing-page/landing-page.spec.ts
Contract:
- Depends on: NewsletterService, @angular/forms/signals, RouterLink, toSignal (@angular/core/rxjs-interop)
- Inputs: pageTitle (required string), sectionHeading (required string), description (required string), sourceRoute (required string)
- State: UI-only signals for newsletter form model (email, marketingConsent) and derived submitting, submitted, and errorMessage computed signals bridged from a declarative Subject + exhaustMap RxJS pipeline via toSignal(); readonly socialLinks list for Facebook, Instagram, and TikTok (initialized with url: '')
- Scope: Reusable SSR-safe, WCAG AA / AXE-compliant Coming Soon + Newsletter Signup + Social Follow landing section shared by unbuilt storefront tabs.

Requirements (EARS):
1. THE StorefrontLandingPageComponent SHALL render a semantic <main> landmark with an <h1> displaying pageTitle(), a "Coming Soon" status badge, an <h2> displaying sectionHeading(), and a paragraph displaying description().
2. THE StorefrontLandingPageComponent SHALL render a newsletter signup form built with Signal Forms (@angular/forms/signals) containing a required valid email input, a required marketing-consent checkbox, and a submit button.
3. WHEN the user submits the newsletter form with invalid inputs, THE component SHALL display an accessible role="alert" validation message without calling NewsletterService.emailSub().
4. WHEN the user submits valid newsletter inputs, THE component SHALL drive NewsletterService.emailSub(email, sourceRoute()) through a declarative Subject + exhaustMap pipeline bridged via toSignal() (no manual .subscribe() calls), disable the submit button and ignore duplicate submits while in flight, and on success display an accessible role="status" confirmation message and reset the form.
5. IF NewsletterService.emailSub() emits an error, THEN the component SHALL catch the error inside the inner pipeline (keeping the outer stream alive for retries), re-enable the submit button, and display an accessible role="alert" error message without exposing internal errors.
6. THE StorefrontLandingPageComponent SHALL define socialLinks for Facebook, Instagram, and TikTok initialized with url: ''.
7. IF a socialLinks item has a non-empty url, THEN THE component SHALL render an external <a> link with target="_blank", rel="noopener noreferrer", and screen-reader-only "(opens in a new tab)" text.
8. IF a socialLinks item has an empty url (''), THEN THE component SHALL render a non-interactive accessible badge/span (never <a href="">) indicating the channel is coming soon.
9. THE StorefrontLandingPageComponent SHALL render navigation links to /compare and the official eBay store (https://www.ebay.co.uk/usr/blacktopnco).
10. THE StorefrontLandingPageComponent SHALL pass all AXE accessibility checks and render without browser-only globals during SSR.

ID: draft-02
Status: completed
Implement: [
	src/app/storefront/shop/shop.ts,
	src/app/storefront/shop/shop.html,
	src/app/storefront/guides/guides.ts,
	src/app/storefront/guides/guides.html,
	src/app/storefront/subscriptions/subscriptions.ts,
	src/app/storefront/subscriptions/subscriptions.html,
	src/app/storefront/cart/cart.ts,
	src/app/storefront/cart/cart.html,
	src/app/storefront/account/account.ts,
	src/app/storefront/account/account.html
]
Verify: [
	ng test --include=src/app/storefront/shop/shop.spec.ts,
	ng test --include=src/app/storefront/guides/guides.spec.ts,
	ng test --include=src/app/storefront/subscriptions/subscriptions.spec.ts,
	ng test --include=src/app/storefront/cart/cart.spec.ts,
	ng test --include=src/app/storefront/account/account.spec.ts,
	ng test --include=src/app/storefront/storefront.spec.ts
]
Contract:
- Depends on: StorefrontLandingPageComponent
- Exposes: Page-specific pageTitle, sectionHeading, description, and sourceRoute bindings on each unbuilt storefront route
- Scope: Wire Shop, Guides, Subscriptions, Cart, and Account to StorefrontLandingPageComponent; leave CompareComponent separate for the MVP Comparison Matrix table.

Requirements (EARS):
1. THE ShopComponent, GuidesComponent, StorefrontSubscriptionsComponent, CartComponent, and AccountComponent SHALL each render StorefrontLandingPageComponent with tailored pageTitle, sectionHeading, description, and sourceRoute values.
2. THE CompareComponent SHALL NOT be overwritten by this draft so it remains dedicated to the MVP Comparison Matrix table.
3. EACH updated storefront component spec and storefront.spec.ts SHALL verify the page <h1> heading, newsletter/social presence, and zero AXE accessibility violations.

ID: draft-03
Status: completed
Implement: [
	src/app/app.routes.ts,
	src/app/app.routes.server.ts
]
Verify: [
	ng test --include=src/app/app.spec.ts,
	ng test --include=src/app/storefront/storefront.spec.ts,
	npm run build
]
Contract:
- Depends on: Route data.robots sync in App (from admin-login-00.md draft-01) and @angular/ssr ServerRoute config
- Exposes: Root redirect '' -> 'compare' with RenderMode.Server, and data: { robots: 'noindex, nofollow' } on temporary coming-soon routes
- Scope: Direct customers straight to /compare as the MVP entry point while keeping temporary coming-soon routes non-indexable.

Requirements (EARS):
1. THE root storefront child route (path: '') in src/app/app.routes.ts SHALL redirect to 'compare' with pathMatch: 'full'.
2. THE server route configuration for path: '' in src/app/app.routes.server.ts SHALL use RenderMode.Server instead of RenderMode.Prerender so SSR handles the redirect cleanly.
3. THE route configuration in src/app/app.routes.ts SHALL add data: { robots: 'noindex, nofollow' } to routes 'shop', 'guides', and 'subscriptions' while they render temporary coming-soon pages.
4. THE 'compare' route SHALL NOT define data.robots so it remains fully indexable by search engines and AI agents.
5. THE app.spec.ts and storefront.spec.ts test suites SHALL verify that navigating to '/' redirects to '/compare', '/compare' has no robots meta tag, and '/shop', '/guides', and '/subscriptions' set meta[name="robots"] to 'noindex, nofollow'.
