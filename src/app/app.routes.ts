import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./landing/landing').then((m) => m.LandingComponent),
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard').then((m) => m.DashboardComponent),
    children: [
      {
        path: '',
        redirectTo: 'ledger',
        pathMatch: 'full',
      },
      {
        path: 'ledger',
        loadComponent: () => import('./dashboard/ledger/ledger').then((m) => m.LedgerComponent),
      },
      {
        path: 'pro-formas',
        loadComponent: () =>
          import('./dashboard/pro-formas/pro-formas').then((m) => m.ProFormasComponent),
      },
    ],
  },
];
