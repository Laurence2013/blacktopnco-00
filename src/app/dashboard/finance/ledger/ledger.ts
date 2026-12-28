import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { LedgerService } from '../../services/finance/ledger/ledger.service';

@Component({
  selector: 'app-ledger',
  templateUrl: './ledger.html',
  styleUrl: './ledger.css',
})
export class LedgerComponent {
  private readonly ledgerService = inject(LedgerService);

  protected readonly sheetUrl =
    'https://docs.google.com/spreadsheets/d/1o15uwdAEsj-yQj6OJkh-A7DJNfXb7NBjb5AgSWqW-Z4/edit';

  public constructor() {
    this.ledgerService
      .getMasterCashbookDocs()
      .pipe(takeUntilDestroyed())
      .subscribe((docs) => {
        console.log('[LedgerComponent] master-cashbook-00 docs:', docs);
      });
  }
}
