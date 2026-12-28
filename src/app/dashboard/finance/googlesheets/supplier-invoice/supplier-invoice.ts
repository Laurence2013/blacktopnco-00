import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

export interface SupplierInvoiceDoc {
  id: string;
  invoiceDate: string;
  invoiceNumber: string;
  supplier: string;
  supplierTier: string;
  netGoodsGbp: number;
  carriageFreightGbp: number;
  vatGbp: number;
  grossPaidGbp: number;
  paymentMethod: string;
  orderAndDeliveryStatus: string;
  goodsInVariance: string;
  invoicePdfLink: string | null;
}

@Component({
  selector: 'app-supplier-invoice',
  imports: [CurrencyPipe],
  templateUrl: './supplier-invoice.html',
  styleUrl: './supplier-invoice.css',
})
export class SupplierInvoiceComponent {
  protected readonly sheetUrl =
    'https://docs.google.com/spreadsheets/d/1o15uwdAEsj-yQj6OJkh-A7DJNfXb7NBjb5AgSWqW-Z4/edit';

  protected readonly supplierInvoices = signal<readonly SupplierInvoiceDoc[]>([]);
  protected readonly sortedSupplierInvoices = computed(() =>
    [...this.supplierInvoices()].sort(
      (a, b) => a.invoiceDate.localeCompare(b.invoiceDate) || a.id.localeCompare(b.id),
    ),
  );

  // TODO: Connect RxJS data service here to load supplier-invoices-00 documents.
}
