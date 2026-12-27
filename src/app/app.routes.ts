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
        path: 'operations',
        loadComponent: () =>
          import('./dashboard/operations/operations').then((m) => m.OperationsComponent),
        children: [
          {
            path: '',
            redirectTo: 'suppliers',
            pathMatch: 'full',
          },
          {
            path: 'suppliers',
            loadComponent: () =>
              import('./dashboard/operations/suppliers/suppliers').then(
                (m) => m.SuppliersComponent,
              ),
          },
          {
            path: 'orders',
            loadComponent: () =>
              import('./dashboard/operations/orders/orders').then((m) => m.OrdersComponent),
          },
          {
            path: 'customers',
            loadComponent: () =>
              import('./dashboard/operations/customers/customers').then(
                (m) => m.CustomersComponent,
              ),
          },
          {
            path: 'products',
            loadComponent: () =>
              import('./dashboard/operations/products/products').then(
                (m) => m.OperationsProductsComponent,
              ),
          },
          {
            path: 'categories-attributes',
            loadComponent: () =>
              import('./dashboard/operations/categories-attributes/categories-attributes').then(
                (m) => m.CategoriesAttributesComponent,
              ),
          },
        ],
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
