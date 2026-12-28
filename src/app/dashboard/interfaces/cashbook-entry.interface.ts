export type CashbookEntryType = 'revenue' | 'expense' | 'financing';
export type CashflowDirection = 'in' | 'out';

export interface MasterCashbookEntry {
  id: string;
  date: string; // YYYY-MM-DD
  counterparty: string;
  description: string;
  category: string;
  entryType: CashbookEntryType;
  cashflowDirection: CashflowDirection;
  paymentSource: string;
  netGbp: number;
  vatGbp: number;
  grossGbp: number;
  runningDemoBankBalanceGbp: number;
  runningDlaBalanceGbp: number;
  receiptLink: string | null;
}
