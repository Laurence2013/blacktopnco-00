import { CurrencyPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SupplierInvoiceDocs } from '../../../interfaces/bookkeeping.interface';
import { BookkeepingService } from '../../../services/bookkeeping/bookkeeping.service';

@Component({
  selector: 'app-supplier-invoice',
  imports: [CurrencyPipe],
  templateUrl: './supplier-invoice.html',
  styleUrl: './supplier-invoice.css',
})
export class SupplierInvoiceComponent {
  private readonly bookkeepingService = inject(BookkeepingService);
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
    this.bookkeepingService
      .getSupplierInvoiceDocs()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((docs) => {
        this.supplierInvoices.set(docs);
      });
  }
}
