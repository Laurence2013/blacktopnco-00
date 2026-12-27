import { Service } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { MOCK_KPI_CARDS } from '../../../data/overview-kpi.mock';
import { KpiCardData, OverviewTimeframe } from '../../interfaces/overview-kpi.interface';

@Service()
export class OverviewService {
  private readonly kpiCardsSubject = new BehaviorSubject<Record<OverviewTimeframe, KpiCardData[]>>({
    '7d': MOCK_KPI_CARDS['7d'].map((card) => ({ ...card })),
    '30d': MOCK_KPI_CARDS['30d'].map((card) => ({ ...card })),
  });
	public getKpiCards(timeframe: OverviewTimeframe): Observable<KpiCardData[]> {
    return this.kpiCardsSubject.asObservable().pipe(map((cardsByRange) => cardsByRange[timeframe]));
  }
}
