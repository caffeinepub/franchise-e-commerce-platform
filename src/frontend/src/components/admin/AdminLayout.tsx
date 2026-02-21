import { ReactNode } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import {
  LayoutDashboard,
  Package,
  Store,
  Warehouse,
  ShoppingCart,
  TrendingUp,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '../../hooks/useAuth';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate({ to: '/' });
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r bg-muted/40">
        <div className="p-6">
          <h2 className="text-lg font-semibold">Admin Dashboard</h2>
        </div>
        <nav className="space-y-1 px-3">
          <Link to="/admin/dashboard">
            {({ isActive }) => (
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                className="w-full justify-start"
              >
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            )}
          </Link>
          <Link to="/admin/products">
            {({ isActive }) => (
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                className="w-full justify-start"
              >
                <Package className="mr-2 h-4 w-4" />
                Products
              </Button>
            )}
          </Link>
          <Link to="/admin/franchises">
            {({ isActive }) => (
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                className="w-full justify-start"
              >
                <Store className="mr-2 h-4 w-4" />
                Franchises
              </Button>
            )}
          </Link>
          <Link to="/admin/inventory">
            {({ isActive }) => (
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                className="w-full justify-start"
              >
                <Warehouse className="mr-2 h-4 w-4" />
                Inventory
              </Button>
            )}
          </Link>
          <Link to="/admin/orders">
            {({ isActive }) => (
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                className="w-full justify-start"
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                Orders
              </Button>
            )}
          </Link>
          <Link to="/admin/analytics">
            {({ isActive }) => (
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                className="w-full justify-start"
              >
                <TrendingUp className="mr-2 h-4 w-4" />
                Analytics
              </Button>
            )}
          </Link>
        </nav>
        <div className="absolute bottom-4 left-3 right-3">
          <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="container py-8">{children}</div>
      </main>
    </div>
  );
}
