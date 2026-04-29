import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/axios';
import Spinner from '../../components/Spinner';
import { showToast } from '../../components/Toast';
import useAuthStore from '../../store/authStore';

export default function ActorProfile() {
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);
  const [loading, setLoading] = useState(false);
  const [customLanguage, setCustomLanguage] = useState('');
  const [customSkill, setCustomSkill] = useState('');
  const { register, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      name: user?.name || '',
      age: user?.actorProfile?.age || '',
      gender: user?.actorProfile?.gender || '',
      experienceYears: user?.actorProfile?.experienceYears || '',
      height: user?.actorProfile?.height || '',
      physique: user?.actorProfile?.physique || '',
      bio: user?.actorProfile?.bio || '',
      languages: user?.actorProfile?.languages || [],
      skills: user?.actorProfile?.skills || [],
      portfolioLinks: (user?.actorProfile?.portfolioLinks || []).join(', ')
    }
  });

  useEffect(() => {
    if (user) {
      setValue('name', user.name || '');
      setValue('languages', user.actorProfile?.languages || []);
      setValue('skills', user.actorProfile?.skills || []);
    }
  }, [setValue, user]);

  const languages = watch('languages') || [];
  const skills = watch('skills') || [];

  const addChip = (field, current, value, setLocalValue) => {
    const trimmed = value.trim();
    if (!trimmed || current.includes(trimmed)) {
      return;
    }
    setValue(field, [...current, trimmed]);
    setLocalValue('');
  };

  const removeChip = (field, current, value) => setValue(field, current.filter((item) => item !== value));

  const onSubmit = async (values) => {
    try {
      setLoading(true);
      const payload = {
        ...values,
        languages,
        skills
      };
      const { data } = await api.put('/auth/me', payload);
      updateUser(data);
      showToast('Profile updated successfully.', 'success');
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to save profile.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.35em] text-gold/70">Actor Profile</p>
        <h1 className="mt-2 font-display text-4xl text-white">Refine your casting identity</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="panel space-y-6 p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <input {...register('name')} className="field" placeholder="Name" />
          <input {...register('age')} type="number" className="field" placeholder="Age" />
          <input {...register('experienceYears')} type="number" className="field" placeholder="Experience years" />
          <input {...register('height')} type="number" className="field" placeholder="Height in cm" />
          <select {...register('gender')} className="field">
            <option value="">Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <select {...register('physique')} className="field">
            <option value="">Physique</option>
            <option value="slim">Slim</option>
            <option value="athletic">Athletic</option>
            <option value="heavy">Heavy</option>
            <option value="average">Average</option>
          </select>
        </div>

        <textarea {...register('bio')} rows="5" className="field" placeholder="Short bio" />
        <input {...register('portfolioLinks')} className="field" placeholder="Portfolio links separated by commas" />

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm text-white/70">Languages</p>
            <div className="mb-3 flex flex-wrap gap-2">
              {languages.map((language) => (
                <button key={language} type="button" onClick={() => removeChip('languages', languages, language)} className="chip chip-active">
                  {language} ×
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <input value={customLanguage} onChange={(event) => setCustomLanguage(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && (event.preventDefault(), addChip('languages', languages, customLanguage, setCustomLanguage))} className="field" placeholder="Type a language and press Enter" />
              <button type="button" onClick={() => addChip('languages', languages, customLanguage, setCustomLanguage)} className="rounded-2xl border border-gold/30 px-4 py-3 text-gold">Add</button>
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm text-white/70">Skills</p>
            <div className="mb-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <button key={skill} type="button" onClick={() => removeChip('skills', skills, skill)} className="chip chip-active">
                  {skill} ×
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <input value={customSkill} onChange={(event) => setCustomSkill(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && (event.preventDefault(), addChip('skills', skills, customSkill, setCustomSkill))} className="field" placeholder="Type a skill and press Enter" />
              <button type="button" onClick={() => addChip('skills', skills, customSkill, setCustomSkill)} className="rounded-2xl border border-gold/30 px-4 py-3 text-gold">Add</button>
            </div>
          </div>
        </div>

        <button type="submit" disabled={loading} className="rounded-2xl bg-gold px-5 py-3 font-semibold text-film-black">
          Save Profile
        </button>

        {loading && <Spinner />}
      </form>
    </div>
  );
}
