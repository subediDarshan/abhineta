import { create } from 'zustand';

const readStoredUser = () => {
  try {
    const raw = localStorage.getItem('abhineta_user');
    return raw ? JSON.parse(raw) : null;
  } catch (_error) {
    return null;
  }
};

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('abhineta_token') || null,
  hydrated: false,
  login: (user, token) => {
    localStorage.setItem('abhineta_token', token);
    localStorage.setItem('abhineta_user', JSON.stringify(user));
    set({ user, token, hydrated: true });
  },
  logout: () => {
    localStorage.removeItem('abhineta_token');
    localStorage.removeItem('abhineta_user');
    set({ user: null, token: null, hydrated: true });
  },
  hydrate: () => {
    const token = localStorage.getItem('abhineta_token');
    set({
      token: token || null,
      user: readStoredUser(),
      hydrated: true
    });
  },
  updateUser: (user) => {
    localStorage.setItem('abhineta_user', JSON.stringify(user));
    set({ user, hydrated: true });
  }
}));

export default useAuthStore;
