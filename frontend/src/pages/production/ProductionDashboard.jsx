import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import Spinner from '../../components/Spinner';
import { showToast } from '../../components/Toast';

export default function ProductionDashboard() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const { data } = await api.get('/roles/production/mine');
        setRoles(data);
      } catch (error) {
        showToast(error.response?.data?.message || 'Unable to load dashboard.', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchRoles();
  }, []);

  if (loading) {
    return <Spinner fullScreen />;
  }

  const totalApplications = roles.reduce((total, role) => total + (role.applicationCount || 0), 0);
  const shortlistEstimate = Math.round(totalApplications * 0.3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="panel p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-gold/70">Production Dashboard</p>
            <h1 className="mt-3 font-display text-4xl text-white">Command the casting floor</h1>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl bg-white/[0.03] p-5">
                <p className="text-sm text-white/55">Roles Posted</p>
                <p className="mt-2 font-display text-4xl text-gold">{roles.length}</p>
              </div>
              <div className="rounded-3xl bg-white/[0.03] p-5">
                <p className="text-sm text-white/55">Applications Received</p>
                <p className="mt-2 font-display text-4xl text-gold">{totalApplications}</p>
              </div>
              <div className="rounded-3xl bg-white/[0.03] p-5">
                <p className="text-sm text-white/55">Shortlisted Actors</p>
                <p className="mt-2 font-display text-4xl text-gold">{shortlistEstimate}</p>
              </div>
            </div>
          </div>

          <div className="panel p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-3xl text-white">Recent Activity</h2>
              <Link to="/production/roles" className="text-sm text-gold">Manage roles</Link>
            </div>
            <div className="space-y-3">
              {roles.slice(0, 5).map((role) => (
                <div key={role._id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="font-semibold text-white">{role.title}</p>
                  <p className="mt-1 text-sm text-white/60">{role.projectName} • {role.applicationCount || 0} applicants</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="panel p-6">
          <h2 className="font-display text-3xl text-white">Quick Links</h2>
          <div className="mt-6 space-y-4">
            <Link to="/production/post-role" className="block rounded-2xl bg-gold px-5 py-4 text-center font-semibold text-film-black">
              Post New Role
            </Link>
            <Link to="/production/roles" className="block rounded-2xl border border-gold/30 px-5 py-4 text-center text-gold">
              View Roles
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
