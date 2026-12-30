# Do not execute this .md file unless explicitly told to do so!
# ID is the draft ID
# Status is either completed or in-progress
# Implement is where to implement the EARS, which file
# Verify is how to confirm the implementation passes
# Contract defines dependencies, exposed API/state, and scope
# Requirements (EARS) define testable behavior using THE/WHEN/IF/WHILE ... SHALL ...

ID: draft-00
Status: completed
Implement: public/robots.txt
Verify: npm run build (confirm dist/blacktopnco-01/browser/robots.txt exists and disallows /dashboard, /cart, /account)
Contract:
- Depends on: Angular public assets configuration in angular.json
- Exposes: Static /robots.txt served at the application root
- Scope: Crawler hygiene only (does not replace authentication or Firestore security rules).

Requirements (EARS):
1. THE application SHALL provide a static robots.txt file at public/robots.txt.
2. THE robots.txt file SHALL define a User-agent: * section that disallows /dashboard, /dashboard/, /cart, and /account.
3. THE robots.txt file SHALL allow crawling of public storefront routes via Allow: /.

ID: draft-01
Status: completed
Implement: [
	src/app/app.routes.ts,
	src/app/app.ts
]
Verify: ng test --include=src/app/app.spec.ts
Contract:
- Depends on: Router, NavigationEnd, Meta (@angular/platform-browser), DestroyRef
- Exposes: Route data property data.robots on non-indexable routes and reactive meta[name="robots"] synchronization in App
- Scope: Keep src/app/storefront/ and src/app/dashboard/ decoupled by reading generic route data['robots'] in App only.

Requirements (EARS):
1. THE route configuration in src/app/app.routes.ts SHALL define data: { robots: 'noindex, nofollow' } on routes 'dashboard/login', 'dashboard', 'cart', and 'account'.
2. WHEN Router emits a NavigationEnd event, THE App component SHALL inspect the active route snapshot hierarchy for a data['robots'] string value.
3. IF an active route or ancestor route defines a non-empty data['robots'] value, THEN App SHALL set or update <meta name="robots" content="..."> with that value via Meta.updateTag().
4. IF no active route in the hierarchy defines data['robots'], THEN App SHALL remove any existing <meta name="robots"> tag via Meta.removeTag("name='robots'").
5. WHEN App is destroyed, THE component SHALL automatically unsubscribe from Router.events using takeUntilDestroyed().

ID: draft-02
Status: completed
Implement: [
	src/app/dashboard/guards/admin-guest.guard.ts,
	src/app/app.routes.ts
]
Verify: [
	ng test --include=src/app/dashboard/guards/admin-guest.guard.spec.ts,
	ng test --include=src/app/app.spec.ts
]
Contract:
- Depends on: AdminAuthService.isAdmin$, Router
- Exposes: export const adminGuestGuard: CanActivateFn
- Scope: Prevent already-authenticated admins from remaining on /dashboard/login.

Requirements (EARS):
1. THE adminGuestGuard SHALL subscribe to AdminAuthService.isAdmin$ with take(1).
2. IF AdminAuthService.isAdmin$ emits true, THEN adminGuestGuard SHALL return a UrlTree redirecting to '/dashboard/overview'.
3. IF AdminAuthService.isAdmin$ emits false, THEN adminGuestGuard SHALL return true to allow access to '/dashboard/login'.
4. THE route configuration in src/app/app.routes.ts SHALL attach canActivate: [adminGuestGuard] to the 'dashboard/login' route.

ID: draft-03
Status: completed
Implement: src/app/dashboard/login/login.ts
Verify: ng test --include=src/app/dashboard/login/login.spec.ts
Contract:
- Depends on: AdminAuthService, Router, ActivatedRoute, DestroyRef
- Exposes: Internal helpers getSafeReturnUrl(candidate: string | null): string and mapAuthError(error: unknown): string within AdminLoginComponent
- Scope: Production-safe error mapping and strict open-redirect prevention on returnUrl (no UI layout changes). See ./admin-login-pseudocode.md for branching rules.

Requirements (EARS):
1. WHEN getSafeReturnUrl(candidate) receives a non-null string equal to '/dashboard' or starting with '/dashboard/' that does not start with '/dashboard/login' and contains neither '//' nor '\', THE helper SHALL return candidate.
2. IF candidate is null, empty, or fails any check in Requirement 1, THEN getSafeReturnUrl(candidate) SHALL return '/dashboard/overview'.
3. IF signIn fails with Firebase error code 'auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found', or 'auth/invalid-email', THEN mapAuthError() SHALL return 'Invalid email or password.' without revealing account existence.
4. IF signIn fails with Firebase error code 'auth/too-many-requests', THEN mapAuthError() SHALL return 'Too many sign-in attempts. Please wait a few minutes and try again.'.
5. IF signIn fails with Firebase error code 'auth/network-request-failed', THEN mapAuthError() SHALL return 'Network error while signing in. Please check your connection and try again.'.
6. IF signIn fails with Firebase error code 'auth/user-disabled', THEN mapAuthError() SHALL return 'This account has been disabled.'.
7. IF signIn fails because the signed-in account lacks the admin custom claim, THEN mapAuthError() SHALL return 'This account does not have admin access.'.
8. IF signIn fails with any other unknown error, THEN mapAuthError() SHALL return 'Sign-in failed. Please try again.' without mentioning local emulators.

ID: draft-04
Status: completed
Implement: src/app/dashboard/dashboard.ts
Verify: [
	ng test --include=src/app/dashboard/dashboard.spec.ts,
	ng test --include=src/app/app.spec.ts
]
Contract:
- Depends on: AdminAuthService.isAdmin$, Router, DestroyRef
- Exposes: Existing DashboardComponent signOut() method and reactive auth-loss redirect
- Scope: Protect active dashboard sessions if auth state becomes non-admin mid-session (e.g., sign-out in another tab or expired/revoked session).

Requirements (EARS):
1. WHILE DashboardComponent is active, THE component SHALL subscribe to AdminAuthService.isAdmin$ using takeUntilDestroyed().
2. IF AdminAuthService.isAdmin$ emits false while DashboardComponent is active, THEN DashboardComponent SHALL navigate to '/dashboard/login'.
3. IF AdminAuthService.isAdmin$ emits true, THEN DashboardComponent SHALL NOT trigger a redirect.
