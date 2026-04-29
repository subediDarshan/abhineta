import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import Spinner from './Spinner';

export default function ProtectedRoute({ children, requiredRole }) {
  const user = useAuthStore((state) => state.user);
  const hydrated = useAuthStore((state) => state.hydrated);

  if (!hydrated) {
    return <Spinner fullScreen />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={user.role === 'actor' ? '/actor/dashboard' : '/production/dashboard'} replace />;
  }

  return children;
}
