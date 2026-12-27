import { Service } from '@angular/core';
import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import { Auth, connectAuthEmulator, getAuth, onAuthStateChanged, User } from 'firebase/auth';
import { connectFirestoreEmulator, Firestore, getFirestore } from 'firebase/firestore';
import { Observable, shareReplay } from 'rxjs';
import { environment } from '../../environments/environment';

let emulatorsConnected = false;

@Service()
export class FirebaseService {
  readonly app: FirebaseApp;
  readonly auth: Auth;
  readonly firestore: Firestore;

  /** Reactive Firebase Auth user stream */
  readonly authUser$: Observable<User | null>;

  constructor() {
    this.app = getApps().length > 0 ? getApp() : initializeApp(environment.firebase);
    this.auth = getAuth(this.app);
    this.firestore = getFirestore(this.app);

    if (environment.useEmulators && !emulatorsConnected) {
      connectAuthEmulator(this.auth, environment.emulators.authUrl, { disableWarnings: true });
      connectFirestoreEmulator(
        this.firestore,
        environment.emulators.firestoreHost,
        environment.emulators.firestorePort,
      );
      emulatorsConnected = true;
    }

    this.authUser$ = new Observable<User | null>((subscriber) =>
      onAuthStateChanged(
        this.auth,
        (user) => subscriber.next(user),
        (error) => subscriber.error(error),
      ),
    ).pipe(shareReplay({ bufferSize: 1, refCount: true }));
  }
}
