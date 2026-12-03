import { Link, useParams } from 'react-router-dom';
import { Zap } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';
import { useProgressStore } from '../../store/progressStore.js';

export default function Navbar() {
  const { courseId } = useParams();
  const activeCourseId = courseId || 'cybersecurity';
  const courseProgress = useProgressStore((s) =>
    s.getCourseProgress(activeCourseId)
  );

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
          <Link
            to={`/courses/${activeCourseId}`}
            style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}
          >
            Course Home
          </Link>
          <div className="badge">
            <Zap size={14} />
            <span>{courseProgress.xp} XP</span>
          </div>
        </nav>
      </div>
    </header>
  );
}
