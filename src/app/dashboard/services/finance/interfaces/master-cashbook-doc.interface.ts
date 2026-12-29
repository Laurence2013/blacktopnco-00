export interface MasterCashbookDoc {
  id: string;
  date: string;
  counterparty: string;
  description: string;
  category: string;
  entryType: 'revenue' | 'expense' | 'financing';
  cashflowDirection: 'in' | 'out';
  paymentSource: string;
  netGbp: number;
  vatGbp: number;
  grossGbp: number;
  runningDemoBankBalanceGbp: number;
  runningDlaBalanceGbp: number;
  receiptLink: string | null;
}
