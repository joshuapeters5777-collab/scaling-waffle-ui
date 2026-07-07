import { createRoute, Outlet } from '@tanstack/react-router';
import { Route as RootRoute } from './__root';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/admin',
  component: AdminLayout,
});

function AdminLayout() {
  return <Outlet />;
}
