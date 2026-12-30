import {
  UnitEconomicsMetric,
  UnitEconomicsSectionDoc,
  WaterfallLineItem,
} from '../../../interfaces/pro-formas.interface';

export interface MetricsSectionView {
  id: string;
  sectionOrder: number;
  category: string;
  layout: 'metrics';
  rows: readonly UnitEconomicsMetric[];
}

export interface WaterfallRowView extends WaterfallLineItem {
  key: string;
  highlight: boolean;
}

export interface WaterfallSectionView {
  id: string;
  sectionOrder: number;
  category: string;
  layout: 'waterfall';
  rows: readonly WaterfallRowView[];
}

export type UnitEconomicsSectionView = MetricsSectionView | WaterfallSectionView;

const METRIC_KEY_ORDER: readonly string[] = [
  'activeWinningSupplier',
  'cycle1UnitsOrdered',
  'cycle1StockInvoiceIncVat',
  'amortizedCarriagePalletFeePerUnit',
  'trueLandedUnitCostPreVat',
  'trueLandedUnitCostPostVat',
  'openingLiquidCashBuffer',
  'monthlyFixedOpExStage1',
  'breakEvenTinsStandardWaterfall',
  'breakEvenTinsAllIn',
  'amazonPpcImpactNote',
];

const WATERFALL_KEY_ORDER: readonly string[] = [
  'grossRetailPrice',
  'netSalesExOutputVat',
  'productCogs',
  'marketplaceStripeFees',
  'outboundPostage',
  'grossUnitContribution',
  'attritionShrinkageBuffer',
  'packagingConsumablesAmortizedCarriage',
  'allInNetUnitProfit',
  'allInNetMarginPct',
];

const HIGHLIGHTED_WATERFALL_KEYS = new Set<string>([
  'grossUnitContribution',
  'allInNetUnitProfit',
  'allInNetMarginPct',
]);

function sortEntriesByKnownOrder<T>(
  record: Record<string, T>,
  knownOrder: readonly string[],
): [string, T][] {
  return Object.entries(record).sort(([keyA], [keyB]) => {
    const indexA = knownOrder.indexOf(keyA);
    const indexB = knownOrder.indexOf(keyB);
    const rankA = indexA === -1 ? Number.MAX_SAFE_INTEGER : indexA;
    const rankB = indexB === -1 ? Number.MAX_SAFE_INTEGER : indexB;
    return rankA - rankB || keyA.localeCompare(keyB);
  });
}

export function toUnitEconomicsSectionViews(
  sections: readonly UnitEconomicsSectionDoc[],
): readonly UnitEconomicsSectionView[] {
  return [...sections]
    .sort((a, b) => a.sectionOrder - b.sectionOrder || a.id.localeCompare(b.id))
    .map((section): UnitEconomicsSectionView => {
      if (section.layout === 'metrics') {
        return {
          id: section.id,
          sectionOrder: section.sectionOrder,
          category: section.category,
          layout: 'metrics',
          rows: sortEntriesByKnownOrder(section.metrics, METRIC_KEY_ORDER).map(
            ([, metric]) => metric,
          ),
        };
      }

      return {
        id: section.id,
        sectionOrder: section.sectionOrder,
        category: section.category,
        layout: 'waterfall',
        rows: sortEntriesByKnownOrder(section.rows, WATERFALL_KEY_ORDER).map(([key, row]) => ({
          ...row,
          key,
          highlight: HIGHLIGHTED_WATERFALL_KEYS.has(key),
        })),
      };
    });
}
