import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../api/axios';
import RoleCard from '../../components/RoleCard';
import Spinner from '../../components/Spinner';
import { showToast } from '../../components/Toast';

const skillOptions = ['action', 'drama', 'comedy', 'romance', 'dance', 'villain roles', 'stunts', 'classical dance', 'improvisation', 'singing'];

export default function BrowseRoles() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeRole, setActiveRole] = useState(null);
  const [coverNote, setCoverNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const filters = useMemo(() => ({
    roleType: searchParams.get('roleType') || '',
    gender: searchParams.get('gender') || '',
    language: searchParams.get('language') || '',
    skill: searchParams.get('skill') || '',
    status: 'open'
  }), [searchParams]);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/roles', { params: filters });
        setRoles(data);
      } catch (error) {
        showToast(error.response?.data?.message || 'Unable to fetch roles.', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchRoles();
  }, [filters]);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  };

  const submitApplication = async () => {
    if (!activeRole) {
      return;
    }

    try {
      setSubmitting(true);
      await api.post('/applications', {
        roleId: activeRole._id,
        coverNote
      });
      showToast('Application submitted successfully.', 'success');
      setActiveRole(null);
      setCoverNote('');
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to submit application.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.35em] text-gold/70">Browse roles</p>
        <h1 className="mt-2 font-display text-4xl text-white">Find your next screen test</h1>
      </div>

      <div className="panel mb-8 grid gap-4 p-5 md:grid-cols-4">
        <select value={filters.roleType} onChange={(event) => updateFilter('roleType', event.target.value)} className="field">
          <option value="">All role types</option>
          <option value="hero">Hero</option>
          <option value="villain">Villain</option>
          <option value="supporting">Supporting</option>
          <option value="comedian">Comedian</option>
          <option value="romantic">Romantic</option>
          <option value="action">Action</option>
          <option value="elderly">Elderly</option>
        </select>
        <select value={filters.gender} onChange={(event) => updateFilter('gender', event.target.value)} className="field">
          <option value="">Any gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <input value={filters.language} onChange={(event) => updateFilter('language', event.target.value)} placeholder="Language" className="field" />
        <select value={filters.skill} onChange={(event) => updateFilter('skill', event.target.value)} className="field">
          <option value="">Any skill</option>
          {skillOptions.map((skill) => <option key={skill} value={skill}>{skill}</option>)}
        </select>
      </div>

      {loading ? <Spinner /> : (
        <>
          {!roles.length ? (
            <div className="panel p-10 text-center text-white/65">No roles match your filters</div>
          ) : (
            <div className="columns-1 gap-6 md:columns-2 xl:columns-3">
              {roles.map((role) => (
                <div key={role._id} className="mb-6 break-inside-avoid">
                  <RoleCard role={role} onApply={setActiveRole} />
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {activeRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="panel w-full max-w-xl p-6">
            <h2 className="font-display text-3xl text-white">Apply for {activeRole.title}</h2>
            <textarea
              value={coverNote}
              onChange={(event) => setCoverNote(event.target.value)}
              rows="6"
              className="field mt-5"
              placeholder="Introduce yourself and explain why you fit this role."
            />
            <div className="mt-6 flex gap-3">
              <button type="button" onClick={submitApplication} disabled={submitting} className="rounded-2xl bg-gold px-5 py-3 font-semibold text-film-black">
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
              <button type="button" onClick={() => setActiveRole(null)} className="rounded-2xl border border-white/10 px-5 py-3 text-white/70">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
