import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  Map,
  BookOpen,
  Terminal,
  Search,
  Flag,
  Wrench,
  FolderGit2,
  Award,
  Trophy,
  User,
  Briefcase,
  Lock,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  Zap,
  Flame,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  ChevronDown,
  LogOut,
  Settings,
} from 'lucide-react';
import toast from 'react-hot-toast';
import BrandLogo from '../../../components/layout/BrandLogo.jsx';
import { useAuthStore } from '../../../store/authStore.js';
import { apiClient } from '../../../lib/api/client.js';

const navGroups = [
  {
    title: 'LEARN',
    items: [
      { label: 'Dashboard', to: '/course', icon: Home, end: true },
      { label: 'World Map', to: '/course/map', icon: Map },
      { label: 'Syllabus', to: '/course/syllabus', icon: BookOpen },
    ],
  },
  {
    title: 'HANDS-ON',
    items: [
      { label: 'Practice Labs', to: '/course/labs', icon: Terminal },
      { label: 'Investigations', to: '/course/investigations', icon: Search },
      { label: 'CTF Arena', to: '/course/ctf', icon: Flag },
      { label: 'Security Tools', to: '/course/tools', icon: Wrench },
    ],
  },
  {
    title: 'BUILD & GROW',
    items: [
      { label: 'Projects', to: '/course/projects', icon: FolderGit2 },
      { label: 'My Achievements', to: '/course/achievements', icon: Award },
      { label: 'Leaderboard', to: '/course/leaderboard', icon: Trophy },
      { label: 'My Profile', to: '/course/profile', icon: User },
    ],
  },
  {
    title: 'CAREER',
    items: [
      {
        label: 'Career Kit',
        to: '/course/career-kit',
        icon: Briefcase,
      },
    ],
  },
];

const breadcrumbMap = {
  '/course': 'Dashboard',
  '/course/map': 'World Map',
  '/course/syllabus': 'Syllabus',
  '/course/labs': 'Practice Labs',
  '/course/investigations': 'Investigations',
  '/course/ctf': 'CTF Arena',
  '/course/tools': 'Security Tools',
  '/course/projects': 'Projects',
  '/course/achievements': 'My Achievements',
  '/course/leaderboard': 'Leaderboard',
  '/course/profile': 'My Profile',
  '/course/career-kit': 'Career Kit',
};

export default function PortalLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'dark'
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { student, enrollment, logout } = useAuthStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const [liveSummary, setLiveSummary] = useState(null);

  useEffect(() => {
    let mounted = true;
    apiClient
      .get('/api/progress/dashboard-summary')
      .then(({ data }) => {
        if (mounted) setLiveSummary(data);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [pathname]);

  const progress = enrollment?.learningProgress || {};
  const totalXp = liveSummary?.xp?.totalXp ?? progress.xp ?? 0;
  const streak = liveSummary?.streak?.currentStreak ?? progress.learningStreak ?? 0;
  const level = liveSummary?.xp?.currentLevel ?? 1;
  const nextLevelXp = liveSummary?.xp?.nextLevelXp ?? 500;
  const rank = progress.level || `Level ${level}`;
  const overallProgress = liveSummary?.course?.completionPct ?? progress.overallProgress ?? 0;
  const isCourseComplete = overallProgress >= 100;
  const xpPercent = Math.min(
    100,
    Math.round(((liveSummary?.xp?.xpInLevel ?? totalXp % 500) / 500) * 100)
  );

  const initials = (student?.fullName || 'AS')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const currentBreadcrumb =
    breadcrumbMap[pathname] ||
    (pathname.includes('/lesson/') ? 'Lesson' : 'Learning Portal');

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const renderSidebarNav = (isMobile = false) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      {navGroups.map((group) => (
        <div key={group.title}>
          {(!collapsed || isMobile) && (
            <div
              style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.09em',
                color: 'var(--text-muted)',
                padding: '0 0.75rem',
                marginBottom: '0.35rem',
              }}
            >
              {group.title}
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isLocked = item.lockedUntilComplete && !isCourseComplete;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => isMobile && setMobileOpen(false)}
                  title={collapsed && !isMobile ? item.label : undefined}
                  style={({ isActive }) => ({
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent:
                      collapsed && !isMobile ? 'center' : 'space-between',
                    gap: '0.7rem',
                    padding:
                      collapsed && !isMobile ? '0.6rem' : '0.55rem 0.75rem',
                    borderRadius: '9px',
                    fontSize: '0.85rem',
                    fontWeight: isActive ? 600 : 500,
                    color: isActive
                      ? 'var(--text-primary)'
                      : isLocked
                      ? 'var(--text-muted)'
                      : 'var(--text-secondary)',
                    background: isActive
                      ? 'rgba(245, 158, 11, 0.12)'
                      : 'transparent',
                    border: isActive
                      ? '1px solid rgba(245, 158, 11, 0.28)'
                      : '1px solid transparent',
                    transition: 'all 0.15s ease',
                  })}
                >
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                    }}
                  >
                    <Icon
                      size={16}
                      color={isLocked ? 'var(--text-muted)' : '#f59e0b'}
                    />
                    {(!collapsed || isMobile) && <span>{item.label}</span>}
                  </span>
                  {(!collapsed || isMobile) && isLocked && (
                    <Lock size={12} color="var(--text-muted)" />
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="landing-root"
      style={{
        minHeight: '100vh',
        background: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Navigation Bar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 45,
          height: '62px',
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '0 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            type="button"
            className="portal-mobile-bar"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle sidebar"
            style={{
              display: 'none',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '8px',
              padding: '0.4rem',
              color: 'var(--text-primary)',
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <Link to="/course" style={{ display: 'inline-flex', alignItems: 'center' }}>
            <BrandLogo size="sm" />
          </Link>

          <div
            className="portal-desktop-sidebar"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.84rem',
              color: 'var(--text-muted)',
              borderLeft: '1px solid var(--border-subtle)',
              paddingLeft: '1rem',
            }}
          >
            <span>Portal</span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
              {currentBreadcrumb}
            </span>
          </div>
        </div>

        {/* Right Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.32rem 0.65rem',
              borderRadius: '999px',
              background: 'rgba(245, 158, 11, 0.12)',
              border: '1px solid rgba(245, 158, 11, 0.25)',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#f59e0b',
            }}
          >
            <Zap size={13} />
            <span>{totalXp} XP</span>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.32rem 0.65rem',
              borderRadius: '999px',
              background: 'rgba(244, 63, 94, 0.12)',
              border: '1px solid rgba(244, 63, 94, 0.25)',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#f43f5e',
            }}
          >
            <Flame size={13} />
            <span>{streak}d</span>
          </div>

          <button
            type="button"
            onClick={() => {
              setSoundOn((s) => !s);
              toast.success(soundOn ? 'Sound muted' : 'Sound enabled');
            }}
            aria-label="Toggle sound"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          <button
            type="button"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label="Toggle theme"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Profile Dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.28rem 0.55rem 0.28rem 0.3rem',
                borderRadius: '999px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <span
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #f59e0b, #6366f1)',
                  color: '#fff',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {initials}
              </span>
              <ChevronDown size={14} color="var(--text-muted)" />
            </button>

            {dropdownOpen && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 'calc(100% + 8px)',
                  width: '190px',
                  padding: '0.45rem',
                  borderRadius: '12px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-strong)',
                  boxShadow: '0 14px 32px rgba(2, 6, 23, 0.3)',
                  zIndex: 60,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.2rem',
                }}
              >
                <Link
                  to="/course/profile"
                  onClick={() => setDropdownOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    padding: '0.55rem 0.7rem',
                    borderRadius: '8px',
                    fontSize: '0.84rem',
                    color: 'var(--text-primary)',
                  }}
                >
                  <User size={14} /> My Profile
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setDropdownOpen(false);
                    toast('Account settings will be available soon.');
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    padding: '0.55rem 0.7rem',
                    borderRadius: '8px',
                    fontSize: '0.84rem',
                    color: 'var(--text-secondary)',
                    background: 'transparent',
                    border: 'none',
                    textAlign: 'left',
                  }}
                >
                  <Settings size={14} /> Account Settings
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    padding: '0.55rem 0.7rem',
                    borderRadius: '8px',
                    fontSize: '0.84rem',
                    color: '#f43f5e',
                    background: 'transparent',
                    border: 'none',
                    textAlign: 'left',
                  }}
                >
                  <LogOut size={14} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Body: Sidebar + Main */}
      <div style={{ display: 'flex', flex: 1 }}>
        {/* Desktop Fixed/Sticky Sidebar */}
        <aside
          className="portal-desktop-sidebar"
          style={{
            width: collapsed ? '72px' : '252px',
            flexShrink: 0,
            background: 'var(--bg-secondary)',
            borderRight: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'sticky',
            top: '62px',
            height: 'calc(100vh - 62px)',
            transition: 'width 0.2s ease',
          }}
        >
          {/* Independently Scrollable Nav */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 0.7rem' }}>
            {renderSidebarNav(false)}
          </div>

          {/* Anchored Bottom Profile & Collapse */}
          <div
            style={{
              padding: '0.75rem',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.6rem',
            }}
          >
            {!collapsed && (
              <div
                style={{
                  padding: '0.75rem',
                  borderRadius: '12px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    marginBottom: '0.55rem',
                  }}
                >
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '9px',
                      background: 'linear-gradient(135deg, #f59e0b, #6366f1)',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {initials}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {student?.fullName || 'Aarav Sharma'}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)' }}>
                      Lvl {level} • {rank}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.72rem',
                    color: 'var(--text-muted)',
                    marginBottom: '0.3rem',
                  }}
                >
                  <span>{totalXp} XP</span>
                  <span>{nextLevelXp} XP</span>
                </div>
                <div
                  style={{
                    height: '5px',
                    borderRadius: '999px',
                    background: 'var(--bg-secondary)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${xpPercent}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #f59e0b, #6366f1)',
                    }}
                  />
                </div>
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: collapsed ? 'center' : 'space-between',
                gap: '0.5rem',
              }}
            >
              {!collapsed && (
                <Link
                  to="/course/syllabus"
                  style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}
                >
                  Program Overview
                </Link>
              )}
              <button
                type="button"
                onClick={() => setCollapsed((c) => !c)}
                aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '8px',
                  padding: '0.35rem',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {collapsed ? (
                  <PanelLeftOpen size={15} />
                ) : (
                  <PanelLeftClose size={15} />
                )}
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            style={{
              position: 'fixed',
              top: '62px',
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 50,
              background: 'var(--bg-secondary)',
              padding: '1rem 1.25rem',
              overflowY: 'auto',
            }}
          >
            {renderSidebarNav(true)}
          </div>
        )}

        {/* Main Content */}
        <main style={{ flex: 1, minWidth: 0, padding: '1.75rem 1.5rem 3.5rem' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>{children}</div>
        </main>
      </div>
    </div>
  );
}
