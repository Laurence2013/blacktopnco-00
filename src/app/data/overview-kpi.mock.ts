import { OverviewTimeframe, KpiCardData } from '../dashboard/interfaces/overview/overview-kpi.interface';

export const MOCK_KPI_CARDS: Readonly<Record<OverviewTimeframe, readonly KpiCardData[]>> = {
  '7d': [
    {
      id: 'revenue',
      label: 'Revenue / Cashflow',
      value: '£5,230',
      trend: '+8.2% vs prev',
      routeLink: '/dashboard/finance/ledger',
    },
    {
      id: 'active-orders',
      label: 'Active Orders',
      value: '14',
      trend: '6 to pack',
      routeLink: '/dashboard/operations/orders',
    },
    {
      id: 'active-subscribers',
      label: 'Active Subscribers',
      value: '128',
      trend: 'B2C · B2B · Pro',
      routeLink: '/dashboard/subscriptions',
    },
    {
      id: 'low-stock',
      label: 'Low-Stock SKUs',
      value: '5',
      trend: '2 out of stock',
      routeLink: '/dashboard/operations/products',
    },
    {
      id: 'pending-moderation',
      label: 'Pending Moderation',
      value: '9',
      trend: '3 flagged',
      routeLink: '/dashboard/community/moderate-queue',
    },
  ],
  '30d': [
    {
      id: 'revenue',
      label: 'Revenue / Cashflow',
      value: '£18,450',
      trend: '+12.4% vs prev',
      routeLink: '/dashboard/finance/ledger',
    },
    {
      id: 'active-orders',
      label: 'Active Orders',
      value: '62',
      trend: '9 to pack',
      routeLink: '/dashboard/operations/orders',
    },
    {
      id: 'active-subscribers',
      label: 'Active Subscribers',
      value: '134',
      trend: 'B2C · B2B · Pro',
      routeLink: '/dashboard/subscriptions',
    },
    {
      id: 'low-stock',
      label: 'Low-Stock SKUs',
      value: '7',
      trend: '2 out of stock',
      routeLink: '/dashboard/operations/products',
    },
    {
      id: 'pending-moderation',
      label: 'Pending Moderation',
      value: '21',
      trend: '5 flagged',
      routeLink: '/dashboard/community/moderate-queue',
    },
  ],
};
