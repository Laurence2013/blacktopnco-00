import { CurrencyPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { LedgerService } from '../../../services/finance/ledger/ledger.service';
import { MasterCashbookDoc } from '../../../services/finance/interfaces/master-cashbook-doc.interface';

@Component({
  selector: 'app-ledger',
  imports: [CurrencyPipe],
  templateUrl: './ledger.html',
  styleUrl: './ledger.css',
})
export class LedgerComponent {
  private readonly ledgerService = inject(LedgerService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly sheetUrl =
    'https://docs.google.com/spreadsheets/d/1o15uwdAEsj-yQj6OJkh-A7DJNfXb7NBjb5AgSWqW-Z4/edit';

  protected readonly ledgerDetails = signal<readonly MasterCashbookDoc[]>([]);
  protected readonly sortedLedgerDetails = computed(() =>
    [...this.ledgerDetails()].sort(
      (a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id),
    ),
  );

  public constructor() {
    this.getLedgerDetails();
  }

  public getLedgerDetails(): void {
    this.ledgerService
      .getMasterCashbookDocs()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((docs) => {
        this.ledgerDetails.set(docs);
      });
  }
}
