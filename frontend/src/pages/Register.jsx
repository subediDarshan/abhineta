import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import Spinner from '../components/Spinner';
import { showToast } from '../components/Toast';
import useAuthStore from '../store/authStore';

const actorLanguages = ['Hindi', 'English', 'Punjabi', 'Marathi', 'Tamil', 'Malayalam', 'Gujarati', 'Bengali', 'Kannada'];
const actorSkills = ['action', 'drama', 'comedy', 'dance', 'romance', 'singing', 'improvisation', 'villain roles', 'stunts', 'classical dance'];
const productionGenres = ['drama', 'romance', 'action', 'comedy', 'thriller', 'horror'];

export default function Register() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const preferredRole = params.get('role');
  const [role, setRole] = useState(preferredRole === 'production' ? 'production' : 'actor');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      role,
      languages: [],
      skills: [],
      genre: []
    }
  });

  useEffect(() => {
    if (preferredRole === 'actor' || preferredRole === 'production') {
      setRole(preferredRole);
      setValue('role', preferredRole);
    }
  }, [preferredRole, setValue]);

  const selectedLanguages = watch('languages') || [];
  const selectedSkills = watch('skills') || [];
  const selectedGenres = watch('genre') || [];

  const toggleListValue = (field, value, currentValues) => {
    const nextValues = currentValues.includes(value)
      ? currentValues.filter((item) => item !== value)
      : [...currentValues, value];
    setValue(field, nextValues, { shouldValidate: true });
  };

  const onSubmit = async (values) => {
    try {
      setLoading(true);
      const payload = { ...values, role };
      const { data } = await api.post('/auth/register', payload);
      login(data.user, data.token);
      showToast('Account created successfully.', 'success');
      navigate(role === 'actor' ? '/actor/dashboard' : '/production/dashboard');
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to create account.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const roleDescription = useMemo(
    () => role === 'actor'
      ? 'Create an actor profile with your performance languages, skills, and experience.'
      : 'Set up your production house and start posting cinematic roles immediately.',
    [role]
  );

  return (
    <div className="min-h-screen bg-film-black text-white lg:grid lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#D4AF37_0%,#C41E3A_35%,#0a0a0a_75%)]" />
        <div className="absolute inset-0 film-grain" />
        <div className="relative p-10">
          <p className="text-sm uppercase tracking-[0.5em] text-white/70">Join AbhiNeta</p>
          <h1 className="mt-6 font-display text-6xl font-black leading-tight">Build your next casting breakthrough.</h1>
        </div>
        <div className="relative p-10">
          <p className="max-w-md text-lg leading-8 text-white/80">{roleDescription}</p>
        </div>
      </div>

      <div className="flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="panel w-full max-w-3xl p-8 sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.45em] text-gold/70">Register</p>
              <h2 className="mt-3 font-display text-4xl text-white">Enter the spotlight</h2>
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 p-1">
              {['actor', 'production'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setRole(item);
                    setValue('role', item);
                  }}
                  className={`rounded-full px-4 py-2 text-sm capitalize transition ${role === item ? 'bg-gold text-film-black' : 'text-white/70'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <input {...register('name', { required: 'Name is required' })} placeholder="Full name" className="field" />
                {errors.name && <p className="mt-2 text-sm text-crimson">{errors.name.message}</p>}
              </div>
              <div>
                <input {...register('email', { required: 'Email is required' })} type="email" placeholder="Email" className="field" />
                {errors.email && <p className="mt-2 text-sm text-crimson">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <input {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Use at least 8 characters' } })} type="password" placeholder="Password" className="field" />
              {errors.password && <p className="mt-2 text-sm text-crimson">{errors.password.message}</p>}
            </div>

            {role === 'actor' ? (
              <div className="space-y-6">
                <div className="grid gap-5 md:grid-cols-3">
                  <input {...register('age', { required: 'Age is required', valueAsNumber: true })} type="number" placeholder="Age" className="field" />
                  <input {...register('experienceYears', { required: 'Experience is required', valueAsNumber: true })} type="number" placeholder="Experience years" className="field" />
                  <select {...register('physique', { required: 'Physique is required' })} className="field">
                    <option value="">Select physique</option>
                    <option value="slim">Slim</option>
                    <option value="athletic">Athletic</option>
                    <option value="heavy">Heavy</option>
                    <option value="average">Average</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-white/70">Gender</p>
                  <div className="flex flex-wrap gap-3">
                    {['male', 'female', 'other'].map((gender) => (
                      <label key={gender} className="chip chip-inactive flex items-center gap-2">
                        <input {...register('gender', { required: 'Gender is required' })} type="radio" value={gender} className="accent-gold" />
                        <span className="capitalize">{gender}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-white/70">Languages</p>
                  <div className="flex flex-wrap gap-3">
                    {actorLanguages.map((language) => (
                      <button
                        key={language}
                        type="button"
                        onClick={() => toggleListValue('languages', language, selectedLanguages)}
                        className={`chip ${selectedLanguages.includes(language) ? 'chip-active' : 'chip-inactive'}`}
                      >
                        {language}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-white/70">Skills</p>
                  <div className="flex flex-wrap gap-3">
                    {actorSkills.map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleListValue('skills', skill, selectedSkills)}
                        className={`chip ${selectedSkills.includes(skill) ? 'chip-active' : 'chip-inactive'}`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid gap-5 md:grid-cols-2">
                  <input {...register('companyName', { required: 'Company name is required' })} placeholder="Company name" className="field" />
                  <input {...register('establishedYear', { valueAsNumber: true })} type="number" placeholder="Established year" className="field" />
                </div>
                <input {...register('website')} placeholder="Website" className="field" />
                <textarea {...register('description')} rows="4" placeholder="Short company description" className="field" />
                <div className="space-y-3">
                  <p className="text-sm text-white/70">Genres</p>
                  <div className="flex flex-wrap gap-3">
                    {productionGenres.map((genre) => (
                      <button
                        key={genre}
                        type="button"
                        onClick={() => toggleListValue('genre', genre, selectedGenres)}
                        className={`chip ${selectedGenres.includes(genre) ? 'chip-active' : 'chip-inactive'}`}
                      >
                        {genre}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <button type="submit" disabled={loading} className="w-full rounded-2xl bg-gold px-5 py-3 font-semibold text-film-black">
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          {loading && <Spinner />}

          <p className="mt-8 text-sm text-white/60">
            Already registered? <Link to="/login" className="text-gold">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
