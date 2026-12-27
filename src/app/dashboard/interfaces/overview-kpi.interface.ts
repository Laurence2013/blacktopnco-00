export type OverviewTimeframe = '7d' | '30d';

export interface KpiCardData {
  id: string;
  label: string;
  value: string;
  trend: string;
  routeLink: string;
}
