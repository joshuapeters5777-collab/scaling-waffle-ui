import { createRootRoute, createRoute, createRouter, Outlet } from '@tanstack/react-router';

// 1. Import your page components using the correct relative paths
// Using '../' goes up one level from 'routes' to 'src'
import { Home } from '../pages/Home/home';
import { Products } from '../pages/Products/products'; 
import { Cart } from '../pages/Cart/cart';

// 2. Create the Root Route
const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
    </>
  ),
});

// 3. Create the Child Routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products',
  component: Products,
});

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/cart',
  component: Cart,
});

// 4. Build the Route Tree
const routeTree = rootRoute.addChildren([
  indexRoute, 
  productsRoute, 
  cartRoute
]);

// 5. Create and Export the Router
export const router = createRouter({ routeTree });

// 6. Register the router for strict TypeScript type-safety across your project
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}