import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import { motion } from 'framer-motion';
import {
  BookOpen,
  FolderKanban,
  CalendarClock,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useLogout } from '../hooks/useAuth';
import type { UserRole } from '../types/types';


interface NavItem {
  label: string;
  to: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Resources',
    to: '/dashboard',
    icon: FolderKanban,
    roles: ['student', 'teacher', 'admin'],
  },
  {
    label: 'Self-Paced Courses',
    to: '/dashboard/courses',
    icon: GraduationCap,
    roles: ['student', 'teacher', 'admin'],
  },
  {
    label: 'Tutor Bookings',
    to: '/dashboard/bookings',
    icon: CalendarClock,
    roles: ['student', 'teacher', 'admin'],
  },
  {
    label: 'Admin Panel',
    to: '/dashboard/admin',
    icon: ShieldCheck,
    roles: ['admin'],
  },
];

export const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogout();
  const location = useLocation();

  const allowedNav = NAV_ITEMS.filter((item) => user && item.roles.includes(user.role));

  return (
    <div className="dash-shell">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`dash-sidebar ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 lg:shrink-0`}
      >
        <div className="h-16 px-6 flex items-center justify-between border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="font-bold text-slate-900 tracking-tight">SCILAND Hub</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 text-slate-500 hover:text-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {allowedNav.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/dashboard'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button
            onClick={() => logoutMutation.mutate()}
            disabled={logoutMutation.isPending}
            className="btn-danger-ghost w-full justify-start"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="dash-main">
        <header className="dash-topbar">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="ml-auto flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-900 leading-none">{user?.name}</p>
              <p className="text-xs text-slate-500 mt-1">{user?.email}</p>
            </div>
            <span className="badge badge-brand">{user?.role}</span>
          </div>
        </header>

        <main className="dash-content">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};