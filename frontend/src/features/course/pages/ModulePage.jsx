import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Zap, Circle } from 'lucide-react';
import { courseService } from '../courseService.js';
import { useProgressStore } from '../../../store/progressStore.js';

export default function ModulePage() {
  const { courseId = 'cybersecurity', moduleId = '01' } = useParams();
  const [mod, setMod] = useState(null);
  const [lessons, setLessons] = useState([]);

  const getLessonProgress = useProgressStore((s) => s.getLessonProgress);

  useEffect(() => {
    courseService.getModule(courseId, moduleId).then(setMod);
    courseService.getModuleLessons(courseId, moduleId).then(setLessons);
  }, [courseId, moduleId]);

  if (!mod) {
    return (
      <div className="container" style={{ padding: '3rem 1.25rem' }}>
        Loading module...
      </div>
    );
  }

  const completedCount = lessons.filter(
    (l) => getLessonProgress(courseId, moduleId, l.id).lessonCompleted
  ).length;
  const percent =
    lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;

  return (
    <main className="container" style={{ padding: '2.5rem 1.25rem 4rem', maxWidth: '900px' }}>
      <Link
        to={`/courses/${courseId}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          color: 'var(--text-secondary)',
          fontSize: '0.9rem',
          marginBottom: '1.25rem',
        }}
      >
        <ArrowLeft size={16} /> Back to Course Home
      </Link>

      {/* Module Header */}
      <section className="card" style={{ marginBottom: '2rem' }}>
        <span className="badge" style={{ marginBottom: '0.75rem' }}>
          Module {mod.number}
        </span>
        <h1 style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: '0.6rem' }}>
          {mod.title}
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          {mod.description}
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.88rem',
            marginBottom: '0.45rem',
          }}
        >
          <span style={{ color: 'var(--text-secondary)' }}>
            Module Progress ({completedCount}/{lessons.length} lessons)
          </span>
          <strong>{percent}%</strong>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
      </section>

      {/* Lessons List */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Lessons</h2>
        {lessons.map((lesson) => {
          const progress = getLessonProgress(courseId, moduleId, lesson.id);
          const statusLabel = progress.lessonCompleted
            ? 'Completed'
            : progress.read
              ? 'Read'
              : 'Not Started';

          return (
            <div
              key={lesson.id}
              className="card"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <div style={{ flex: '1 1 320px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    marginBottom: '0.35rem',
                  }}
                >
                  {progress.lessonCompleted ? (
                    <CheckCircle2 size={18} color="#10b981" />
                  ) : (
                    <Circle size={18} color="#64748b" />
                  )}
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Lesson {lesson.id}
                  </span>
                  <span
                    className={`badge ${progress.lessonCompleted ? 'badge-success' : 'badge-muted'}`}
                  >
                    {statusLabel}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                  {lesson.title}
                </h3>
                <div
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    marginTop: '0.45rem',
                    fontSize: '0.82rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={13} /> {lesson.estimatedTime}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Zap size={13} /> {lesson.xp} XP
                  </span>
                </div>
              </div>

              <Link
                to={`/courses/${courseId}/module/${moduleId}/lesson/${lesson.id}`}
                className="btn btn-primary"
              >
                {progress.lessonCompleted ? 'Review' : 'Start Lesson'}
                <ArrowRight size={16} />
              </Link>
            </div>
          );
        })}
      </section>
    </main>
  );
}
