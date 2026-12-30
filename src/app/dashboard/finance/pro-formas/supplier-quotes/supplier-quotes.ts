import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SupplierQuoteDoc } from '../../../interfaces/pro-formas.interface';
import { ProFormasService } from '../../../services/pro-formas/pro-formas.service';

@Component({
  selector: 'app-supplier-quotes',
  templateUrl: './supplier-quotes.html',
  styleUrl: './supplier-quotes.css',
})
export class SupplierQuotesComponent {
  private readonly proFormasService = inject(ProFormasService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly supplierQuotes = signal<readonly SupplierQuoteDoc[]>([]);

  public constructor() {
    this.getSupplierQuotes();
  }

  public getSupplierQuotes(): void {
    this.proFormasService
      .getSupplierQuotes()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((docs) => {
        this.supplierQuotes.set(docs);
      });
  }

  protected formatGbp(value: number): string {
    return `£${value.toLocaleString('en-GB', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  protected formatUnits(value: number): string {
    return value.toLocaleString('en-GB');
  }
}
