import { MasterCashbookEntry } from '../../../interfaces/overview/cashbook-entry.interface';
import { OverviewTimeframe } from '../../../interfaces/overview/overview-kpi.interface';
import { RevenueCashflowSummary } from '../../../interfaces/overview/revenue-cashflow.interface';
import { MS_PER_DAY, parseIsoDateUtcMs, toUtcDayStartMs } from './date-calculation';

/**
 * Calculates rolling 7d or 30d revenue & cashflow metrics from raw ledger entries,
 * comparing [0..windowDays-1] days ago against [windowDays..windowDays*2-1] days ago.
 */
export function calculateRevenueCashflow(
  entries: readonly MasterCashbookEntry[],
  timeframe: OverviewTimeframe,
  referenceDate: Date = new Date(),
): RevenueCashflowSummary {
  const windowDays = timeframe === '7d' ? 7 : 30;
  const refUtcMs = toUtcDayStartMs(referenceDate);

  let currentRevenueGbp = 0;
  let previousRevenueGbp = 0;
  let currentExpensesGbp = 0;
  let previousExpensesGbp = 0;

  for (const entry of entries) {
    const entryUtcMs = parseIsoDateUtcMs(entry.date);
    if (entryUtcMs === null) {
      continue;
    }

    const diffDays = Math.floor((refUtcMs - entryUtcMs) / MS_PER_DAY);
    const inCurrentWindow = diffDays >= 0 && diffDays < windowDays;
    const inPreviousWindow = diffDays >= windowDays && diffDays < windowDays * 2;

    if (!inCurrentWindow && !inPreviousWindow) {
      continue;
    }

    if (entry.entryType === 'revenue') {
      if (inCurrentWindow) {
        currentRevenueGbp += entry.grossGbp;
      } else {
        previousRevenueGbp += entry.grossGbp;
      }
    } else if (entry.entryType === 'expense') {
      if (inCurrentWindow) {
        currentExpensesGbp += entry.grossGbp;
      } else {
        previousExpensesGbp += entry.grossGbp;
      }
    }
  }

  const currentNetCashflowGbp = currentRevenueGbp - currentExpensesGbp;
  const previousNetCashflowGbp = previousRevenueGbp - previousExpensesGbp;

  let revenueTrendPercent: number | null = null;
  let formattedTrend: string;

  if (previousRevenueGbp === 0) {
    formattedTrend = currentRevenueGbp > 0 ? 'New vs prev' : '0.0% vs prev';
  } else {
    revenueTrendPercent = ((currentRevenueGbp - previousRevenueGbp) / previousRevenueGbp) * 100;
    const sign = revenueTrendPercent >= 0 ? '+' : '';
    formattedTrend = `${sign}${revenueTrendPercent.toFixed(1)}% vs prev`;
  }

  const formattedValue = `£${Math.round(currentRevenueGbp).toLocaleString('en-GB')}`;

  return {
    currentRevenueGbp,
    previousRevenueGbp,
    currentExpensesGbp,
    previousExpensesGbp,
    currentNetCashflowGbp,
    previousNetCashflowGbp,
    revenueTrendPercent,
    formattedValue,
    formattedTrend,
  };
}
