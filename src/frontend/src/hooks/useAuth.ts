import { useCallback } from 'react';
import { useInternetIdentity } from './useInternetIdentity';
import { useGetCallerUserProfile } from './useQueries';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';

export function useAuth() {
  const { login: iiLogin, clear: iiClear, loginStatus, identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading } = useGetCallerUserProfile();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;

  const login = useCallback(async () => {
    try {
      await iiLogin();
    } catch (error: any) {
      console.error('Login error:', error);
      if (error.message === 'User is already authenticated') {
        await iiClear();
        setTimeout(() => iiLogin(), 300);
      }
    }
  }, [iiLogin, iiClear]);

  const logout = useCallback(async () => {
    await iiClear();
    queryClient.clear();
    navigate({ to: '/' });
  }, [iiClear, queryClient, navigate]);

  const redirectToDashboard = useCallback(() => {
    if (!userProfile) return;

    switch (userProfile.role) {
      case 'superAdmin':
        navigate({ to: '/admin/dashboard' });
        break;
      case 'franchise':
        navigate({ to: '/franchise/dashboard' });
        break;
      default:
        navigate({ to: '/' });
    }
  }, [userProfile, navigate]);

  return {
    login,
    logout,
    loginStatus,
    isAuthenticated,
    identity,
    userProfile,
    profileLoading,
    redirectToDashboard,
  };
}
