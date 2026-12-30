import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { FinanceLinksService } from '../../services/settings/finance-links.service';
import { InputsComponent } from './inputs/inputs';
import { SupplierQuotesComponent } from './supplier-quotes/supplier-quotes';
import { UnitEconomicsComponent } from './unit-economics/unit-economics';

type ProFormasTab = 'inputs' | 'supplier-quotes' | 'unit-economics';

@Component({
  selector: 'app-pro-formas',
  imports: [InputsComponent, SupplierQuotesComponent, UnitEconomicsComponent],
  templateUrl: './pro-formas.html',
  styleUrl: './pro-formas.css',
})
export class ProFormasComponent {
  private readonly financeLinksService = inject(FinanceLinksService);

  protected readonly sheetUrl = toSignal(
    this.financeLinksService
      .getFinanceLinks()
      .pipe(map((links) => links?.proFormasSheetUrl ?? null)),
    { initialValue: null },
  );

  protected readonly activeTab = signal<ProFormasTab>('inputs');

  protected selectTab(tab: ProFormasTab): void {
    this.activeTab.set(tab);
  }
}
