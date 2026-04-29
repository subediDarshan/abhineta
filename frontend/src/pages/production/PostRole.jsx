import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import Spinner from '../../components/Spinner';
import { showToast } from '../../components/Toast';

const emotions = ['angry', 'happy', 'sad', 'fearful', 'disgusted', 'surprised', 'neutral'];

export default function PostRole() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [weights, setWeights] = useState({
    angry: 0,
    happy: 30,
    sad: 10,
    fearful: 0,
    disgusted: 0,
    surprised: 10,
    neutral: 50
  });

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      roleType: 'hero',
      primaryEmotion: 'neutral',
      status: 'open'
    }
  });

  const total = useMemo(() => Object.values(weights).reduce((sum, value) => sum + Number(value), 0), [weights]);

  const onSubmit = async (values) => {
    if (total !== 100) {
      showToast('Emotion sliders must sum to 100.', 'error');
      return;
    }

    try {
      setLoading(true);
      const payload = {
        title: values.title,
        projectName: values.projectName,
        description: values.description,
        roleType: values.roleType,
        compensation: values.compensation,
        location: values.location,
        deadline: values.deadline,
        status: values.status,
        requirements: {
          gender: values.gender,
          ageMin: Number(values.ageMin),
          ageMax: Number(values.ageMax),
          languages: values.languages.split(',').map((item) => item.trim()).filter(Boolean),
          skills: values.skills.split(',').map((item) => item.trim()).filter(Boolean),
          physique: values.physique.split(',').map((item) => item.trim()).filter(Boolean),
          experienceMin: Number(values.experienceMin)
        },
        emotionProfile: {
          primaryEmotion: values.primaryEmotion,
          emotionWeights: weights
        }
      };

      await api.post('/roles', payload);
      showToast('Role posted successfully.', 'success');
      navigate('/production/roles');
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to create role.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.35em] text-gold/70">Post Role</p>
        <h1 className="mt-2 font-display text-4xl text-white">Cast your next defining performance</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="panel space-y-6 p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <input {...register('title', { required: 'Title is required' })} className="field" placeholder="Role title" />
            {errors.title && <p className="mt-2 text-sm text-crimson">{errors.title.message}</p>}
          </div>
          <input {...register('projectName', { required: 'Project name is required' })} className="field" placeholder="Project name" />
          <select {...register('roleType')} className="field">
            <option value="hero">Hero</option>
            <option value="villain">Villain</option>
            <option value="supporting">Supporting</option>
            <option value="comedian">Comedian</option>
            <option value="romantic">Romantic</option>
            <option value="action">Action</option>
            <option value="child">Child</option>
            <option value="elderly">Elderly</option>
            <option value="other">Other</option>
          </select>
          <input {...register('location')} className="field" placeholder="Location" />
          <input {...register('compensation')} className="field" placeholder="Compensation" />
          <input {...register('deadline')} type="date" className="field" />
        </div>

        <textarea {...register('description')} rows="5" className="field" placeholder="Role description" />

        <div className="grid gap-5 md:grid-cols-3">
          <select {...register('gender')} className="field">
            <option value="any">Any gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          <input {...register('ageMin')} type="number" className="field" placeholder="Minimum age" />
          <input {...register('ageMax')} type="number" className="field" placeholder="Maximum age" />
          <input {...register('languages')} className="field md:col-span-3" placeholder="Languages, comma separated" />
          <input {...register('skills')} className="field md:col-span-3" placeholder="Skills, comma separated" />
          <input {...register('physique')} className="field md:col-span-2" placeholder="Accepted physiques, comma separated" />
          <input {...register('experienceMin')} type="number" className="field" placeholder="Minimum experience" />
        </div>

        <div className="rounded-3xl border border-gold/20 bg-white/[0.03] p-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-gold/70">Emotion Profile</p>
              <h2 className="mt-2 font-display text-3xl text-white">Audition matching blueprint</h2>
            </div>
            <div>
              <select {...register('primaryEmotion')} className="field">
                {emotions.map((emotion) => <option key={emotion} value={emotion}>{emotion}</option>)}
              </select>
              <p className={`mt-2 text-sm ${total === 100 ? 'text-emerald-300' : 'text-crimson'}`}>Total weight: {total}</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {emotions.map((emotion) => (
              <div key={emotion}>
                <div className="mb-2 flex items-center justify-between text-sm capitalize text-white/75">
                  <span>{emotion}</span>
                  <span>{weights[emotion]}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={weights[emotion]}
                  onChange={(event) => setWeights((current) => ({ ...current, [emotion]: Number(event.target.value) }))}
                  className="w-full accent-gold"
                />
              </div>
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading} className="rounded-2xl bg-gold px-5 py-3 font-semibold text-film-black">
          Publish Role
        </button>

        {loading && <Spinner />}
      </form>
    </div>
  );
}
