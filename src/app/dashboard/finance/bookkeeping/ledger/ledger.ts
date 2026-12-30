import { CurrencyPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

import { BookkeepingService } from '../../../services/bookkeeping/bookkeeping.service';
import { FinanceLinksService } from '../../../services/settings/finance-links.service';
import { MasterCashbookDoc } from '../../../interfaces/bookkeeping.interface';

@Component({
  selector: 'app-ledger',
  imports: [CurrencyPipe],
  templateUrl: './ledger.html',
  styleUrl: './ledger.css',
})
export class LedgerComponent {
  private readonly bookkeepingService = inject(BookkeepingService);
  private readonly financeLinksService = inject(FinanceLinksService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly sheetUrl = toSignal(
    this.financeLinksService.getFinanceLinks().pipe(map((links) => links?.ledgerSheetUrl ?? null)),
    { initialValue: null },
  );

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
    this.bookkeepingService
      .getMasterCashbookDocs()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((docs) => {
        this.ledgerDetails.set(docs);
      });
  }
}
