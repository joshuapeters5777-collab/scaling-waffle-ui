import { createRouter } from '@tanstack/react-router';

/* 1. Import structural route instances containing underlying view nodes */
import { Route as RootRoute } from './routes/__root';
import { Route as IndexRoute } from './routes/index';
import { Route as ProductsRoute } from './routes/products';
import { Route as CartRoute } from './routes/cart';
import { Route as CheckoutRoute } from './routes/checkout';
import { Route as OffersRoute } from './routes/offers';
import { Route as AdminRoute } from './routes/admin';
import { Route as AdminDashboardRoute } from './routes/admin/dashboard';

/* 2. Assemble and Bind the Structural Matrix Branch Links under the Master Layout Frame */
// We dynamically chain structural child nodes safely onto our parent layout canvas
const routeTree = RootRoute.addChildren([
  IndexRoute as any,
  ProductsRoute as any,
  CartRoute as any,
  CheckoutRoute as any,
  OffersRoute as any,
  AdminRoute.addChildren([AdminDashboardRoute as any]) as any,
]);

/* 3. Construct the Core Router Assembly Instance Engine */
export const router = createRouter({ 
  routeTree,
  defaultPreload: 'intent', // Optimization: Preload bundles when a user hovers over a luxury link
});

/* 4. Register the global instance profile for full, cross-application Type-Safety */
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}