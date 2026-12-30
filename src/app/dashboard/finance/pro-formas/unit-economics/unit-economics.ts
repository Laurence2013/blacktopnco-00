import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  UnitEconomicsMetric,
  UnitEconomicsSectionDoc,
} from '../../../interfaces/pro-formas.interface';
import { ProFormasService } from '../../../services/pro-formas/pro-formas.service';
import {
  toUnitEconomicsSectionViews,
  UnitEconomicsSectionView,
} from './unit-economics.view-model';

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
    toUnitEconomicsSectionViews(this.unitEconomics()),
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
