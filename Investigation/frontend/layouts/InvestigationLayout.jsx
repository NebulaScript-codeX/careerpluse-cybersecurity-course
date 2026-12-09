import { useState } from 'react';
import { NavLink, Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  ShieldAlert,
  Home,
  Map,
  BookOpen,
  Terminal,
  Flag,
  Wrench,
  FolderSearch,
  FileText,
  Menu,
  X,
  LogOut,
  Radio,
} from 'lucide-react';
import BrandLogo from '../../../frontend/src/components/layout/BrandLogo.jsx';
import { useAuthStore } from '../../../frontend/src/store/authStore.js';
import '../styles/investigation.css';

const COURSE_LINKS = [
  { label: 'Dashboard', to: '/course', icon: Home, end: true },
  { label: 'World Map', to: '/course/map', icon: Map },
  { label: 'Syllabus', to: '/course/syllabus', icon: BookOpen },
  { label: 'Practice Labs', to: '/course/labs', icon: Terminal },
  { label: 'CTF Arena', to: '/course/ctf', icon: Flag },
  { label: 'Security Tools', to: '/course/tools', icon: Wrench },
];

export default function InvestigationLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { caseId } = useParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { student, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const initials = (student?.fullName || 'SA')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const sidebarContent = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: 'linear-gradient(180deg, #070d1c 0%, #0b1329 100%)',
        borderRight: '1px solid rgba(56, 189, 248, 0.14)',
      }}
    >
      {/* Brand + SOC Badge */}
      <div
        style={{
          padding: '1.1rem 1rem',
          borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.55rem',
        }}
      >
        <Link to="/course" style={{ textDecoration: 'none' }}>
          <BrandLogo />
        </Link>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.28rem 0.6rem',
            borderRadius: '6px',
            background: 'linear-gradient(90deg, rgba(56, 189, 248, 0.14), rgba(139, 92, 246, 0.14))',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '0.06em',
            color: '#38bdf8',
            width: 'fit-content',
          }}
        >
          <ShieldAlert size={13} /> SOC COMMAND CENTER
        </div>
      </div>

      {/* Scrollable Nav */}
      <div
        className="inv-sidebar-scroll"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '1rem 0.75rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.35rem',
        }}
      >
        {/* SOC Operations */}
        <div>
          <div
            style={{
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: '#64748b',
              padding: '0 0.6rem',
              marginBottom: '0.45rem',
            }}
          >
            SOC OPERATIONS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <NavLink
              to="/course/investigations"
              end
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `inv-nav-item ${isActive ? 'active' : ''}`}
            >
              <ShieldAlert size={16} />
              <span>Investigation Overview</span>
            </NavLink>

            {caseId && (
              <>
                <NavLink
                  to={`/course/investigations/${caseId}`}
                  end
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `inv-nav-item ${isActive ? 'active' : ''}`}
                >
                  <FolderSearch size={16} />
                  <span>Case Workspace: {caseId}</span>
                </NavLink>
                <NavLink
                  to={`/course/investigations/${caseId}/report`}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `inv-nav-item ${isActive ? 'active' : ''}`}
                >
                  <FileText size={16} />
                  <span>Investigation Report</span>
                </NavLink>
              </>
            )}
          </div>
        </div>

        {/* Course Portal */}
        <div>
          <div
            style={{
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: '#64748b',
              padding: '0 0.6rem',
              marginBottom: '0.45rem',
            }}
          >
            COURSE PORTAL
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.22rem' }}>
            {COURSE_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `inv-nav-item ${isActive ? 'active' : ''}`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      </div>

      {/* Integrated User Profile Footer */}
      <div
        style={{
          padding: '0.85rem 0.9rem',
          borderTop: '1px solid rgba(148, 163, 184, 0.1)',
          background: 'rgba(7, 11, 22, 0.65)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.6rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', minWidth: 0 }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              background: 'linear-gradient(135deg, #38bdf8, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#070b14',
              flexShrink: 0,
            }}
          >
            {initials}
          </div>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: '0.82rem',
                fontWeight: 600,
                color: '#f1f5f9',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {student?.fullName || 'Security Analyst'}
            </div>
            <div style={{ fontSize: '0.7rem', color: '#64748b' }}>SOC Analyst Trainee</div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          title="Sign out"
          style={{
            padding: '0.4rem',
            borderRadius: '7px',
            background: 'rgba(148, 163, 184, 0.08)',
            border: '1px solid rgba(148, 163, 184, 0.14)',
            color: '#94a3b8',
            cursor: 'pointer',
            display: 'inline-flex',
          }}
        >
          <LogOut size={14} />
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#060a15', color: '#f1f5f9' }}>
      {/* Desktop Fixed Sidebar */}
      <aside
        className="inv-desktop-sidebar"
        style={{
          width: '256px',
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          height: '100vh',
        }}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            display: 'flex',
          }}
        >
          <div style={{ width: '264px', height: '100%', zIndex: 51 }}>{sidebarContent}</div>
          <div
            onClick={() => setMobileOpen(false)}
            style={{ flex: 1, background: 'rgba(2, 6, 23, 0.72)', backdropFilter: 'blur(4px)' }}
          />
        </div>
      )}

      {/* Main Content */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {/* Top Command Bar */}
        <header
          style={{
            height: '56px',
            padding: '0 1.25rem',
            borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
            background: 'rgba(7, 13, 28, 0.85)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 30,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              type="button"
              className="inv-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                padding: '0.4rem',
                borderRadius: '8px',
                background: 'rgba(56, 189, 248, 0.1)',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                color: '#38bdf8',
                cursor: 'pointer',
                display: 'inline-flex',
              }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            <div style={{ fontSize: '0.82rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ color: '#38bdf8', fontWeight: 600 }}>SOC Command</span>
              <span>/</span>
              <span style={{ color: '#e2e8f0', fontWeight: 600 }}>
                {caseId
                  ? pathname.endsWith('/report')
                    ? `${caseId} Report`
                    : `Case ${caseId}`
                  : 'Investigations'}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.74rem', color: '#10b981', fontWeight: 600 }}>
            <Radio size={13} /> LIVE TELEMETRY
          </div>
        </header>

        <main style={{ flex: 1, padding: '1.5rem', maxWidth: '1280px', width: '100%', margin: '0 auto' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
