import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import api from './api/axios';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Toast from './components/Toast';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import ActorDashboard from './pages/actor/ActorDashboard';
import ActorProfile from './pages/actor/ActorProfile';
import BrowseRoles from './pages/actor/BrowseRoles';
import MyApplications from './pages/actor/MyApplications';
import AIMatches from './pages/actor/AIMatches';
import ProductionDashboard from './pages/production/ProductionDashboard';
import ProductionProfile from './pages/production/ProductionProfile';
import PostRole from './pages/production/PostRole';
import ManageRoles from './pages/production/ManageRoles';
import ReviewApplications from './pages/production/ReviewApplications';
import useAuthStore from './store/authStore';

export default function App() {
  const location = useLocation();
  const token = useAuthStore((state) => state.token);
  const hydrated = useAuthStore((state) => state.hydrated);
  const logout = useAuthStore((state) => state.logout);
  const updateUser = useAuthStore((state) => state.updateUser);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    if (!hydrated || !token) {
      return undefined;
    }

    let cancelled = false;

    const syncCurrentUser = async () => {
      try {
        const { data } = await api.get('/auth/me');
        if (!cancelled) {
          updateUser(data);
        }
      } catch (_error) {
        if (!cancelled) {
          logout();
        }
      }
    };

    syncCurrentUser();

    return () => {
      cancelled = true;
    };
  }, [hydrated, token, location.pathname, logout, updateUser]);

  return (
    <div className="min-h-screen bg-film-black font-body text-white">
      <Navbar />
      <Toast />
      <Routes key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/actor/dashboard" element={<ProtectedRoute requiredRole="actor"><ActorDashboard /></ProtectedRoute>} />
        <Route path="/actor/profile" element={<ProtectedRoute requiredRole="actor"><ActorProfile /></ProtectedRoute>} />
        <Route path="/actor/roles" element={<ProtectedRoute requiredRole="actor"><BrowseRoles /></ProtectedRoute>} />
        <Route path="/actor/applications" element={<ProtectedRoute requiredRole="actor"><MyApplications /></ProtectedRoute>} />
        <Route path="/actor/matches" element={<ProtectedRoute requiredRole="actor"><AIMatches /></ProtectedRoute>} />

        <Route path="/production/dashboard" element={<ProtectedRoute requiredRole="production"><ProductionDashboard /></ProtectedRoute>} />
        <Route path="/production/profile" element={<ProtectedRoute requiredRole="production"><ProductionProfile /></ProtectedRoute>} />
        <Route path="/production/post-role" element={<ProtectedRoute requiredRole="production"><PostRole /></ProtectedRoute>} />
        <Route path="/production/roles" element={<ProtectedRoute requiredRole="production"><ManageRoles /></ProtectedRoute>} />
        <Route path="/production/roles/:roleId/applications" element={<ProtectedRoute requiredRole="production"><ReviewApplications /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
