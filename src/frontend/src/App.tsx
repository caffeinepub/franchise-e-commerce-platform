import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRouter, RouterProvider, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import HomePage from './pages/HomePage';
import ProductCatalogPage from './pages/ProductCatalogPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import CheckoutSuccessPage from './pages/CheckoutSuccessPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import ProductManagementPage from './pages/admin/ProductManagementPage';
import FranchiseApprovalPage from './pages/admin/FranchiseApprovalPage';
import InventoryAllocationPage from './pages/admin/InventoryAllocationPage';
import AllOrdersPage from './pages/admin/AllOrdersPage';
import RevenueAnalyticsPage from './pages/admin/RevenueAnalyticsPage';
import FranchiseDashboardPage from './pages/franchise/FranchiseDashboardPage';
import OrdersManagementPage from './pages/franchise/OrdersManagementPage';
import EarningsPage from './pages/franchise/EarningsPage';
import CustomersPage from './pages/franchise/CustomersPage';
import CommissionStatementPage from './pages/franchise/CommissionStatementPage';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './components/admin/AdminLayout';
import FranchiseLayout from './components/franchise/FranchiseLayout';
import ProtectedRoute from './components/ProtectedRoute';

const rootRoute = createRootRoute({
  component: () => (
    <MainLayout>
      <Outlet />
    </MainLayout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products',
  component: ProductCatalogPage,
});

const productDetailsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products/$id',
  component: ProductDetailsPage,
});

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/cart',
  component: CartPage,
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/checkout',
  component: () => (
    <ProtectedRoute>
      <CheckoutPage />
    </ProtectedRoute>
  ),
});

const checkoutSuccessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/checkout/success',
  component: CheckoutSuccessPage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/register',
  component: RegisterPage,
});

const trackOrderRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/track-order',
  component: OrderTrackingPage,
});

const adminRootRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: () => (
    <ProtectedRoute requiredRole="admin">
      <AdminLayout>
        <Outlet />
      </AdminLayout>
    </ProtectedRoute>
  ),
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/dashboard',
  component: AdminDashboardPage,
});

const adminProductsRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/products',
  component: ProductManagementPage,
});

const adminFranchisesRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/franchises',
  component: FranchiseApprovalPage,
});

const adminInventoryRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/inventory',
  component: InventoryAllocationPage,
});

const adminOrdersRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/orders',
  component: AllOrdersPage,
});

const adminAnalyticsRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/analytics',
  component: RevenueAnalyticsPage,
});

const franchiseRootRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/franchise',
  component: () => (
    <ProtectedRoute requiredRole="franchise">
      <FranchiseLayout>
        <Outlet />
      </FranchiseLayout>
    </ProtectedRoute>
  ),
});

const franchiseDashboardRoute = createRoute({
  getParentRoute: () => franchiseRootRoute,
  path: '/dashboard',
  component: FranchiseDashboardPage,
});

const franchiseOrdersRoute = createRoute({
  getParentRoute: () => franchiseRootRoute,
  path: '/orders',
  component: OrdersManagementPage,
});

const franchiseEarningsRoute = createRoute({
  getParentRoute: () => franchiseRootRoute,
  path: '/earnings',
  component: EarningsPage,
});

const franchiseCustomersRoute = createRoute({
  getParentRoute: () => franchiseRootRoute,
  path: '/customers',
  component: CustomersPage,
});

const franchiseStatementsRoute = createRoute({
  getParentRoute: () => franchiseRootRoute,
  path: '/statements',
  component: CommissionStatementPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  productsRoute,
  productDetailsRoute,
  cartRoute,
  checkoutRoute,
  checkoutSuccessRoute,
  loginRoute,
  registerRoute,
  trackOrderRoute,
  adminRootRoute.addChildren([
    adminDashboardRoute,
    adminProductsRoute,
    adminFranchisesRoute,
    adminInventoryRoute,
    adminOrdersRoute,
    adminAnalyticsRoute,
  ]),
  franchiseRootRoute.addChildren([
    franchiseDashboardRoute,
    franchiseOrdersRoute,
    franchiseEarningsRoute,
    franchiseCustomersRoute,
    franchiseStatementsRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
