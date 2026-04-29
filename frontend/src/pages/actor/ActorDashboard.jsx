import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import ApplicationCard from '../../components/ApplicationCard';
import Spinner from '../../components/Spinner';
import { showToast } from '../../components/Toast';

export default function ActorDashboard() {
  const [applications, setApplications] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [applicationsResponse, matchesResponse] = await Promise.all([
          api.get('/applications/actor/mine'),
          api.get('/match/actor/recommendations')
        ]);
        setApplications(applicationsResponse.data);
        setMatches(matchesResponse.data);
      } catch (error) {
        showToast(error.response?.data?.message || 'Unable to load dashboard.', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <Spinner fullScreen />;
  }

  const shortlisted = applications.filter((item) => item.status === 'shortlisted').length;
  const auditionInvites = applications.filter((item) => item.status === 'audition_invited').length;
  const averageMatch = matches.length
    ? Math.round(matches.reduce((total, item) => total + item.score, 0) / matches.length)
    : 0;

  const stats = [
    { label: 'Total Applications', value: applications.length },
    { label: 'Shortlisted', value: shortlisted },
    { label: 'Audition Invites', value: auditionInvites },
    { label: 'AI Match Score', value: `${averageMatch}%` }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="panel p-6">
          <p className="text-xs uppercase tracking-[0.35em] text-gold/70">Actor cockpit</p>
          <h1 className="mt-3 font-display text-4xl text-white">Your spotlight board</h1>
          <p className="mt-4 text-sm leading-7 text-white/65">Track your applications, audition invites, and AI-led casting momentum from one place.</p>
          <Link to="/actor/roles" className="mt-8 inline-flex rounded-2xl bg-gold px-5 py-3 text-sm font-semibold text-film-black">
            Find Roles
          </Link>
        </aside>

        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="panel p-5">
                <p className="text-sm text-white/55">{stat.label}</p>
                <p className="mt-3 font-display text-4xl text-gold">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="panel p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-3xl text-white">Recent Applications</h2>
              <Link to="/actor/applications" className="text-sm text-gold">View all</Link>
            </div>
            <div className="space-y-4">
              {applications.slice(0, 5).map((application) => (
                <ApplicationCard key={application._id} application={application} />
              ))}
              {!applications.length && <p className="text-sm text-white/60">You have not applied to any roles yet.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
