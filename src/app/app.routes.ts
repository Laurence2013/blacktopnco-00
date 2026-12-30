import { Routes } from '@angular/router';
import { adminAuthGuard } from './dashboard/guards/admin-auth.guard';
import { adminGuestGuard } from './dashboard/guards/admin-guest.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./storefront/storefront').then((m) => m.StorefrontComponent),
    children: [
      {
        path: '',
        redirectTo: 'compare',
        pathMatch: 'full',
      },
      {
        path: 'shop',
        data: { robots: 'noindex, nofollow' },
        loadComponent: () => import('./storefront/shop/shop').then((m) => m.ShopComponent),
      },
      {
        path: 'compare',
        loadComponent: () =>
          import('./storefront/compare/compare').then((m) => m.CompareComponent),
      },
      {
        path: 'guides',
        data: { robots: 'noindex, nofollow' },
        loadComponent: () =>
          import('./storefront/guides/guides').then((m) => m.GuidesComponent),
      },
      {
        path: 'subscriptions',
        data: { robots: 'noindex, nofollow' },
        loadComponent: () =>
          import('./storefront/subscriptions/subscriptions').then(
            (m) => m.StorefrontSubscriptionsComponent,
          ),
      },
      {
        path: 'cart',
        data: { robots: 'noindex, nofollow' },
        loadComponent: () => import('./storefront/cart/cart').then((m) => m.CartComponent),
      },
      {
        path: 'account',
        data: { robots: 'noindex, nofollow' },
        loadComponent: () =>
          import('./storefront/account/account').then((m) => m.AccountComponent),
      },
    ],
  },
  {
    path: 'dashboard/login',
    canActivate: [adminGuestGuard],
    data: { robots: 'noindex, nofollow' },
    loadComponent: () =>
      import('./dashboard/login/login').then((m) => m.AdminLoginComponent),
  },
  {
    path: 'dashboard',
    canActivate: [adminAuthGuard],
    data: { robots: 'noindex, nofollow' },
    loadComponent: () => import('./dashboard/dashboard').then((m) => m.DashboardComponent),
    children: [
      {
        path: '',
        redirectTo: 'overview',
        pathMatch: 'full',
      },
      {
        path: 'overview',
        loadComponent: () =>
          import('./dashboard/overview/overview').then((m) => m.OverviewComponent),
      },
      {
        path: 'finance',
        loadComponent: () => import('./dashboard/finance/finance').then((m) => m.FinanceComponent),
        children: [
          {
            path: '',
            redirectTo: 'bookkeeping',
            pathMatch: 'full',
          },
          {
            path: 'bookkeeping',
            loadComponent: () =>
              import('./dashboard/finance/bookkeeping/bookkeeping').then(
                (m) => m.BookkeepingComponent,
              ),
          },
          {
            path: 'ledger',
            redirectTo: 'bookkeeping',
            pathMatch: 'full',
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
            children: [
              {
                path: '',
                loadComponent: () =>
                  import('./dashboard/operations/products/products').then(
                    (m) => m.ProductsComponent,
                  ),
              },
              {
                path: 'california-scents',
                loadComponent: () =>
                  import(
                    './dashboard/operations/products/product/california-scents/california-scents'
                  ).then((m) => m.CaliforniaScentsComponent),
              },
            ],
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
        path: 'community',
        loadComponent: () =>
          import('./dashboard/community/community').then((m) => m.CommunityComponent),
        children: [
          {
            path: '',
            redirectTo: 'review-ratings',
            pathMatch: 'full',
          },
          {
            path: 'review-ratings',
            loadComponent: () =>
              import('./dashboard/community/review-ratings/review-ratings').then(
                (m) => m.ReviewRatingsComponent,
              ),
          },
          {
            path: 'comments',
            loadComponent: () =>
              import('./dashboard/community/comments/comments').then((m) => m.CommentsComponent),
          },
          {
            path: 'moderate-queue',
            loadComponent: () =>
              import('./dashboard/community/moderate-queue/moderate-queue').then(
                (m) => m.ModerateQueueComponent,
              ),
          },
          {
            path: 'users',
            loadComponent: () =>
              import('./dashboard/community/users/users').then((m) => m.UsersComponent),
          },
        ],
      },
      {
        path: 'data-n-growth',
        loadComponent: () =>
          import('./dashboard/data-n-growth/data-n-growth').then((m) => m.DataNGrowthComponent),
        children: [
          {
            path: '',
            redirectTo: 'comparison-matrices',
            pathMatch: 'full',
          },
          {
            path: 'comparison-matrices',
            loadComponent: () =>
              import('./dashboard/data-n-growth/comparison-matrices/comparison-matrices').then(
                (m) => m.ComparisonMatricesComponent,
              ),
          },
          {
            path: 'promotions',
            loadComponent: () =>
              import('./dashboard/data-n-growth/promotions/promotions').then(
                (m) => m.PromotionsComponent,
              ),
          },
          {
            path: 'content-guides',
            loadComponent: () =>
              import('./dashboard/data-n-growth/content-guides/content-guides').then(
                (m) => m.ContentGuidesComponent,
              ),
          },
        ],
      },
      {
        path: 'subscriptions',
        loadComponent: () =>
          import('./dashboard/subscriptions/subscriptions').then((m) => m.SubscriptionsComponent),
        children: [
          {
            path: '',
            redirectTo: 'b2c',
            pathMatch: 'full',
          },
          {
            path: 'b2c',
            loadComponent: () =>
              import('./dashboard/subscriptions/b2c/b2c').then((m) => m.B2cComponent),
          },
          {
            path: 'b2b',
            loadComponent: () =>
              import('./dashboard/subscriptions/b2b/b2b').then((m) => m.B2bComponent),
          },
          {
            path: 'pro-membership',
            loadComponent: () =>
              import('./dashboard/subscriptions/pro-membership/pro-membership').then(
                (m) => m.ProMembershipComponent,
              ),
          },
        ],
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./dashboard/settings/settings').then((m) => m.SettingsComponent),
      },
    ],
  },
];
