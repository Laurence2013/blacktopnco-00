import { CurrencyPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { SupplierInvoiceDocs } from '../../../interfaces/bookkeeping.interface';
import { BookkeepingService } from '../../../services/bookkeeping/bookkeeping.service';
import { FinanceLinksService } from '../../../services/settings/finance-links.service';

@Component({
  selector: 'app-supplier-invoice',
  imports: [CurrencyPipe],
  templateUrl: './supplier-invoice.html',
  styleUrl: './supplier-invoice.css',
})
export class SupplierInvoiceComponent {
  private readonly bookkeepingService = inject(BookkeepingService);
  private readonly financeLinksService = inject(FinanceLinksService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly sheetUrl = toSignal(
    this.financeLinksService.getFinanceLinks().pipe(map((links) => links?.ledgerSheetUrl ?? null)),
    { initialValue: null },
  );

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
