import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import {
  BookOpen,
  ChevronDown,
  FolderOpen,
  Layers,
  Menu,
  X,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import type { AcademicLevel, ResourceType } from '../../types/types';
import { getProtectedDestination } from '../../ultis/authRedirect';

const LEVELS: AcademicLevel[] = ['O-Level', 'A-Level'];

interface DropdownNavConfig {
  id: 'guides' | 'topicals';
  label: string;
  icon: React.ElementType;
  resourceType: ResourceType;
}

const DROPDOWN_ITEMS: DropdownNavConfig[] = [
  { id: 'guides', label: 'Revision Guides', icon: BookOpen, resourceType: 'note' },
  { id: 'topicals', label: 'Topical Papers', icon: Layers, resourceType: 'revision_question' },
];

export const PublicNavbar: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<'guides' | 'topicals' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const goToCatalog = (type: ResourceType, level?: AcademicLevel) => {
    const params = new URLSearchParams({ type });
    if (level) params.set('level', level);
    setOpenMenu(null);
    setMobileOpen(false);
    navigate(`/explore?${params.toString()}`);
  };

  const coursesHref = getProtectedDestination('/dashboard/courses', isAuthenticated);
  const bookingsHref = getProtectedDestination('/dashboard/bookings', isAuthenticated);

  return (
    <header ref={navRef} className="public-nav">
      <div className="public-nav-inner">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <span className="font-bold text-slate-900 tracking-tight text-base">
            SCILAND Hub
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `public-nav-link ${isActive ? 'bg-brand-50 text-brand-700 font-semibold' : ''}`
            }
          >
            Home
          </NavLink>

          {DROPDOWN_ITEMS.map(({ id, label, resourceType }) => {
            const isOpen = openMenu === id;
            return (
              <div key={id} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? null : id)}
                  aria-expanded={isOpen}
                  className={`public-nav-link ${isOpen ? 'bg-slate-100 text-slate-900' : ''}`}
                >
                  <span>{label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="dropdown-menu">
                    {LEVELS.map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => goToCatalog(resourceType, level)}
                        className="dropdown-item"
                      >
                        <span>{level}</span>
                        <span className="text-xs text-brand-600 font-medium">Open</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => goToCatalog('past_paper')}
            className="public-nav-link"
          >
            <span>Past Papers</span>
          </button>

          <Link to={coursesHref} className="public-nav-link">
            <span>Self-Paced Courses</span>
          </Link>

          <Link to={bookingsHref} className="public-nav-link">
            <span>Book a Tutor</span>
          </Link>
        </nav>

        {/* Auth / Portal Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn-primary w-auto py-2 px-4">
              <FolderOpen className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn-secondary py-2 px-4">
                Sign In
              </Link>
              <Link to="/register" className="btn-primary w-auto py-2 px-4">
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2 shadow-lg">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="public-nav-link w-full justify-start"
          >
            <span>Home</span>
          </Link>

          {DROPDOWN_ITEMS.map(({ id, label, resourceType }) => (
            <div key={id} className="space-y-1 pt-1">
              <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <span>{label}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 px-2">
                {LEVELS.map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => goToCatalog(resourceType, level)}
                    className="btn-secondary py-2 text-xs"
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={() => goToCatalog('past_paper')}
            className="public-nav-link w-full justify-start"
          >
            <span>Past Papers</span>
          </button>

          <Link
            to={coursesHref}
            onClick={() => setMobileOpen(false)}
            className="public-nav-link w-full justify-start"
          >
            <span>Self-Paced Courses</span>
          </Link>

          <Link
            to={bookingsHref}
            onClick={() => setMobileOpen(false)}
            className="public-nav-link w-full justify-start"
          >
            <span>Book a Tutor</span>
          </Link>

          <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="btn-primary"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary flex-1"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary flex-1"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};