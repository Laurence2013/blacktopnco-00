import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { MOCK_KPI_CARDS } from '../../../data/overview-kpi.mock';
import { OverviewService } from './overview.service';

describe('OverviewService', () => {
  let service: OverviewService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OverviewService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('returns cloned 7d KPI cards as an Observable', async () => {
    const cards = await firstValueFrom(service.getKpiCards('7d'));

    expect(cards).toHaveLength(MOCK_KPI_CARDS['7d'].length);
    expect(cards).toEqual(MOCK_KPI_CARDS['7d']);
    expect(cards[0]).not.toBe(MOCK_KPI_CARDS['7d'][0]);
  });

  it('returns cloned 30d KPI cards as an Observable', async () => {
    const cards = await firstValueFrom(service.getKpiCards('30d'));

    expect(cards).toHaveLength(MOCK_KPI_CARDS['30d'].length);
    expect(cards).toEqual(MOCK_KPI_CARDS['30d']);
    expect(cards[0]).not.toBe(MOCK_KPI_CARDS['30d'][0]);
  });
});
