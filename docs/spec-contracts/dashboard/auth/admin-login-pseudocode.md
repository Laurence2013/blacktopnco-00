# Do not execute this .md file unless explicitly told to do so!
# Pseudocode companion for ./admin-login-00.md
# Only add detailed step-by-step logic here when an EARS draft involves complex
# calculations, auth/security flows, or multi-branch edge cases.

## draft-01: Route-driven robots meta resolution (src/app/app.ts)

FUNCTION resolveRobotsMeta(snapshot: ActivatedRouteSnapshot) -> string | null:
  robots = null
  current = snapshot
  WHILE current != null:
    IF typeof current.data['robots'] == 'string' AND current.data['robots'].trim().length > 0:
      robots = current.data['robots'].trim()
    current = current.firstChild
  RETURN robots

ON Router.events FILTER (event is NavigationEnd) WITH takeUntilDestroyed():
  robots = resolveRobotsMeta(router.routerState.snapshot.root)
  IF robots != null:
    meta.updateTag({ name: 'robots', content: robots })
  ELSE:
    meta.removeTag("name='robots'")

## draft-03: getSafeReturnUrl & mapAuthError (src/app/dashboard/login/login.ts)

FUNCTION getSafeReturnUrl(candidate: string | null) -> string:
  IF candidate == null:
    RETURN '/dashboard/overview'

  trimmed = candidate.trim()
  isDashboardPath = (trimmed == '/dashboard') OR trimmed.startsWith('/dashboard/')
  isLoginPath = (trimmed == '/dashboard/login') OR trimmed.startsWith('/dashboard/login/') OR trimmed.startsWith('/dashboard/login?')
  hasUnsafeSequence = trimmed.includes('//') OR trimmed.includes('\\')

  IF isDashboardPath AND NOT isLoginPath AND NOT hasUnsafeSequence:
    RETURN trimmed

  RETURN '/dashboard/overview'

FUNCTION extractFirebaseErrorCode(error: unknown) -> string | null:
  IF error is object AND 'code' in error AND typeof error.code == 'string':
    RETURN error.code
  IF error instanceof Error:
    match = regex /\(auth\/[a-z0-9-]+\)/ on error.message
    IF match:
      RETURN match without parentheses
  RETURN null

FUNCTION mapAuthError(error: unknown) -> string:
  code = extractFirebaseErrorCode(error)

  SWITCH code:
    CASE 'auth/invalid-credential':
    CASE 'auth/wrong-password':
    CASE 'auth/user-not-found':
    CASE 'auth/invalid-email':
      RETURN 'Invalid email or password.'
    CASE 'auth/too-many-requests':
      RETURN 'Too many sign-in attempts. Please wait a few minutes and try again.'
    CASE 'auth/network-request-failed':
      RETURN 'Network error while signing in. Please check your connection and try again.'
    CASE 'auth/user-disabled':
      RETURN 'This account has been disabled.'

  IF error instanceof Error AND error.message.includes('admin access'):
    RETURN 'This account does not have admin access.'

  RETURN 'Sign-in failed. Please try again.'
