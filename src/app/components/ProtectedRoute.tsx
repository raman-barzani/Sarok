import { useEffect } from 'react';
import { useNavigate } from 'react-router';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem('adminAuthenticated');
    const authTime = sessionStorage.getItem('adminAuthTime');
    const token = sessionStorage.getItem('adminToken');

    // Check if user is authenticated and has a token
    if (!isAuthenticated || isAuthenticated !== 'true' || !token) {
      // Clear any partial auth data
      sessionStorage.removeItem('adminAuthenticated');
      sessionStorage.removeItem('adminAuthTime');
      sessionStorage.removeItem('adminUsername');
      sessionStorage.removeItem('adminToken');

      // Save the current path before redirecting to login
      sessionStorage.setItem('redirectAfterLogin', window.location.pathname);
      navigate('/dore/login');
      return;
    }

    // Check if session has expired (24 hours)
    if (authTime) {
      const timeElapsed = Date.now() - parseInt(authTime);
      const twentyFourHours = 24 * 60 * 60 * 1000;

      if (timeElapsed > twentyFourHours) {
        sessionStorage.removeItem('adminAuthenticated');
        sessionStorage.removeItem('adminAuthTime');
        sessionStorage.removeItem('adminUsername');
        sessionStorage.removeItem('adminToken');
        navigate('/dore/login');
      }
    }
  }, [navigate]);

  const isAuthenticated = sessionStorage.getItem('adminAuthenticated') === 'true' && sessionStorage.getItem('adminToken');

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}