import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID, Service } from '@angular/core';
import { collection, getDocs } from 'firebase/firestore';
import { catchError, from, map, Observable, of } from 'rxjs';
import { FirebaseService } from '../../../services/firebase.service';
import { MasterCashbookDoc, SupplierInvoiceDocs } from '../../interfaces/bookkeeping.interface';

@Service()
export class BookkeepingService {
  private readonly firebase = inject(FirebaseService);
  private readonly platformId = inject(PLATFORM_ID);

	public getMasterCashbookDocs(): Observable<MasterCashbookDoc[]> {
		return this.fireBaseConnection<MasterCashbookDoc>('master-cashbook-00');
	}
	public getSupplierInvoiceDocs(): Observable<SupplierInvoiceDocs[]> {
		return this.fireBaseConnection<SupplierInvoiceDocs>('supplier-invoices-00');
	}
	private fireBaseConnection<T extends { id: string }>(collectionName: string): Observable<T[]> {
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
