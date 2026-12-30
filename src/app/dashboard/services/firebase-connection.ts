import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID, Service } from '@angular/core';

import { collection, getDocs } from 'firebase/firestore';

import { catchError, from, map, Observable, of } from 'rxjs';

import { FirebaseService } from '../../services/firebase.service';

@Service()
export class FirebaseConnection {
  private readonly firebase = inject(FirebaseService);
  private readonly platformId = inject(PLATFORM_ID);

	public fireBaseConnection<T extends { id: string }>(collectionName: string): Observable<T[]> {
		if (!isPlatformBrowser(this.platformId)) {
			return of([]);
		}
		const collectionRef = collection(this.firebase.firestore, collectionName);
		return from(getDocs(collectionRef)).pipe(
			map((snapshot) =>
				snapshot.docs.map(
					(doc) =>
						({
							id: doc.id,
							...(doc.data() as Omit<T, 'id'>),
						}) as T,
				),
			),
			catchError((error: unknown) => {
				console.error(`[BookkeepingService] Failed to fetch ${collectionName}:`, error);
				return of([]);
			}),
		);
	}
}
