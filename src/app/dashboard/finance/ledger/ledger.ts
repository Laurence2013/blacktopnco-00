import { Component } from '@angular/core';

@Component({
  selector: 'app-ledger',
  templateUrl: './ledger.html',
  styleUrl: './ledger.css',
})
export class LedgerComponent {
  protected readonly sheetUrl =
    'https://docs.google.com/spreadsheets/d/1o15uwdAEsj-yQj6OJkh-A7DJNfXb7NBjb5AgSWqW-Z4/edit';

  // TODO: Connect RxJS data service here to load live Google Sheets data for master-cashbook-00 and supplier-invoices-00.
}
