import { useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/axios';
import Spinner from '../../components/Spinner';
import { showToast } from '../../components/Toast';
import useAuthStore from '../../store/authStore';

export default function ProductionProfile() {
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: user?.name || '',
      companyName: user?.productionProfile?.companyName || '',
      description: user?.productionProfile?.description || '',
      website: user?.productionProfile?.website || '',
      logoUrl: user?.productionProfile?.logoUrl || '',
      establishedYear: user?.productionProfile?.establishedYear || '',
      genre: (user?.productionProfile?.genre || []).join(', ')
    }
  });

  const onSubmit = async (values) => {
    try {
      setLoading(true);
      const { data } = await api.put('/auth/me', values);
      updateUser(data);
      showToast('Production profile updated.', 'success');
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to update profile.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.35em] text-gold/70">Production Profile</p>
        <h1 className="mt-2 font-display text-4xl text-white">Sharpen your studio identity</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="panel space-y-6 p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <input {...register('name')} className="field" placeholder="Owner / contact name" />
          <input {...register('companyName')} className="field" placeholder="Company name" />
          <input {...register('website')} className="field" placeholder="Website" />
          <input {...register('establishedYear')} type="number" className="field" placeholder="Established year" />
        </div>
        <input {...register('logoUrl')} className="field" placeholder="Logo URL" />
        <input {...register('genre')} className="field" placeholder="Genres, comma separated" />
        <textarea {...register('description')} rows="5" className="field" placeholder="Company description" />
        <button type="submit" disabled={loading} className="rounded-2xl bg-gold px-5 py-3 font-semibold text-film-black">
          Save Profile
        </button>
        {loading && <Spinner />}
      </form>
    </div>
  );
}
