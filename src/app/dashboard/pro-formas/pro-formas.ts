import { Component } from '@angular/core';

@Component({
  selector: 'app-pro-formas',
  templateUrl: './pro-formas.html',
  styleUrl: './pro-formas.css',
})
export class ProFormasComponent {
  protected readonly sheetUrl =
    'https://docs.google.com/spreadsheets/d/1HqWIrwa-EwRtBch1pUgKWaMsZUiRvVOy9WqSrdtnbhM/edit?gid=0#gid=0';

  // TODO: Connect RxJS data service here to load live Google Sheets data for Inputs and Unit Economics.
}
