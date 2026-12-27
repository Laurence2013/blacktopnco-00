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
        redirectTo: 'finance',
        pathMatch: 'full',
      },
      {
        path: 'finance',
        loadComponent: () => import('./dashboard/finance/finance').then((m) => m.FinanceComponent),
        children: [
          {
            path: '',
            redirectTo: 'ledger',
            pathMatch: 'full',
          },
          {
            path: 'ledger',
            loadComponent: () =>
              import('./dashboard/finance/ledger/ledger').then((m) => m.LedgerComponent),
          },
          {
            path: 'pro-formas',
            loadComponent: () =>
              import('./dashboard/finance/pro-formas/pro-formas').then((m) => m.ProFormasComponent),
          },
        ],
      },
      {
        path: 'suppliers',
        loadComponent: () =>
          import('./dashboard/suppliers/suppliers').then((m) => m.SuppliersComponent),
      },
      {
        path: 'products',
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./dashboard/products/products').then((m) => m.ProductsComponent),
          },
          {
            path: 'california-scents',
            loadComponent: () =>
              import('./dashboard/products/product/california-scents/california-scents').then(
                (m) => m.CaliforniaScentsComponent,
              ),
          },
        ],
      },
    ],
  },
];
