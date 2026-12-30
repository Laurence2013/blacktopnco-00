import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  UnitEconomicsMetric,
  UnitEconomicsSectionDoc,
  WaterfallLineItem,
} from '../../../interfaces/pro-formas.interface';
import { ProFormasService } from '../../../services/pro-formas/pro-formas.service';

interface MetricsSectionView {
  id: string;
  sectionOrder: number;
  category: string;
  layout: 'metrics';
  rows: readonly UnitEconomicsMetric[];
}

interface WaterfallRowView extends WaterfallLineItem {
  key: string;
  highlight: boolean;
}

interface WaterfallSectionView {
  id: string;
  sectionOrder: number;
  category: string;
  layout: 'waterfall';
  rows: readonly WaterfallRowView[];
}

type UnitEconomicsSectionView = MetricsSectionView | WaterfallSectionView;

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

@Component({
  selector: 'app-unit-economics',
  templateUrl: './unit-economics.html',
  styleUrl: './unit-economics.css',
})
export class UnitEconomicsComponent {
  private readonly proFormasService = inject(ProFormasService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly unitEconomics = signal<readonly UnitEconomicsSectionDoc[]>([]);
  protected readonly sectionViews = computed<readonly UnitEconomicsSectionView[]>(() =>
    [...this.unitEconomics()]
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
      }),
  );

  public constructor() {
    this.getUnitEconomics();
  }

  public getUnitEconomics(): void {
    this.proFormasService
      .getUnitEconomics()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((docs) => {
        this.unitEconomics.set(docs);
      });
  }

  protected formatMetricValue(metric: UnitEconomicsMetric): string {
    if (typeof metric.value === 'string') return metric.value;
    if (metric.unit.includes('%')) return `${(metric.value * 100).toFixed(1)}%`;

    if (metric.unit.startsWith('£')) {
      return `£${metric.value.toLocaleString('en-GB', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    }

    return metric.value.toLocaleString('en-GB');
  }

  protected formatWaterfallValue(value: number, unit: '£' | '%'): string {
    if (unit === '%') return `${(value * 100).toFixed(1)}%`;

    return `£${value.toLocaleString('en-GB', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
}
