import { inject, Service } from '@angular/core';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import {
  catchError,
  from,
  map,
  Observable,
  of,
  shareReplay,
  switchMap,
  throwError,
} from 'rxjs';
import { FirebaseService } from '../../../services/firebase.service';

@Service()
export class AdminAuthService {
  private readonly firebase = inject(FirebaseService);

  readonly authUser$ = this.firebase.authUser$;

  readonly isAdmin$: Observable<boolean> = this.firebase.authUser$.pipe(
    switchMap((user) => {
      if (!user) {
        return of(false);
      }

      return from(user.getIdTokenResult()).pipe(
        map((tokenResult) => tokenResult.claims['admin'] === true),
        catchError(() => of(false)),
      );
    }),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  public signIn(email: string, password: string): Observable<boolean> {
    const auth = this.firebase.auth;
    if (!auth) {
      return throwError(() => new Error('Authentication is only available in the browser.'));
    }

    return from(signInWithEmailAndPassword(auth, email, password)).pipe(
      switchMap((credential) => from(credential.user.getIdTokenResult(true))),
      switchMap((tokenResult) => {
        if (tokenResult.claims['admin'] === true) {
          return of(true);
        }

        return from(signOut(auth)).pipe(
          switchMap(() =>
            throwError(() => new Error('This account does not have admin access.')),
          ),
        );
      }),
    );
  }

  public signOut(): Observable<void> {
    const auth = this.firebase.auth;
    if (!auth) {
      return of(undefined);
    }

    return from(signOut(auth));
  }
}
