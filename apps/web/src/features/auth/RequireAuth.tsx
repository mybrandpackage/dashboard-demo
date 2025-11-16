import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';

export const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, tokens } = useAuth();
  const location = useLocation();

  if (!tokens) {
    return <Navigate to="/auth/signin" state={{ from: location }} replace />;
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-600">Loading your workspace…</p>
      </div>
    );
  }

  return <>{children}</>;
};
