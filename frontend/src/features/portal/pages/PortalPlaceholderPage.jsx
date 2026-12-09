import { Lock, Sparkles, User } from 'lucide-react';
import PortalLayout from '../components/PortalLayout.jsx';
import { useAuthStore } from '../../../store/authStore.js';

export default function PortalPlaceholderPage({
  title,
  description,
  isProfile = false,
  isCareerKit = false,
}) {
  const { student, enrollment } = useAuthStore();
  const overallProgress = enrollment?.learningProgress?.overallProgress ?? 0;
  const isLocked = isCareerKit && overallProgress < 100;

  return (
    <PortalLayout>
      <div
        style={{
          padding: '2rem',
          borderRadius: '16px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.78rem',
            fontWeight: 600,
            color: isLocked ? 'var(--text-muted)' : 'var(--accent-cyan)',
            marginBottom: '0.6rem',
          }}
        >
          {isLocked ? (
            <Lock size={14} />
          ) : isProfile ? (
            <User size={14} />
          ) : (
            <Sparkles size={14} />
          )}
          <span>
            {isLocked
              ? 'LOCKED UNTIL COURSE COMPLETION'
              : isProfile
              ? 'STUDENT PROFILE'
              : 'COMING IN NEXT STAGE'}
          </span>
        </div>

        <h1 style={{ fontSize: '1.55rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          {title}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', maxWidth: '640px' }}>
          {description}
        </p>

        {isProfile && student && (
          <div
            style={{
              marginTop: '1.5rem',
              padding: '1.25rem',
              borderRadius: '12px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '0.85rem',
              fontSize: '0.88rem',
            }}
          >
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Full Name:</span>{' '}
              <strong>{student.fullName}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Student ID:</span>{' '}
              <strong>{student.studentId}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Email:</span>{' '}
              <strong>{student.email}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Qualification:</span>{' '}
              <strong>{student.highestQualification}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>College:</span>{' '}
              <strong>{student.collegeUniversity}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Career Goal:</span>{' '}
              <strong>{student.careerGoals}</strong>
            </div>
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
