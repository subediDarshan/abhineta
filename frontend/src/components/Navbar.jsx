import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const actorLinks = [
  { label: 'Dashboard', to: '/actor/dashboard' },
  { label: 'Browse Roles', to: '/actor/roles' },
  { label: 'Applications', to: '/actor/applications' },
  { label: 'AI Matches', to: '/actor/matches' }
];

const productionLinks = [
  { label: 'Dashboard', to: '/production/dashboard' },
  { label: 'Post Role', to: '/production/post-role' },
  { label: 'Manage Roles', to: '/production/roles' }
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const hiddenRoutes = ['/', '/login', '/register'];
  if (hiddenRoutes.includes(location.pathname)) {
    return null;
  }

  const links = useMemo(() => (user?.role === 'actor' ? actorLinks : productionLinks), [user?.role]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-film-black/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to={user?.role === 'actor' ? '/actor/dashboard' : '/production/dashboard'} className="flex items-center gap-2">
          <span className="text-2xl">🎬</span>
          <span className="font-display text-2xl font-bold text-gold">AbhiNeta</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm transition ${location.pathname === link.to ? 'text-gold' : 'text-white/75 hover:text-white'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="flex items-center gap-3 rounded-full border border-gold/30 bg-white/5 px-4 py-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/20 font-semibold text-gold">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-sm text-white">{user?.name}</p>
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">{user?.role}</p>
            </div>
          </button>

          {open && (
            <div className="absolute right-0 mt-3 w-48 rounded-2xl border border-white/10 bg-film-card p-2 shadow-card">
              <Link
                to={user?.role === 'actor' ? '/actor/profile' : '/production/profile'}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm text-white/80 transition hover:bg-white/5 hover:text-white"
              >
                Profile
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="block w-full rounded-xl px-4 py-3 text-left text-sm text-crimson transition hover:bg-crimson/10"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
