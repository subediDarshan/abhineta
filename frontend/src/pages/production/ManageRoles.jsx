import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import Spinner from '../../components/Spinner';
import { showToast } from '../../components/Toast';

export default function ManageRoles() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingRole, setEditingRole] = useState(null);
  const { register, handleSubmit, reset } = useForm();

  const fetchRoles = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/roles/production/mine');
      setRoles(data);
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to fetch your roles.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleDelete = async (roleId) => {
    try {
      await api.delete(`/roles/${roleId}`);
      showToast('Role deleted.', 'success');
      fetchRoles();
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to delete role.', 'error');
    }
  };

  const toggleStatus = async (role) => {
    try {
      await api.put(`/roles/${role._id}`, { status: role.status === 'open' ? 'closed' : 'open' });
      showToast(`Role ${role.status === 'open' ? 'closed' : 'reopened'}.`, 'success');
      fetchRoles();
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to update role status.', 'error');
    }
  };

  const openEditModal = (role) => {
    setEditingRole(role);
    reset({
      title: role.title,
      projectName: role.projectName,
      location: role.location,
      compensation: role.compensation,
      description: role.description,
      deadline: role.deadline?.slice(0, 10)
    });
  };

  const submitEdit = async (values) => {
    try {
      await api.put(`/roles/${editingRole._id}`, values);
      showToast('Role updated.', 'success');
      setEditingRole(null);
      fetchRoles();
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to update role.', 'error');
    }
  };

  if (loading) {
    return <Spinner fullScreen />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-gold/70">Manage Roles</p>
          <h1 className="mt-2 font-display text-4xl text-white">Shape your casting pipeline</h1>
        </div>
        <Link to="/production/post-role" className="rounded-2xl bg-gold px-5 py-3 font-semibold text-film-black">
          Post New Role
        </Link>
      </div>

      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-white/75">
            <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-[0.3em] text-white/45">
              <tr>
                <th className="px-5 py-4">Title</th>
                <th className="px-5 py-4">Type</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Deadline</th>
                <th className="px-5 py-4">Applications</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((role) => (
                <tr key={role._id} className="border-b border-white/5">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-white">{role.title}</p>
                    <p className="text-xs text-white/45">{role.projectName}</p>
                  </td>
                  <td className="px-5 py-4 capitalize">{role.roleType}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs ${role.status === 'open' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/10 text-white/70'}`}>
                      {role.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">{role.deadline ? new Date(role.deadline).toLocaleDateString() : '—'}</td>
                  <td className="px-5 py-4">{role.applicationCount || 0}</td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Link to={`/production/roles/${role._id}/applications`} className="rounded-xl border border-gold/30 px-3 py-2 text-gold">View Applicants</Link>
                      <button type="button" onClick={() => openEditModal(role)} className="rounded-xl border border-white/10 px-3 py-2">Edit</button>
                      <button type="button" onClick={() => toggleStatus(role)} className="rounded-xl border border-white/10 px-3 py-2">{role.status === 'open' ? 'Close' : 'Reopen'}</button>
                      <button type="button" onClick={() => handleDelete(role._id)} className="rounded-xl border border-crimson/30 px-3 py-2 text-crimson">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editingRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4">
          <form onSubmit={handleSubmit(submitEdit)} className="panel w-full max-w-2xl space-y-4 p-6">
            <h2 className="font-display text-3xl text-white">Edit Role</h2>
            <input {...register('title')} className="field" placeholder="Role title" />
            <input {...register('projectName')} className="field" placeholder="Project name" />
            <textarea {...register('description')} rows="4" className="field" placeholder="Description" />
            <div className="grid gap-4 md:grid-cols-3">
              <input {...register('location')} className="field" placeholder="Location" />
              <input {...register('compensation')} className="field" placeholder="Compensation" />
              <input {...register('deadline')} type="date" className="field" />
            </div>
            <div className="flex gap-3">
              <button type="submit" className="rounded-2xl bg-gold px-5 py-3 font-semibold text-film-black">Save Changes</button>
              <button type="button" onClick={() => setEditingRole(null)} className="rounded-2xl border border-white/10 px-5 py-3 text-white/70">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
