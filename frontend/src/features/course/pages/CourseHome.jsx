import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Lock, CheckCircle2, Zap } from 'lucide-react';
import { courseService } from '../courseService.js';
import { useProgressStore } from '../../../store/progressStore.js';

export default function CourseHome() {
  const { courseId = 'cybersecurity' } = useParams();
  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);

  const courseProgress = useProgressStore((s) =>
    s.getCourseProgress(courseId)
  );

  useEffect(() => {
    courseService.getCourse(courseId).then(setCourse);
    courseService.getSyllabus(courseId).then(setModules);
  }, [courseId]);

  if (!course) {
    return (
      <div className="container" style={{ padding: '3rem 1.25rem' }}>
        Loading course...
      </div>
    );
  }

  const completedLessons = Object.values(courseProgress.lessons).filter(
    (l) => l.lessonCompleted
  ).length;
  const totalAvailableLessons = modules.reduce(
    (sum, m) => sum + (m.isAvailable ? m.lessonCount : 0),
    0
  );
  const overallPercent =
    totalAvailableLessons > 0
      ? Math.round((completedLessons / totalAvailableLessons) * 100)
      : 0;

  const continueModuleId = courseProgress.currentLesson?.moduleId || '01';
  const continueLessonId = courseProgress.currentLesson?.lessonId || '01';

  return (
    <main className="container" style={{ padding: '2.5rem 1.25rem 4rem' }}>
      {/* Course Header */}
      <section className="card" style={{ marginBottom: '2rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '1.5rem',
          }}
        >
          <div style={{ flex: '1 1 420px' }}>
            <span className="badge" style={{ marginBottom: '0.75rem' }}>
              {course.level}
            </span>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem' }}>
              {course.title}
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              {course.overview}
            </p>
            <Link
              to={`/courses/${courseId}/module/${continueModuleId}/lesson/${continueLessonId}`}
              className="btn btn-primary"
            >
              Continue Learning
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Progress & Stats */}
          <div
            style={{
              flex: '0 1 300px',
              background: 'var(--bg-elevated)',
              padding: '1.25rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.5rem',
                fontSize: '0.9rem',
              }}
            >
              <span style={{ color: 'var(--text-secondary)' }}>
                Overall Progress
              </span>
              <strong>{overallPercent}%</strong>
            </div>
            <div className="progress-track" style={{ marginBottom: '1rem' }}>
              <div
                className="progress-fill"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
              }}
            >
              <span>
                {completedLessons} / {totalAvailableLessons} active lessons
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--accent-cyan)' }}>
                <Zap size={14} /> {courseProgress.xp} XP
              </span>
            </div>
          </div>
        </div>

        {/* Learning Path */}
        <div
          style={{
            marginTop: '1.75rem',
            paddingTop: '1.25rem',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.6rem',
          }}
        >
          <span
            style={{
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              marginRight: '0.5rem',
            }}
          >
            Learning Path:
          </span>
          {course.learningPath.map((stage, idx) => (
            <div
              key={stage}
              style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}
            >
              <span className="badge">{stage}</span>
              {idx < course.learningPath.length - 1 && (
                <span style={{ color: 'var(--text-muted)' }}>→</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 24 Modules Grid */}
      <section>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '1.25rem' }}>
          Course Curriculum ({modules.length} Modules)
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem',
          }}
        >
          {modules.map((mod) => {
            const modCompletedCount = Object.values(courseProgress.lessons).filter(
              (l) => l.moduleId === mod.id && l.lessonCompleted
            ).length;
            const isModDone =
              mod.isAvailable &&
              mod.lessonCount > 0 &&
              modCompletedCount >= mod.lessonCount;

            return (
              <div
                key={mod.id}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: mod.isAvailable ? 1 : 0.68,
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.75rem',
                    }}
                  >
                    <span className="badge">Module {mod.number}</span>
                    {isModDone ? (
                      <span className="badge badge-success">
                        <CheckCircle2 size={12} /> Completed
                      </span>
                    ) : !mod.isAvailable ? (
                      <span className="badge badge-muted">
                        <Lock size={12} /> Coming Soon
                      </span>
                    ) : null}
                  </div>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                    {mod.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '1rem',
                    }}
                  >
                    {mod.description}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                      marginBottom: '0.9rem',
                    }}
                  >
                    <span>{mod.estimatedTime}</span>
                    <span>{mod.xp} XP</span>
                  </div>
                  {mod.isAvailable ? (
                    <Link
                      to={`/courses/${courseId}/module/${mod.id}`}
                      className="btn btn-primary"
                      style={{ width: '100%' }}
                    >
                      <BookOpen size={16} />
                      Open Module
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      disabled
                      style={{ width: '100%' }}
                    >
                      <Lock size={15} />
                      Locked
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
