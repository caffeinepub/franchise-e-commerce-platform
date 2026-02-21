import { ReactNode } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useAuth } from '../hooks/useAuth';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { useEffect } from 'react';
import AccessDeniedScreen from './AccessDeniedScreen';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: 'admin' | 'franchise';
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { isAuthenticated, profileLoading } = useAuth();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const navigate = useNavigate();

  useEffect(() => {
    if (!profileLoading && !isAuthenticated) {
      navigate({ to: '/login' });
    }
  }, [isAuthenticated, profileLoading, navigate]);

  if (profileLoading || adminLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  if (requiredRole === 'admin' && !isAdmin) {
    return <AccessDeniedScreen />;
  }

  return <>{children}</>;
}
