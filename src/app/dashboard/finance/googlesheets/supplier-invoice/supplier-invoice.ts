import { CurrencyPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SupplierInvoiceDocs } from '../../../services/finance/interfaces/master-cashbook-doc.interface';
import { LedgerService } from '../../../services/finance/ledger/ledger.service';

@Component({
  selector: 'app-supplier-invoice',
  imports: [CurrencyPipe],
  templateUrl: './supplier-invoice.html',
  styleUrl: './supplier-invoice.css',
})
export class SupplierInvoiceComponent {
  private readonly ledgerService = inject(LedgerService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly sheetUrl =
    'https://docs.google.com/spreadsheets/d/1o15uwdAEsj-yQj6OJkh-A7DJNfXb7NBjb5AgSWqW-Z4/edit';

  protected readonly supplierInvoices = signal<readonly SupplierInvoiceDocs[]>([]);
  protected readonly sortedSupplierInvoices = computed(() =>
    [...this.supplierInvoices()].sort(
      (a, b) => a.invoiceDate.localeCompare(b.invoiceDate) || a.id.localeCompare(b.id),
    ),
  );

  public constructor() {
    this.getSupplierInvoices();
  }

  public getSupplierInvoices(): void {
    this.ledgerService
      .getSupplierInvoiceDocs()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((docs) => {
        this.supplierInvoices.set(docs);
      });
  }
}
