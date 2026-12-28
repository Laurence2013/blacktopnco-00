import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { OverviewTimeframe } from '../interfaces/overview/overview-kpi.interface';
import { OverviewService } from '../services/overview/overview.service';

@Component({
  selector: 'app-overview',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './overview.html',
  styleUrl: './overview.css',
})
export class OverviewComponent {
  private readonly overviewService = inject(OverviewService);

  protected readonly timeframe = signal<OverviewTimeframe>('7d');
  protected readonly showAnnotations = signal(true);

  protected readonly kpiCards$ = toObservable(this.timeframe).pipe(
    switchMap((range) => this.overviewService.getKpiCards(range)),
  );

  protected setTimeframe(range: OverviewTimeframe): void {
    this.timeframe.set(range);
  }

  protected toggleAnnotations(): void {
    this.showAnnotations.update((current) => !current);
  }
}
