import type { FinanceLinksDoc } from '../src/app/dashboard/interfaces/finance-links.interface';
import { runSeed } from './firebase-emulator.ts';

const financeLinks: (FinanceLinksDoc & { id: string })[] = [
  {
    id: 'finance-links',
    ledgerSheetUrl:
      process.env['FINANCE_LEDGER_SHEET_URL'] || 'https://example.com/sheets/demo-ledger',
    proFormasSheetUrl:
      process.env['FINANCE_PROFORMAS_SHEET_URL'] || 'https://example.com/sheets/demo-proformas',
  },
];

runSeed({
  'settings-00': financeLinks,
});
