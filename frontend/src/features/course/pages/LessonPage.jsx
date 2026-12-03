import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  BookOpen,
  Terminal,
  Lightbulb,
  AlertTriangle,
  Zap,
} from 'lucide-react';
import { courseService } from '../courseService.js';
import { useProgressStore } from '../../../store/progressStore.js';

export default function LessonPage() {
  const { courseId = 'cybersecurity', moduleId = '01', lessonId = '01' } =
    useParams();
  const navigate = useNavigate();

  const [mod, setMod] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [lesson, setLesson] = useState(null);
  const [viewMode, setViewMode] = useState('read'); // 'read' | 'task'
  const [selectedOption, setSelectedOption] = useState(null);
  const [taskError, setTaskError] = useState('');

  const progress = useProgressStore((s) =>
    s.getLessonProgress(courseId, moduleId, lessonId)
  );
  const markAsRead = useProgressStore((s) => s.markAsRead);
  const startTask = useProgressStore((s) => s.startTask);
  const completeTask = useProgressStore((s) => s.completeTask);
  const completeLesson = useProgressStore((s) => s.completeLesson);
  const getLessonProgress = useProgressStore((s) => s.getLessonProgress);

  useEffect(() => {
    courseService.getModule(courseId, moduleId).then(setMod);
    courseService.getModuleLessons(courseId, moduleId).then(setLessons);
    courseService.getLesson(courseId, moduleId, lessonId).then((data) => {
      setLesson(data);
      setViewMode('read');
      setSelectedOption(null);
      setTaskError('');
    });
  }, [courseId, moduleId, lessonId]);

  if (!lesson || !mod) {
    return (
      <div className="container" style={{ padding: '3rem 1.25rem' }}>
        Loading lesson...
      </div>
    );
  }

  const currentIdx = lessons.findIndex((l) => l.id === lessonId);
  const nextLesson =
    currentIdx >= 0 && currentIdx < lessons.length - 1
      ? lessons[currentIdx + 1]
      : null;

  const handleMarkRead = () => {
    markAsRead(courseId, moduleId, lessonId);
    toast.success('Lesson marked as Read');
  };

  const handleMoveToTask = () => {
    startTask(courseId, moduleId, lessonId);
    setViewMode('task');
  };

  const handleSubmitTask = () => {
    if (selectedOption === null) {
      setTaskError('Please select an answer before submitting.');
      return;
    }
    if (selectedOption !== lesson.task.correctIndex) {
      setTaskError('Not quite right. Review the scenario and try again.');
      return;
    }
    setTaskError('');
    completeTask(courseId, moduleId, lessonId);
    toast.success('Task completed!');
  };

  const handleCompleteLesson = () => {
    completeLesson(courseId, moduleId, lessonId, lesson.xp);
    toast.success(`Lesson Complete! +${lesson.xp} XP`);
  };

  return (
    <div
      className="container"
      style={{
        padding: '2rem 1.25rem 4rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '1.75rem',
        alignItems: 'start',
      }}
    >
      {/* Left Sidebar */}
      <aside
        className="card"
        style={{
          gridColumn: 'span 1',
          maxWidth: '320px',
          width: '100%',
        }}
      >
        <Link
          to={`/courses/${courseId}/module/${moduleId}`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--text-secondary)',
            fontSize: '0.85rem',
            marginBottom: '1rem',
          }}
        >
          <ArrowLeft size={15} /> Back to Module {mod.number}
        </Link>

        <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>
          {mod.title}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {lessons.map((item) => {
            const itemProg = getLessonProgress(courseId, moduleId, item.id);
            const isCurrent = item.id === lessonId;
            return (
              <Link
                key={item.id}
                to={`/courses/${courseId}/module/${moduleId}/lesson/${item.id}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.65rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  background: isCurrent
                    ? 'rgba(34, 211, 238, 0.12)'
                    : 'var(--bg-elevated)',
                  border: isCurrent
                    ? '1px solid var(--border-strong)'
                    : '1px solid transparent',
                  fontSize: '0.88rem',
                }}
              >
                {itemProg.lessonCompleted ? (
                  <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0 }} />
                ) : itemProg.read ? (
                  <BookOpen size={16} color="#22d3ee" style={{ flexShrink: 0 }} />
                ) : (
                  <Circle size={16} color="#64748b" style={{ flexShrink: 0 }} />
                )}
                <span style={{ fontWeight: isCurrent ? 700 : 500 }}>
                  {item.id}. {item.title}
                </span>
              </Link>
            );
          })}
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ gridColumn: 'span 2', minWidth: 0 }}>
        {/* Lesson Header */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '0.75rem',
            }}
          >
            <span className="badge">
              Module {mod.number} • Lesson {lesson.id}
            </span>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span className="badge badge-muted">{lesson.estimatedTime}</span>
              <span className="badge">
                <Zap size={12} /> {lesson.xp} XP
              </span>
            </div>
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800 }}>
            {lesson.title}
          </h1>
        </div>

        {/* Mode Switcher */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <button
            type="button"
            className={`btn ${viewMode === 'read' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setViewMode('read')}
          >
            1. Read Lesson
          </button>
          <button
            type="button"
            className={`btn ${viewMode === 'task' ? 'btn-primary' : 'btn-secondary'}`}
            disabled={!progress.read}
            onClick={() => setViewMode('task')}
          >
            2. Interactive Task
          </button>
        </div>

        {viewMode === 'read' ? (
          <article
            className="card"
            style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}
          >
            {/* Introduction */}
            <section>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Introduction
              </h2>
              <p style={{ color: 'var(--text-secondary)' }}>
                {lesson.introduction}
              </p>
            </section>

            {/* Structured Sections */}
            {lesson.sections.map((sec) => (
              <section
                key={sec.heading}
                style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
              >
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                  {sec.heading}
                </h2>
                <p style={{ color: 'var(--text-secondary)' }}>{sec.content}</p>

                {sec.callout && (
                  <div
                    style={{
                      padding: '1rem',
                      borderRadius: 'var(--radius-sm)',
                      background:
                        sec.callout.type === 'warning'
                          ? 'rgba(245, 158, 11, 0.1)'
                          : 'rgba(34, 211, 238, 0.08)',
                      borderLeft: `3px solid ${
                        sec.callout.type === 'warning' ? '#f59e0b' : '#22d3ee'
                      }`,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontWeight: 700,
                        marginBottom: '0.35rem',
                      }}
                    >
                      {sec.callout.type === 'warning' ? (
                        <AlertTriangle size={16} color="#f59e0b" />
                      ) : (
                        <Lightbulb size={16} color="#22d3ee" />
                      )}
                      {sec.callout.title}
                    </div>
                    <p
                      style={{
                        whiteSpace: 'pre-line',
                        fontSize: '0.92rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {sec.callout.text}
                    </p>
                  </div>
                )}

                {sec.codeBlock && (
                  <div
                    style={{
                      background: '#050811',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        padding: '0.5rem 0.9rem',
                        background: 'var(--bg-elevated)',
                        fontSize: '0.78rem',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                      }}
                    >
                      <Terminal size={13} />
                      {sec.codeBlock.title}
                    </div>
                    <pre
                      style={{
                        padding: '1rem',
                        overflowX: 'auto',
                        fontSize: '0.88rem',
                        color: '#e2e8f0',
                      }}
                    >
                      <code>{sec.codeBlock.code}</code>
                    </pre>
                  </div>
                )}

                {sec.diagram && (
                  <div
                    style={{
                      padding: '1rem',
                      background: 'var(--bg-elevated)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px dashed var(--border-strong)',
                      overflowX: 'auto',
                    }}
                  >
                    <pre
                      style={{
                        fontSize: '0.82rem',
                        color: 'var(--accent-cyan)',
                        fontFamily: 'monospace',
                      }}
                    >
                      {sec.diagram}
                    </pre>
                  </div>
                )}
              </section>
            ))}

            {/* Real-World Example */}
            <section
              style={{
                padding: '1rem',
                background: 'var(--bg-elevated)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                Real-World Example
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                {lesson.realWorldExample}
              </p>
            </section>

            {/* Key Takeaways */}
            <section>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.6rem' }}>
                Key Takeaways
              </h3>
              <ul
                style={{
                  paddingLeft: '1.25rem',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                }}
              >
                {lesson.keyTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            {/* Step 1 Action: Mark as Read -> Move to Task */}
            <div
              style={{
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              {!progress.read ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleMarkRead}
                >
                  ✓ Mark as Read
                </button>
              ) : (
                <>
                  <span className="badge badge-success">✓ Read</span>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleMoveToTask}
                  >
                    Move to Task →
                  </button>
                </>
              )}
            </div>
          </article>
        ) : (
          /* Task Screen */
          <section
            className="card"
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            <span className="badge">{lesson.task.title}</span>
            <p style={{ color: 'var(--text-secondary)' }}>
              {lesson.task.mission}
            </p>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>
              {lesson.task.question}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {lesson.task.options.map((option, idx) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedOption(idx)}
                  disabled={progress.taskCompleted}
                  style={{
                    textAlign: 'left',
                    padding: '0.9rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    background:
                      selectedOption === idx
                        ? 'rgba(34, 211, 238, 0.14)'
                        : 'var(--bg-elevated)',
                    border:
                      selectedOption === idx
                        ? '1px solid var(--accent-cyan)'
                        : '1px solid var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {option}
                </button>
              ))}
            </div>

            {taskError && (
              <p style={{ color: 'var(--accent-rose)', fontSize: '0.9rem' }}>
                {taskError}
              </p>
            )}

            {progress.taskCompleted && (
              <div
                style={{
                  padding: '0.9rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  color: '#a7f3d0',
                  fontSize: '0.92rem',
                }}
              >
                <strong>✓ Task Complete:</strong> {lesson.task.explanation}
              </div>
            )}

            <div
              style={{
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              {!progress.taskCompleted ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSubmitTask}
                >
                  Submit Task
                </button>
              ) : !progress.lessonCompleted ? (
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={handleCompleteLesson}
                >
                  Mark Lesson Complete
                </button>
              ) : (
                <>
                  <span className="badge badge-success">
                    ✓ Lesson Complete (+{lesson.xp} XP)
                  </span>
                  {nextLesson ? (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() =>
                        navigate(
                          `/courses/${courseId}/module/${moduleId}/lesson/${nextLesson.id}`
                        )
                      }
                    >
                      Next Lesson <ArrowRight size={16} />
                    </button>
                  ) : (
                    <Link
                      to={`/courses/${courseId}/module/${moduleId}`}
                      className="btn btn-primary"
                    >
                      Back to Module <ArrowRight size={16} />
                    </Link>
                  )}
                </>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
