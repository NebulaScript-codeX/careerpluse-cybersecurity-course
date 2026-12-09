import { Link } from 'react-router-dom';
import {
  X,
  Clock,
  Zap,
  BookOpen,
  Lock,
  CheckCircle2,
  Play,
  RotateCcw,
} from 'lucide-react';

export default function ModuleInfoPanel({
  node,
  completedLessons = [],
  onClose,
}) {
  if (!node) return null;

  const totalLessons = node.lessons?.length || 1;
  const doneCount = (node.lessons || []).filter((l) =>
    completedLessons.includes(l.id)
  ).length;
  const pct = totalLessons > 0 ? Math.round((doneCount / totalLessons) * 100) : 0;

  const firstLessonId = node.lessons?.[0]?.id || `cs-m${node.pad}-l01`;
  const targetUrl = `/course/module/${node.pad}/lesson/${firstLessonId}`;

  return (
    <aside
      style={{
        width: '330px',
        maxWidth: '100%',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-strong)',
        borderRadius: '16px',
        padding: '1.35rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '1rem',
        overflowY: 'auto',
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.6rem',
          }}
        >
          <span
            style={{
              fontSize: '0.74rem',
              fontFamily: 'monospace',
              fontWeight: 700,
              color: node.districtColor,
            }}
          >
            MODULE {node.pad} • {node.districtName}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close module panel"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              display: 'flex',
            }}
          >
            <X size={16} />
          </button>
        </div>

        <h2 style={{ fontSize: '1.18rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          {node.title}
        </h2>
        <p
          style={{
            fontSize: '0.85rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.55,
            marginBottom: '1rem',
          }}
        >
          {node.description}
        </p>

        {/* Stats */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.6rem',
            padding: '0.85rem',
            borderRadius: '10px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.78rem',
            marginBottom: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <BookOpen size={13} color="var(--accent-cyan)" />
            <span>
              {doneCount}/{totalLessons} Lessons
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Clock size={13} color="var(--text-muted)" />
            <span>{node.estimatedTime}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Zap size={13} color="#f59e0b" />
            <span>{node.xp} XP</span>
          </div>
          <div>
            <span>Level: </span>
            <strong>{node.level}</strong>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ marginBottom: '1rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.76rem',
              color: 'var(--text-muted)',
              marginBottom: '0.3rem',
            }}
          >
            <span>Completion</span>
            <span>{pct}%</span>
          </div>
          <div
            style={{
              height: '6px',
              borderRadius: '999px',
              background: 'var(--bg-secondary)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                height: '100%',
                background: node.districtColor,
              }}
            />
          </div>
        </div>

        {node.status === 'locked' && (
          <div
            style={{
              padding: '0.75rem',
              borderRadius: '10px',
              background: 'rgba(71, 85, 105, 0.16)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
            }}
          >
            <strong>Unlock Requirement:</strong> Complete earlier modules in the
            curriculum to unlock {node.title}.
          </div>
        )}
      </div>

      {/* Primary Action */}
      <div>
        {node.status === 'locked' ? (
          <button
            type="button"
            disabled
            className="btn btn-secondary"
            style={{ width: '100%', borderRadius: '10px' }}
          >
            <Lock size={15} /> Locked
          </button>
        ) : node.status === 'completed' ? (
          <Link
            to={targetUrl}
            className="btn btn-secondary"
            style={{ width: '100%', borderRadius: '10px' }}
          >
            <RotateCcw size={15} /> Review Module
          </Link>
        ) : node.status === 'current' ? (
          <Link
            to={targetUrl}
            className="btn landing-cta-amber"
            style={{ width: '100%', borderRadius: '10px' }}
          >
            <Play size={15} /> Continue Learning
          </Link>
        ) : (
          <Link
            to={targetUrl}
            className="btn landing-cta-amber"
            style={{ width: '100%', borderRadius: '10px' }}
          >
            <CheckCircle2 size={15} /> Start Module
          </Link>
        )}
      </div>
    </aside>
  );
}
