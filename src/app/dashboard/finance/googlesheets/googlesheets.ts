import { Component, signal } from '@angular/core';
import { LedgerComponent } from './ledger/ledger';
import { SupplierInvoiceComponent } from './supplier-invoice/supplier-invoice';

type GoogleSheetsTab = 'ledger' | 'supplier-invoice';

@Component({
  selector: 'app-googlesheets',
  imports: [LedgerComponent, SupplierInvoiceComponent],
  templateUrl: './googlesheets.html',
  styleUrl: './googlesheets.css',
})
export class GoogleSheetsComponent {
  protected readonly activeTab = signal<GoogleSheetsTab>('ledger');

  protected selectTab(tab: GoogleSheetsTab): void {
    this.activeTab.set(tab);
  }
}
