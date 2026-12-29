import { Component, signal } from '@angular/core';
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
  protected readonly sheetUrl =
    'https://docs.google.com/spreadsheets/d/1HqWIrwa-EwRtBch1pUgKWaMsZUiRvVOy9WqSrdtnbhM/edit?gid=0#gid=0';

  protected readonly activeTab = signal<ProFormasTab>('inputs');

  protected selectTab(tab: ProFormasTab): void {
    this.activeTab.set(tab);
  }
}
