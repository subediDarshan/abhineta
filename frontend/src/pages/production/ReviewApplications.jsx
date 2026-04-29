import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/axios';
import EmotionResult from '../../components/EmotionResult';
import Spinner from '../../components/Spinner';
import { showToast } from '../../components/Toast';

const actionButtons = [
  { label: 'Shortlist', status: 'shortlisted' },
  { label: 'Reject', status: 'rejected' },
  { label: 'Invite to Audition', status: 'audition_invited' },
  { label: 'Select', status: 'selected' }
];

export default function ReviewApplications() {
  const { roleId } = useParams();
  const [loading, setLoading] = useState(true);
  const [applications, setApplications] = useState([]);
  const [role, setRole] = useState(null);
  const [selectedActor, setSelectedActor] = useState(null);

  const fetchPageData = async () => {
    try {
      setLoading(true);
      const [roleResponse, applicationsResponse] = await Promise.all([
        api.get(`/roles/${roleId}`),
        api.get(`/applications/role/${roleId}`)
      ]);
      setRole(roleResponse.data);
      setApplications(applicationsResponse.data);
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to load applications.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPageData();
  }, [roleId]);

  const updateStatus = async (applicationId, status) => {
    try {
      await api.put(`/applications/${applicationId}/status`, { status });
      showToast(`Application marked as ${status.replace('_', ' ')}.`, 'success');
      fetchPageData();
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to update status.', 'error');
    }
  };

  if (loading) {
    return <Spinner fullScreen />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.35em] text-gold/70">Review Applications</p>
        <h1 className="mt-2 font-display text-4xl text-white">{role?.title}</h1>
        <p className="mt-2 text-white/60">{role?.projectName}</p>
      </div>

      <div className="space-y-6">
        {applications.map((application) => (
          <div key={application._id} className="panel p-6">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
              <div>
                <button type="button" onClick={() => setSelectedActor(application.actor)} className="font-display text-2xl text-gold">
                  {application.actor?.name}
                </button>
                <p className="mt-2 text-sm text-white/60">
                  Age {application.actor?.actorProfile?.age} • {application.actor?.actorProfile?.experienceYears} years experience
                </p>
                <p className="mt-2 text-sm text-white/70">{application.coverNote}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {actionButtons.map((button) => (
                  <button
                    key={button.status}
                    type="button"
                    onClick={() => updateStatus(application._id, button.status)}
                    className="rounded-xl border border-gold/20 px-3 py-2 text-sm text-white/75"
                  >
                    {button.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-5 xl:grid-cols-[220px_1fr]">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm text-white/55">Status</p>
                <p className="mt-2 font-display text-3xl capitalize text-gold">{application.status.replace('_', ' ')}</p>
              </div>

              <div>
                {application.auditResult ? (
                  <EmotionResult result={application.auditResult} />
                ) : (
                  <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/60">
                    No audit result submitted yet.
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedActor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4">
          <div className="panel w-full max-w-2xl p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl text-white">{selectedActor.name}</h2>
                <p className="mt-2 text-white/60">{selectedActor.email}</p>
              </div>
              <button type="button" onClick={() => setSelectedActor(null)} className="rounded-xl border border-white/10 px-3 py-2 text-white/70">
                Close
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-white/[0.03] p-4">
                <p className="text-sm text-white/55">Age</p>
                <p className="mt-1 text-white">{selectedActor.actorProfile?.age}</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] p-4">
                <p className="text-sm text-white/55">Experience</p>
                <p className="mt-1 text-white">{selectedActor.actorProfile?.experienceYears} years</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] p-4">
                <p className="text-sm text-white/55">Languages</p>
                <p className="mt-1 text-white">{(selectedActor.actorProfile?.languages || []).join(', ')}</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] p-4">
                <p className="text-sm text-white/55">Skills</p>
                <p className="mt-1 text-white">{(selectedActor.actorProfile?.skills || []).join(', ')}</p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-white/[0.03] p-4">
              <p className="text-sm text-white/55">Bio</p>
              <p className="mt-2 text-white/75">{selectedActor.actorProfile?.bio || 'No bio added.'}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
