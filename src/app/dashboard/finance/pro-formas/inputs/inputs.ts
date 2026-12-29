import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { InputSectionDoc, InputVariable } from '../../../interfaces/pro-formas.interface';
import { ProFormasService } from '../../../services/pro-formas/pro-formas.service';

interface InputSectionView {
  id: string;
  sectionOrder: number;
  category: string;
  rows: readonly InputVariable[];
}

@Component({
  selector: 'app-inputs',
  templateUrl: './inputs.html',
  styleUrl: './inputs.css',
})
export class InputsComponent {
  private readonly proFormasService = inject(ProFormasService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly inputSections = signal<readonly InputSectionDoc[]>([]);
  protected readonly sortedInputSections = computed(() =>
    [...this.inputSections()].sort(
      (a, b) => a.sectionOrder - b.sectionOrder || a.id.localeCompare(b.id),
    ),
  );
  protected readonly sectionViews = computed<readonly InputSectionView[]>(() =>
    this.sortedInputSections().map((section) => ({
      id: section.id,
      sectionOrder: section.sectionOrder,
      category: section.category,
      rows: Object.values(section.variables),
    })),
  );

  public constructor() {
    this.getInputs();
  }

  public getInputs(): void {
    this.proFormasService
      .getInputs()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((docs) => {
        this.inputSections.set(docs);
      });
  }

  protected formatBaselineValue(variable: InputVariable): string {
    const value = variable.baselineValue;

    if (typeof value === 'boolean') {
      return value ? 'YES' : 'NO';
    }

    if (typeof value === 'string') {
      return value;
    }

    if (variable.unit.includes('%')) {
      return `${(value * 100).toFixed(1)}%`;
    }

    if (variable.unit.startsWith('£')) {
      return `£${value.toLocaleString('en-GB', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    }

    return String(value);
  }
}
