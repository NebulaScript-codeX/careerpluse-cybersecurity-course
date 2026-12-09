import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, BookOpen, Clock } from 'lucide-react';
import PortalLayout from '../components/PortalLayout.jsx';
import { useAuthStore } from '../../../store/authStore.js';
import { cybersecurityModules } from '../../../data/courses/cybersecurity/index.js';

export default function LearningJourneyPage() {
  const { enrollment } = useAuthStore();
  const completedLessons = enrollment?.learningProgress?.completedLessons || [];

  return (
    <PortalLayout>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '0.35rem' }}>
          My Learning Journey
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
          Complete 24-module curriculum structured by Module → Lessons → Topics.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {cybersecurityModules.map((mod) => {
          const pad = String(mod.moduleNumber).padStart(2, '0');
          const totalLessons = mod.lessons.length;
          const doneCount = mod.lessons.filter((l) =>
            completedLessons.includes(l.id)
          ).length;
          const percent =
            totalLessons > 0 ? Math.round((doneCount / totalLessons) * 100) : 0;
          const isAvailable = !mod.isPlaceholder;

          return (
            <div
              key={mod.id}
              style={{
                padding: '1.35rem 1.5rem',
                borderRadius: '14px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  marginBottom: '0.75rem',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.76rem',
                      fontFamily: 'monospace',
                      fontWeight: 700,
                      color: 'var(--accent-cyan)',
                    }}
                  >
                    MODULE {pad} • {mod.level}
                  </div>
                  <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                    {mod.title}
                  </h2>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.82rem' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-muted)' }}>
                    <Clock size={14} />
                    {mod.estimatedTime}
                  </span>
                  <span style={{ fontWeight: 700, color: percent === 100 ? '#10b981' : 'var(--text-primary)' }}>
                    {percent}%
                  </span>
                </div>
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                {mod.description}
              </p>

              {/* Lessons List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {mod.lessons.map((lesson) => {
                  const isDone = completedLessons.includes(lesson.id);
                  return (
                    <div
                      key={lesson.id}
                      style={{
                        padding: '0.65rem 0.9rem',
                        borderRadius: '9px',
                        background: 'var(--bg-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        fontSize: '0.86rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        {isDone ? (
                          <CheckCircle2 size={15} color="#10b981" />
                        ) : isAvailable ? (
                          <BookOpen size={15} color="var(--accent-cyan)" />
                        ) : (
                          <Lock size={14} color="var(--text-muted)" />
                        )}
                        <span>
                          Lesson {lesson.lessonNumber}: {lesson.title}
                        </span>
                      </div>

                      {isAvailable ? (
                        <Link
                          to={`/course/module/${pad}/lesson/${lesson.id}`}
                          style={{
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            color: 'var(--accent-cyan)',
                          }}
                        >
                          {isDone ? 'Review' : 'Start'} →
                        </Link>
                      ) : (
                        <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                          Upcoming
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </PortalLayout>
  );
}
