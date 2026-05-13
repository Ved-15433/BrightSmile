import { 
  createRouter, 
  createRoute, 
  createRootRoute, 
} from '@tanstack/react-router';
import { RootLayout } from './components/layout/RootLayout.tsx';
import { PublicLayout } from './components/layout/PublicLayout.tsx';
import { AdminLayout } from './components/layout/AdminLayout.tsx';
import { LandingPage } from './routes/LandingPage.tsx';
import { BookAppointmentPage } from './routes/book-appointment.tsx';
import { DashboardPage } from './routes/Dashboard.tsx';

// Root Route
const rootRoute = createRootRoute({
  component: RootLayout,
});

// Layout Routes (Virtual)
const publicBaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'public',
  component: PublicLayout,
});

const adminBaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'admin',
  component: AdminLayout,
});

// Public Sub-Routes
const indexRoute = createRoute({
  getParentRoute: () => publicBaseRoute,
  path: '/',
  component: LandingPage,
});

const bookingRoute = createRoute({
  getParentRoute: () => publicBaseRoute,
  path: '/book-appointment',
  component: BookAppointmentPage,
});

// Admin Sub-Routes
const dashboardIndexRoute = createRoute({
  getParentRoute: () => adminBaseRoute,
  path: '/dashboard',
  component: DashboardPage,
});

// Create the route tree
const routeTree = rootRoute.addChildren([
  publicBaseRoute.addChildren([
    indexRoute,
    bookingRoute,
  ]),
  adminBaseRoute.addChildren([
    dashboardIndexRoute,
  ]),
]);

// Create the router
export const router = createRouter({ routeTree });

// Register for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
