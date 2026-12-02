import { Users, FileStack, CalendarCheck, Search, Trash2, Loader2 } from 'lucide-react';
import {
  useAdminAnalytics,
  useAdminUsers,
  useDeleteUser,
  useUpdateUserRole,
} from '../../hooks/useBookingsAndAdmin';
import { useAuthStore } from '../../store/authStore';
import type { UserRole } from '../../types/types';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useState } from 'react';

export const AdminPage = () => {

  useDocumentTitle('Admin Dashboard')

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  const currentUser = useAuthStore((state) => state.user);
  const { data: analytics } = useAdminAnalytics();
  const { data: users = [], isLoading } = useAdminUsers(search, roleFilter);
  const updateRoleMutation = useUpdateUserRole();
  const deleteUserMutation = useDeleteUser();

  const stats = [
    {
      label: 'Total Users',
      value: analytics?.users.total ?? 0,
      sub: `${analytics?.users.students ?? 0} students · ${analytics?.users.teachers ?? 0} teachers`,
      icon: Users,
    },
    {
      label: 'Resources',
      value: analytics?.resources.total ?? 0,
      sub: analytics?.resources.bySubject.map((s) => `${s._id}: ${s.count}`).join(' · ') || 'No uploads yet',
      icon: FileStack,
    },
    {
      label: 'Tutor Bookings',
      value: analytics?.bookings.total ?? 0,
      sub: analytics?.bookings.byStatus.map((b) => `${b._id}: ${b.count}`).join(' · ') || 'No bookings yet',
      icon: CalendarCheck,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading-1">Admin Overview</h1>
        <p className="text-muted">Platform metrics, teacher promotions, and user access control</p>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map(({ label, value, sub, icon: Icon }) => (
          <div key={label} className="stat-card">
            <div className="space-y-1 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
              <p className="text-2xl font-bold text-slate-900">{value}</p>
              <p className="text-xs text-slate-500 truncate">{sub}</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>

      {/* User Management Filter Bar */}
      <div className="card grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="input-wrapper sm:col-span-2">
          <Search className="input-icon" />
          <input
            type="text"
            className="form-input"
            placeholder="Search users by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="form-select"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="">All Roles</option>
          <option value="student">Students</option>
          <option value="teacher">Teachers</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="data-table-wrap">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-7 h-7 text-brand-600 animate-spin" />
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Role</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td className="font-medium text-slate-900">{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className={`badge ${u.isVerified ? 'badge-confirmed' : 'badge-pending'}`}>
                      {u.isVerified ? 'Verified' : 'Unverified'}
                    </span>
                  </td>
                  <td>
                    <select
                      className="form-select py-1.5 px-2.5 text-xs w-32"
                      value={u.role}
                      disabled={u._id === currentUser?._id}
                      onChange={(e) =>
                        updateRoleMutation.mutate({ id: u._id, role: e.target.value as UserRole })
                      }
                    >
                      <option value="student">Student</option>
                      <option value="teacher">Teacher</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="text-right">
                    {u._id !== currentUser?._id && (
                      <button
                        type="button"
                        onClick={() => deleteUserMutation.mutate(u._id)}
                        className="btn-danger-ghost p-2"
                        aria-label={`Delete ${u.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};