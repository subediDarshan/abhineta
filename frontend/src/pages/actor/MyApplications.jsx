import { useEffect, useState } from 'react';
import api from '../../api/axios';
import ApplicationCard from '../../components/ApplicationCard';
import EmotionResult from '../../components/EmotionResult';
import Spinner from '../../components/Spinner';
import { showToast } from '../../components/Toast';

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedApplicationId, setSelectedApplicationId] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [resultMap, setResultMap] = useState({});

  const fetchApplications = async () => {
    try {
      const { data } = await api.get('/applications/actor/mine');
      setApplications(data);
      const nextMap = {};
      data.forEach((application) => {
        if (application.auditResult) {
          nextMap[application._id] = application.auditResult;
        }
      });
      setResultMap(nextMap);
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to fetch applications.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const selectedApplication = applications.find((application) => application._id === selectedApplicationId) || null;

  const openAuditionPanel = (application) => {
    setSelectedApplicationId(application._id);
    setSelectedFile(null);
    setProgress(0);
  };

  const closeAuditionPanel = () => {
    setSelectedApplicationId(null);
    setSelectedFile(null);
    setProgress(0);
  };

  const submitVideo = async () => {
    if (!selectedApplication || !selectedFile) {
      showToast('Choose a video file before submitting.', 'info');
      return;
    }

    const formData = new FormData();
    formData.append('applicationId', selectedApplication._id);
    formData.append('video', selectedFile);

    try {
      setUploading(true);
      const { data } = await api.post('/audit/submit', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (event) => {
          const total = event.total || 1;
          setProgress(Math.round((event.loaded / total) * 100));
        }
      });

      setResultMap((current) => ({
        ...current,
        [selectedApplication._id]: data
      }));
      showToast('Audition submitted and analysed.', 'success');
      closeAuditionPanel();
      await fetchApplications();
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to submit audition video.', 'error');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return <Spinner fullScreen />;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.35em] text-gold/70">Applications</p>
        <h1 className="mt-2 font-display text-4xl text-white">Your casting trail</h1>
      </div>

      <div className="space-y-5">
        {applications.map((application) => (
          <div key={application._id}>
            <ApplicationCard application={application} onAudition={openAuditionPanel} />
            {selectedApplicationId === application._id && application.status === 'audition_invited' && (
              <div className="panel mt-4 border border-gold/20 p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-gold/70">Audition Upload</p>
                    <h2 className="mt-2 font-display text-3xl text-white">Submit Audition Video</h2>
                    <p className="mt-3 text-sm text-white/60">Upload your performance for {application.role?.title} and AbhiNeta will send it for AI emotion analysis.</p>
                  </div>
                  <button type="button" onClick={closeAuditionPanel} className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-white/70">
                    Close
                  </button>
                </div>

                <div className="mt-5 rounded-3xl border-2 border-dashed border-gold/30 bg-white/[0.03] p-8 text-center">
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime,video/x-msvideo"
                    onChange={(event) => setSelectedFile(event.target.files?.[0] || null)}
                    className="mx-auto block cursor-pointer text-sm text-white/65 file:mr-4 file:rounded-full file:border-0 file:bg-gold file:px-4 file:py-2 file:font-semibold file:text-film-black"
                  />
                  <p className="mt-4 text-sm text-white/60">
                    {selectedFile ? selectedFile.name : 'Choose an audition video file to upload.'}
                  </p>
                </div>

                {uploading && (
                  <div className="mt-5">
                    <div className="h-3 rounded-full bg-white/10">
                      <div className="h-3 rounded-full bg-gold transition-all" style={{ width: `${progress}%` }} />
                    </div>
                    <p className="mt-2 text-sm text-white/60">{progress}% uploaded</p>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" onClick={submitVideo} disabled={uploading} className="rounded-2xl bg-gold px-5 py-3 font-semibold text-film-black disabled:opacity-60">
                    {uploading ? 'Uploading...' : 'Submit Video'}
                  </button>
                  <button type="button" onClick={closeAuditionPanel} className="rounded-2xl border border-white/10 px-5 py-3 text-white/70">
                    Cancel
                  </button>
                </div>
              </div>
            )}
            {resultMap[application._id] && <EmotionResult result={resultMap[application._id]} />}
          </div>
        ))}
      </div>
    </div>
  );
}
