import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID, Service } from '@angular/core';
import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import { Auth, connectAuthEmulator, getAuth, onAuthStateChanged, User } from 'firebase/auth';
import { connectFirestoreEmulator, Firestore, getFirestore } from 'firebase/firestore';
import { Observable, of, shareReplay } from 'rxjs';
import { environment } from '../../environments/environment';

let authEmulatorConnected = false;
let firestoreEmulatorConnected = false;

@Service()
export class FirebaseService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly app: FirebaseApp;
  readonly auth: Auth | null;
  readonly firestore: Firestore;

  /** Reactive Firebase Auth user stream (emits null during SSR) */
  readonly authUser$: Observable<User | null>;

  constructor() {
    const isBrowser = isPlatformBrowser(this.platformId);

    this.app = getApps().length > 0 ? getApp() : initializeApp(environment.firebase);
    this.firestore = getFirestore(this.app);

    if (environment.useEmulators && !firestoreEmulatorConnected) {
      connectFirestoreEmulator(
        this.firestore,
        environment.emulators.firestoreHost,
        environment.emulators.firestorePort,
      );
      firestoreEmulatorConnected = true;
    }

    if (isBrowser) {
      this.auth = getAuth(this.app);

      if (environment.useEmulators && !authEmulatorConnected) {
        connectAuthEmulator(this.auth, environment.emulators.authUrl, { disableWarnings: true });
        authEmulatorConnected = true;
      }

      const authInstance = this.auth;
      this.authUser$ = new Observable<User | null>((subscriber) =>
        onAuthStateChanged(
          authInstance,
          (user) => subscriber.next(user),
          (error) => subscriber.error(error),
        ),
      ).pipe(shareReplay({ bufferSize: 1, refCount: true }));
    } else {
      this.auth = null;
      this.authUser$ = of(null);
    }
  }
}
