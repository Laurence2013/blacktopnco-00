export interface RevenueCashflowSummary {
  currentRevenueGbp: number;
  previousRevenueGbp: number;
  currentExpensesGbp: number;
  previousExpensesGbp: number;
  currentNetCashflowGbp: number;
  previousNetCashflowGbp: number;
  revenueTrendPercent: number | null;
  formattedValue: string;
  formattedTrend: string;
}
