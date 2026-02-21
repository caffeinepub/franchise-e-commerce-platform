import { ReactNode } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import {
  LayoutDashboard,
  ShoppingCart,
  TrendingUp,
  Users,
  FileText,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '../../hooks/useAuth';

interface FranchiseLayoutProps {
  children: ReactNode;
}

export default function FranchiseLayout({ children }: FranchiseLayoutProps) {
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
          <h2 className="text-lg font-semibold">Franchise Dashboard</h2>
        </div>
        <nav className="space-y-1 px-3">
          <Link to="/franchise/dashboard">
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
          <Link to="/franchise/orders">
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
          <Link to="/franchise/earnings">
            {({ isActive }) => (
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                className="w-full justify-start"
              >
                <TrendingUp className="mr-2 h-4 w-4" />
                Earnings
              </Button>
            )}
          </Link>
          <Link to="/franchise/customers">
            {({ isActive }) => (
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                className="w-full justify-start"
              >
                <Users className="mr-2 h-4 w-4" />
                Customers
              </Button>
            )}
          </Link>
          <Link to="/franchise/statements">
            {({ isActive }) => (
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                className="w-full justify-start"
              >
                <FileText className="mr-2 h-4 w-4" />
                Statements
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
