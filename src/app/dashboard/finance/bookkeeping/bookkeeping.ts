import { Component, signal } from '@angular/core';
import { LedgerComponent } from './ledger/ledger';
import { SupplierInvoiceComponent } from './supplier-invoice/supplier-invoice';

type BookkeepingTab = 'ledger' | 'supplier-invoice';

@Component({
  selector: 'app-bookkeeping',
  imports: [LedgerComponent, SupplierInvoiceComponent],
  templateUrl: './bookkeeping.html',
  styleUrl: './bookkeeping.css',
})
export class BookkeepingComponent {
  protected readonly activeTab = signal<BookkeepingTab>('ledger');

  protected selectTab(tab: BookkeepingTab): void {
    this.activeTab.set(tab);
  }
}
