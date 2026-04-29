import { useEffect, useState } from 'react';
import api from '../../api/axios';
import MatchCard from '../../components/MatchCard';
import Spinner from '../../components/Spinner';
import { showToast } from '../../components/Toast';

export default function AIMatches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const { data } = await api.get('/match/actor/recommendations');
        setMatches(data);
      } catch (error) {
        showToast(error.response?.data?.message || 'Unable to load AI matches.', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  if (loading) {
    return <Spinner fullScreen />;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <p className="text-xs uppercase tracking-[0.35em] text-gold/70">AI Matching</p>
      <h1 className="mt-2 font-display text-4xl text-white">🎯 Roles Matched For You</h1>
      <p className="mt-3 text-white/60">Our AI analysed your profile against all open roles</p>

      <div className="mt-8 space-y-5">
        {matches.map((item) => (
          <MatchCard key={item.role._id} item={item} />
        ))}

        {!matches.length && (
          <div className="panel p-10 text-center text-white/60">No matches found. Fill out more of your actor profile to improve recommendations.</div>
        )}
      </div>
    </div>
  );
}
