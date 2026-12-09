import { Link, useParams, useNavigate } from 'react-router-dom';
import { Zap, LogOut, User } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';
import { useProgressStore } from '../../store/progressStore.js';
import { useAuthStore } from '../../store/authStore.js';

export default function Navbar() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const activeCourseId = courseId || 'cybersecurity';
  const courseProgress = useProgressStore((s) =>
    s.getCourseProgress(activeCourseId)
  );
  const { student, enrolled, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        backdropFilter: 'blur(12px)',
        background: 'rgba(7, 11, 20, 0.85)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div
        className="container"
        style={{
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center' }}>
          <BrandLogo />
        </Link>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {enrolled && (
            <Link
              to={`/courses/${activeCourseId}`}
              style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}
            >
              Course Home
            </Link>
          )}
          {student && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.86rem',
                color: 'var(--text-primary)',
                fontWeight: 500,
              }}
            >
              <User size={14} color="var(--accent-cyan)" />
              {student.fullName}
            </span>
          )}
          {enrolled && (
            <div className="badge">
              <Zap size={14} />
              <span>{courseProgress.xp} XP</span>
            </div>
          )}
          {student && (
            <button
              type="button"
              onClick={handleLogout}
              className="btn btn-secondary"
              style={{
                padding: '0.4rem 0.75rem',
                fontSize: '0.82rem',
                borderRadius: '8px',
              }}
            >
              <LogOut size={14} />
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
