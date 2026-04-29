import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Spinner from '../components/Spinner';
import { showToast } from '../components/Toast';
import useAuthStore from '../store/authStore';

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const login = useAuthStore((state) => state.login);

  const onSubmit = async (values) => {
    try {
      setLoading(true);
      const { data } = await api.post('/auth/login', values);
      login(data.user, data.token);
      showToast('Welcome back to AbhiNeta.', 'success');
      navigate(data.user.role === 'actor' ? '/actor/dashboard' : '/production/dashboard');
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to sign in.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-film-black text-white lg:grid lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-[linear-gradient(140deg,#D4AF37_0%,#C41E3A_42%,#0a0a0a_78%)]" />
        <div className="absolute inset-0 film-grain" />
        <div className="relative p-10">
          <p className="text-sm uppercase tracking-[0.5em] text-white/70">AbhiNeta</p>
          <h1 className="mt-6 font-display text-6xl font-black leading-tight">Casting with instinct, data, and drama.</h1>
        </div>
        <div className="relative p-10">
          <p className="max-w-md text-lg leading-8 text-white/80">Step into a workflow built for actors and production houses who want the spotlight to find the right face faster.</p>
        </div>
      </div>

      <div className="flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="panel w-full max-w-xl p-8 sm:p-10">
          <p className="text-sm uppercase tracking-[0.45em] text-gold/70">Login</p>
          <h2 className="mt-3 font-display text-4xl text-white">Back to the casting room</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            <div>
              <input {...register('email', { required: 'Email is required' })} type="email" placeholder="Email" className="field" />
              {errors.email && <p className="mt-2 text-sm text-crimson">{errors.email.message}</p>}
            </div>
            <div>
              <input {...register('password', { required: 'Password is required' })} type="password" placeholder="Password" className="field" />
              {errors.password && <p className="mt-2 text-sm text-crimson">{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={loading} className="w-full rounded-2xl bg-gold px-5 py-3 font-semibold text-film-black">
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>

          {loading && <Spinner />}

          <p className="mt-8 text-sm text-white/60">
            New here? <Link to="/register" className="text-gold">Create your account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
