import { isPlatformBrowser } from '@angular/common';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { InputSectionDoc, SupplierQuoteDoc, UnitEconomicsSectionDoc } from '../../interfaces/pro-formas.interface';

import { FirebaseConnection } from '../firebase-connection';

@Service()
export class ProFormasService {
  private readonly firebaseConnection = inject(FirebaseConnection);

  public getInputs(): Observable<InputSectionDoc[]> {
		return this.firebaseConnection.fireBaseConnection<InputSectionDoc>('inputs-00');
  }
  public getSupplierQuotes(): Observable<SupplierQuoteDoc[]> {
		return this.firebaseConnection.fireBaseConnection<SupplierQuoteDoc>('supplier-quotes-00');
  }

  public getUnitEconomics(): Observable<UnitEconomicsSectionDoc[]> {
		return this.firebaseConnection.fireBaseConnection<UnitEconomicsSectionDoc>('unit-economics-00');
  }
}
