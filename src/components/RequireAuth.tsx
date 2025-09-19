import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Loader2 } from 'lucide-react';

interface RequireAuthProps {
  children: React.ReactNode;
  requiredRole?: string;
}

export const RequireAuth = ({ children, requiredRole }: RequireAuthProps) => {
  const { user, accessToken, isLoading, validateToken } = useAuth();
  const [isValidating, setIsValidating] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const checkAuth = async () => {
      if (!accessToken) {
        setIsValidating(false);
        return;
      }

      try {
        const isValid = await validateToken();
        if (!isValid) {
          console.log('Token validation failed');
        }
      } catch (error) {
        console.error('Auth validation error:', error);
      } finally {
        setIsValidating(false);
      }
    };

    checkAuth();
  }, [accessToken, validateToken]);

  // Show loading state while checking auth
  if (isLoading || isValidating) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!accessToken || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check role-based access if required
  if (requiredRole && user.subscription_level !== requiredRole) {
    // For role mismatch, redirect to an appropriate page
    if (requiredRole === 'admin' && user.subscription_level !== 'admin') {
      return <Navigate to="/" replace />;
    }
    // For premium features, redirect to premium page
    return <Navigate to="/premium" replace />;
  }

  return <>{children}</>;
};