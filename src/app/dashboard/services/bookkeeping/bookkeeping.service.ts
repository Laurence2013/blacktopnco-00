import { isPlatformBrowser } from '@angular/common';
import { inject, Service } from '@angular/core';

import { Observable } from 'rxjs';

import { FirebaseConnection } from '../firebase-connection';

import { MasterCashbookDoc, SupplierInvoiceDocs } from '../../interfaces/bookkeeping.interface';


@Service()
export class BookkeepingService {
  private readonly firebaseConnection = inject(FirebaseConnection);

	public getMasterCashbookDocs(): Observable<MasterCashbookDoc[]> {
		return this.firebaseConnection.fireBaseConnection<MasterCashbookDoc>('master-cashbook-00');
	}
	public getSupplierInvoiceDocs(): Observable<SupplierInvoiceDocs[]> {
		return this.firebaseConnection.fireBaseConnection<SupplierInvoiceDocs>('supplier-invoices-00');
	}
}
