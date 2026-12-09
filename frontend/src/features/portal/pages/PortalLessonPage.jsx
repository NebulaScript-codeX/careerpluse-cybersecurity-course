import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Zap,
  AlertCircle,
  Info,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PortalLayout from '../components/PortalLayout.jsx';
import { cybersecurityModules } from '../../../data/courses/cybersecurity/index.js';
import { studentApi } from '../../../lib/api/studentApi.js';
import { useAuthStore } from '../../../store/authStore.js';
import CourseNavigatorSidebar from '../components/lesson/CourseNavigatorSidebar.jsx';
import LessonSlideshow from '../components/lesson/LessonSlideshow.jsx';
import M01L1Content from '../components/lesson/M01L1Content.jsx';
import M01L2Content from '../components/lesson/M01L2Content.jsx';
import { M01_L2_SLIDES } from '../components/lesson/M01L2Slides.js';
import M01L3Content from '../components/lesson/M01L3Content.jsx';
import { M01_L3_SLIDES } from '../components/lesson/M01L3Slides.js';
import M01L4Content from '../components/lesson/M01L4Content.jsx';
import { M01_L4_SLIDES } from '../components/lesson/M01L4Slides.js';
import M01L5Content from '../components/lesson/M01L5Content.jsx';
import { M01_L5_SLIDES } from '../components/lesson/M01L5Slides.js';
import MongoLessonContent from '../components/lesson/MongoLessonContent.jsx';
import LessonAssessmentEngine from '../components/lesson/LessonAssessmentEngine.jsx';
import LessonCompletionModal from '../components/lesson/LessonCompletionModal.jsx';
import '../components/lesson/m01l1.css';

export default function PortalLessonPage() {
  const { moduleId = '01', lessonId = 'cs-m01-l01' } = useParams();
  const navigate = useNavigate();
  const { enrollment, setEnrollment } = useAuthStore();

  const [answers, setAnswers] = useState({});
  const [completing, setCompleting] = useState(false);
  const [m01Stage, setM01Stage] = useState('slideshow'); // 'slideshow' | 'lesson' | 'assessment'
  const [completionModalData, setCompletionModalData] = useState(null);
  const [mongoLessonData, setMongoLessonData] = useState(null);
  const [mongoLessonLoading, setMongoLessonLoading] = useState(false);

  const modIdx = cybersecurityModules.findIndex(
    (m) => String(m.moduleNumber).padStart(2, '0') === moduleId
  );
  const mod = cybersecurityModules[modIdx >= 0 ? modIdx : 0];
  const nextModule =
    modIdx >= 0 && modIdx < cybersecurityModules.length - 1
      ? cybersecurityModules[modIdx + 1]
      : null;
  const nextModuleId = nextModule
    ? String(nextModule.moduleNumber).padStart(2, '0')
    : null;
  const nextModuleFirstLesson = nextModule?.lessons?.[0] || null;

  const lessonIdx = mod.lessons.findIndex((l) => l.id === lessonId);
  const lesson = mod.lessons[lessonIdx >= 0 ? lessonIdx : 0];
  const prevLesson = lessonIdx > 0 ? mod.lessons[lessonIdx - 1] : null;
  const nextLesson =
    lessonIdx >= 0 && lessonIdx < mod.lessons.length - 1
      ? mod.lessons[lessonIdx + 1]
      : null;
  const isFinalModule =
    modIdx === cybersecurityModules.length - 1 && !nextLesson;

  const completedLessons = enrollment?.learningProgress?.completedLessons || [];
  const isCompleted = completedLessons.includes(lesson.id);
  const isMongoLesson =
    lesson.id === 'cs-m02-l01' ||
    lesson.id === 'cs-m02-l02' ||
    lesson.id === 'cs-m02-l03' ||
    lesson.id === 'cs-m02-l04' ||
    lesson.id === 'cs-m02-l05' ||
    lesson.id === 'cs-m03-l01' ||
    lesson.id === 'cs-m03-l02' ||
    lesson.id === 'cs-m03-l03' ||
    lesson.id === 'cs-m03-l04' ||
    lesson.id === 'cs-m04-l01' ||
    lesson.id === 'cs-m04-l02' ||
    lesson.id === 'cs-m04-l03' ||
    lesson.id === 'cs-m04-l04' ||
    /^cs-m(0[5-9]|1[0-9]|2[0-4])-l0[1-4]$/.test(lesson.id);
  const isInteractiveLesson =
    lesson.id === 'cs-m01-l01' ||
    lesson.id === 'cs-m01-l02' ||
    lesson.id === 'cs-m01-l03' ||
    lesson.id === 'cs-m01-l04' ||
    lesson.id === 'cs-m01-l05' ||
    isMongoLesson;
  const prerequisiteLessonIds =
    lesson.id === 'cs-m03-l01'
      ? ['cs-m02-l05']
      : lesson.id === 'cs-m02-l05'
      ? ['cs-m02-l04']
      : lesson.id === 'cs-m02-l04'
      ? ['cs-m02-l03']
      : lesson.id === 'cs-m02-l03'
      ? ['cs-m02-l02']
      : lesson.id === 'cs-m02-l02'
      ? ['cs-m02-l01']
      : lesson.id === 'cs-m02-l01'
      ? ['cs-m01-l01', 'cs-m01-l02', 'cs-m01-l03', 'cs-m01-l04', 'cs-m01-l05']
      : lesson.id === 'cs-m01-l02'
      ? ['cs-m01-l01']
      : lesson.id === 'cs-m01-l03'
      ? ['cs-m01-l02']
      : lesson.id === 'cs-m01-l04'
      ? ['cs-m01-l03']
      : lesson.id === 'cs-m01-l05'
      ? ['cs-m01-l04']
      : [];
  const missingPrerequisiteIds = prerequisiteLessonIds.filter(
    (id) => !completedLessons.includes(id)
  );
  const prerequisiteLessonId = missingPrerequisiteIds[0] || null;
  const isPrerequisiteLocked = false;

  useEffect(() => {
    setAnswers({});
    setCompletionModalData(null);
    setM01Stage('slideshow');
    setMongoLessonData(null);
    if (isMongoLesson) {
      setMongoLessonLoading(true);
      studentApi
        .getLessonContent(lesson.id)
        .then((res) => {
          setMongoLessonData(res?.lesson || null);
        })
        .catch(() => {})
        .finally(() => {
          setMongoLessonLoading(false);
        });
    } else {
      setMongoLessonLoading(false);
    }
    studentApi
      .visitLesson({
        courseId: 'cybersecurity',
        moduleId,
        lessonId: lesson.id,
      })
      .then((res) => {
        if (enrollment) {
          setEnrollment({ ...enrollment, learningProgress: res.progress });
        }
      })
      .catch(() => {});
  }, [moduleId, lesson.id]);

  const handleAssessmentPassed = (quizResult) => {
    if (quizResult?.progress && enrollment) {
      setEnrollment({ ...enrollment, learningProgress: quizResult.progress });
    }
    if (quizResult?.isFirstCompletion) {
      setCompletionModalData({
        xpEarned: quizResult?.xpEarned ?? 150,
        totalXp:
          quizResult?.progress?.totalXp ??
          enrollment?.learningProgress?.totalXp ??
          150,
        currentLevel: quizResult?.currentLevel || 'Cyber Initiate',
        scorePercent: quizResult?.scorePercent ?? null,
        earnedPoints: quizResult?.earnedPoints ?? null,
        totalPoints: quizResult?.totalPoints ?? null,
        alreadyCompleted: false,
      });
    }
  };

  const handleComplete = async () => {
    setCompleting(true);
    try {
      const res = await studentApi.completeLesson({
        courseId: 'cybersecurity',
        moduleId,
        lessonId: lesson.id,
        xpEarned: lesson.xp || 150,
        minutesSpent: 20,
      });
      if (enrollment) {
        setEnrollment({ ...enrollment, learningProgress: res.progress });
      }
      toast.success(
        isCompleted
          ? 'Lesson already completed!'
          : `Lesson completed! +${lesson.xp || 150} XP earned.`
      );
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to save progress.');
    } finally {
      setCompleting(false);
    }
  };

  if (isInteractiveLesson) {
    const lessonXp = lesson.xp || (lesson.id === 'cs-m01-l02' ? 175 : 150);
    const lessonDuration =
      lesson.estimatedTime ||
      (lesson.id === 'cs-m03-l03' ||
      lesson.id === 'cs-m03-l04' ||
      lesson.id.startsWith('cs-m04-') ||
      /^cs-m(0[5-9]|1[0-9]|2[0-4])-/.test(lesson.id)
        ? '75–100 min'
        : lesson.id === 'cs-m03-l01' || lesson.id === 'cs-m03-l02'
        ? '90–120 min'
        : lesson.id === 'cs-m02-l05'
        ? '95–120 min'
        : lesson.id === 'cs-m02-l04'
        ? '90–120 min'
        : lesson.id === 'cs-m02-l03'
        ? '85–115 min'
        : lesson.id === 'cs-m02-l02'
        ? '80–110 min'
        : lesson.id === 'cs-m02-l01'
        ? '75–100 min'
        : lesson.id === 'cs-m01-l03' ||
          lesson.id === 'cs-m01-l04' ||
          lesson.id === 'cs-m01-l05'
        ? '90–120 min'
        : lesson.id === 'cs-m01-l02'
        ? '30 min'
        : '20 min');
    const lessonNumPadded = String(lesson.lessonNumber || 1).padStart(2, '0');
    const lessonSlides = isMongoLesson
      ? mongoLessonData?.slides
      : lesson.id === 'cs-m01-l05'
      ? M01_L5_SLIDES
      : lesson.id === 'cs-m01-l04'
      ? M01_L4_SLIDES
      : lesson.id === 'cs-m01-l03'
      ? M01_L3_SLIDES
      : lesson.id === 'cs-m01-l02'
      ? M01_L2_SLIDES
      : undefined;

    return (
      <div className="cp-lesson-shell">
        <CourseNavigatorSidebar
          modules={cybersecurityModules}
          activeModuleId={moduleId}
          activeLessonId={lesson.id}
          completedLessons={completedLessons}
        />

        <div className="cp-lesson-main-wrap">
          <header className="cp-lesson-topbar">
            <div className="cp-topbar-left">
              <Link to="/course/syllabus" className="cp-back-link">
                <ArrowLeft size={14} />
                Back to Journey
              </Link>
              <div className="cp-topbar-meta">
                Module {moduleId} · Lesson {lessonNumPadded} · ~{lessonDuration} ·{' '}
                <span className="cp-xp-highlight">+{lessonXp} XP</span>
              </div>
            </div>

              <div className="cp-stage-tabs">
                <button
                  type="button"
                  onClick={() => setM01Stage('slideshow')}
                  className={`cp-stage-tab ${
                    m01Stage === 'slideshow' ? 'cp-stage-tab--active' : ''
                  }`}
                >
                  1. Intro Briefing
                </button>
                <button
                  type="button"
                  onClick={() => setM01Stage('lesson')}
                  className={`cp-stage-tab ${
                    m01Stage === 'lesson' ? 'cp-stage-tab--active' : ''
                  }`}
                >
                  2. Detailed Lesson
                </button>
                <button
                  type="button"
                  onClick={() => setM01Stage('assessment')}
                  className={`cp-stage-tab ${
                    m01Stage === 'assessment' ? 'cp-stage-tab--active' : ''
                  }`}
                >
                  3. Assessment {isCompleted ? '✓' : ''}
                </button>
              </div>
          </header>

          <main className="cp-lesson-content">
            <div className="cp-lesson-hero">
              <div>
                <p className="cp-eyebrow">
                  Module {moduleId}: {mod.title}
                </p>
                <h1 className="cp-h1">{lesson.title}</h1>
              </div>
              {isCompleted && (
                <span className="cp-badge cp-badge--emerald">
                  <CheckCircle2 size={15} />
                  Completed
                </span>
              )}
            </div>

              <>
                {m01Stage === 'slideshow' &&
                  (isMongoLesson && (mongoLessonLoading || !lessonSlides?.length) ? (
                    <div className="cp-card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary, #94a3b8)' }}>
                      Loading lesson briefing...
                    </div>
                  ) : (
                    <LessonSlideshow
                      key={lesson.id}
                      slides={lessonSlides}
                      lessonTitle={lesson.title}
                      onBeginLesson={() => setM01Stage('lesson')}
                    />
                  ))}

                {m01Stage === 'lesson' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {isMongoLesson ? (
                      <MongoLessonContent
                        lessonData={mongoLessonData}
                        moduleNumber={moduleId}
                      />
                    ) : lesson.id === 'cs-m01-l05' ? (
                      <M01L5Content />
                    ) : lesson.id === 'cs-m01-l04' ? (
                      <M01L4Content />
                    ) : lesson.id === 'cs-m01-l03' ? (
                      <M01L3Content />
                    ) : lesson.id === 'cs-m01-l02' ? (
                      <M01L2Content />
                    ) : (
                      <M01L1Content />
                    )}

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        onClick={() => setM01Stage('assessment')}
                        className="cp-btn-primary"
                      >
                        <CheckCircle2 size={16} />
                        Proceed to Assessment →
                      </button>
                    </div>
                  </div>
                )}

                {m01Stage === 'assessment' && (
                  <LessonAssessmentEngine
                    lessonId={lesson.id}
                    isCompleted={isCompleted}
                    isPrerequisiteLocked={isPrerequisiteLocked}
                    prerequisiteLabel={
                      lesson.id === 'cs-m03-l01'
                        ? 'M02 L5'
                        : lesson.id === 'cs-m02-l05'
                        ? 'M02 L4'
                        : lesson.id === 'cs-m02-l04'
                        ? 'M02 L3'
                        : lesson.id === 'cs-m02-l03'
                        ? 'M02 L2'
                        : lesson.id === 'cs-m02-l02'
                        ? 'M02 L1'
                        : lesson.id === 'cs-m02-l01'
                        ? 'Module 01 (M01 L1–L5)'
                        : prerequisiteLessonId === 'cs-m01-l04'
                        ? 'M01 L4'
                        : prerequisiteLessonId === 'cs-m01-l03'
                        ? 'M01 L3'
                        : prerequisiteLessonId === 'cs-m01-l02'
                        ? 'M01 L2'
                        : 'M01 L1'
                    }
                    onPassed={handleAssessmentPassed}
                    onContinueNext={
                      nextLesson
                        ? () => navigate(`/course/module/${moduleId}/lesson/${nextLesson.id}`)
                        : nextModule && nextModuleFirstLesson
                        ? () =>
                            navigate(
                              `/course/module/${nextModuleId}/lesson/${nextModuleFirstLesson.id}`
                            )
                        : null
                    }
                  />
                )}
              </>
          </main>
        </div>

        <LessonCompletionModal
          open={Boolean(completionModalData)}
          lessonTitle={lesson.title}
          moduleId={moduleId}
          xpEarned={completionModalData?.xpEarned ?? lessonXp}
          totalXp={completionModalData?.totalXp ?? lessonXp}
          currentLevel={completionModalData?.currentLevel || 'Cyber Initiate'}
          scorePercent={completionModalData?.scorePercent ?? null}
          earnedPoints={completionModalData?.earnedPoints ?? null}
          totalPoints={completionModalData?.totalPoints ?? null}
          alreadyCompleted={Boolean(completionModalData?.alreadyCompleted)}
          nextLesson={nextLesson}
          nextModule={nextModule}
          isFinalModule={isFinalModule}
          onNextLesson={
            nextLesson
              ? () => {
                  setCompletionModalData(null);
                  navigate(`/course/module/${moduleId}/lesson/${nextLesson.id}`);
                }
              : null
          }
          onNextModule={
            nextModule && nextModuleFirstLesson
              ? () => {
                  setCompletionModalData(null);
                  navigate(
                    `/course/module/${nextModuleId}/lesson/${nextModuleFirstLesson.id}`
                  );
                }
              : null
          }
          onCourseComplete={() => {
            setCompletionModalData(null);
            navigate('/course/journey');
          }}
          onViewResult={() => {
            setCompletionModalData(null);
            setM01Stage('assessment');
          }}
          onClose={() => setCompletionModalData(null)}
        />
      </div>
    );
  }

  return (
    <PortalLayout>
      <div style={{ maxWidth: '860px', margin: '0 auto' }}>
        {/* Breadcrumb */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.25rem',
            fontSize: '0.84rem',
          }}
        >
          <Link
            to="/course/syllabus"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: 'var(--text-secondary)',
            }}
          >
            <ArrowLeft size={15} />
            Back to Journey
          </Link>
          <span style={{ color: 'var(--text-muted)' }}>
            Module {moduleId} • Lesson {lesson.lessonNumber}
          </span>
        </div>

        {/* Lesson Header */}
        <div
          style={{
            padding: '1.75rem',
            borderRadius: '16px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            marginBottom: '1.5rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.85rem',
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              marginBottom: '0.6rem',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Clock size={14} /> {lesson.estimatedTime}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: '#f59e0b' }}>
              <Zap size={14} /> {lesson.xp} XP
            </span>
            {isCompleted && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: '#10b981', fontWeight: 600 }}>
                <CheckCircle2 size={14} /> Completed
              </span>
            )}
          </div>
          <h1 style={{ fontSize: '1.55rem', fontWeight: 700, lineHeight: 1.3 }}>
            {lesson.title}
          </h1>
          {lesson.objectives?.length > 0 && (
            <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
                Learning Objectives
              </div>
              <ul style={{ paddingLeft: '1.2rem', fontSize: '0.86rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {lesson.objectives.map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Lesson Sections */}
        <div
          style={{
            padding: '1.75rem',
            borderRadius: '16px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            marginBottom: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.15rem',
          }}
        >
          {lesson.sections.map((sec) => {
            if (sec.type === 'heading') {
              return (
                <h2 key={sec.id} style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '0.5rem' }}>
                  {sec.title}
                </h2>
              );
            }
            if (sec.type === 'subheading') {
              return (
                <h3 key={sec.id} style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                  {sec.title}
                </h3>
              );
            }
            if (sec.type === 'paragraph') {
              return (
                <p key={sec.id} style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  {sec.content}
                </p>
              );
            }
            if (sec.type === 'callout') {
              const isWarn = sec.variant === 'warning';
              return (
                <div
                  key={sec.id}
                  style={{
                    padding: '1rem 1.15rem',
                    borderRadius: '12px',
                    background: isWarn ? 'rgba(245, 158, 11, 0.1)' : 'rgba(99, 102, 241, 0.1)',
                    border: `1px solid ${isWarn ? 'rgba(245, 158, 11, 0.3)' : 'rgba(99, 102, 241, 0.3)'}`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, marginBottom: '0.3rem', fontSize: '0.9rem' }}>
                    {isWarn ? <AlertCircle size={16} color="#f59e0b" /> : <Info size={16} color="#818cf8" />}
                    <span>{sec.title}</span>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{sec.content}</p>
                </div>
              );
            }
            if (sec.type === 'list') {
              const Tag = sec.style === 'numbered' ? 'ol' : 'ul';
              return (
                <Tag key={sec.id} style={{ paddingLeft: '1.35rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.45rem', lineHeight: 1.6 }}>
                  {sec.items.map((it, i) => (
                    <li key={i}>{it}</li>
                  ))}
                </Tag>
              );
            }
            if (sec.type === 'table') {
              return (
                <div key={sec.id} style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
                    <thead>
                      <tr>
                        {sec.columns.map((col) => (
                          <th key={col} style={{ textAlign: 'left', padding: '0.65rem 0.85rem', borderBottom: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}>
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            if (sec.type === 'code' || sec.type === 'diagram') {
              return (
                <pre
                  key={sec.id}
                  style={{
                    padding: '1rem',
                    borderRadius: '10px',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-subtle)',
                    overflowX: 'auto',
                    fontSize: '0.82rem',
                    fontFamily: 'monospace',
                    color: '#e2e8f0',
                  }}
                >
                  <code>{sec.code || sec.content}</code>
                </pre>
              );
            }
            return null;
          })}
        </div>

        {/* Related Practical Lab */}
        {lesson.lab && (
          <div
            style={{
              padding: '1.35rem',
              borderRadius: '14px',
              background: 'rgba(99, 102, 241, 0.08)',
              border: '1px solid rgba(99, 102, 241, 0.28)',
              marginBottom: '1.5rem',
            }}
          >
            <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
              Hands-On Lab • Tool: {lesson.lab.tool}
            </div>
            <h3 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: '0.3rem' }}>
              {lesson.lab.title}
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              {lesson.lab.description}
            </p>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <strong>Deliverable:</strong> {lesson.lab.deliverable}
            </div>
          </div>
        )}

        {/* Key Takeaways */}
        {lesson.keyTakeaways?.length > 0 && (
          <div
            style={{
              padding: '1.4rem',
              borderRadius: '14px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              marginBottom: '1.5rem',
            }}
          >
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              Key Takeaways
            </h3>
            <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.9rem' }}>
              {lesson.keyTakeaways.map((kt, i) => (
                <li key={i}>{kt}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Knowledge Checkpoint */}
        {lesson.task?.questions?.length > 0 && (
          <div
            style={{
              padding: '1.5rem',
              borderRadius: '14px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-strong)',
              marginBottom: '1.5rem',
            }}
          >
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.35rem' }}>
              {lesson.task.title}
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              {lesson.task.description}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {lesson.task.questions.map((q) => {
                const chosen = answers[q.id];
                return (
                  <div key={q.id}>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem', marginBottom: '0.5rem' }}>
                      {q.question}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {q.options.map((opt, oIdx) => {
                        const isSelected = chosen === oIdx;
                        const isCorrect = oIdx === q.correctAnswer;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                            style={{
                              textAlign: 'left',
                              padding: '0.6rem 0.9rem',
                              borderRadius: '9px',
                              background: isSelected
                                ? isCorrect
                                  ? 'rgba(16, 185, 129, 0.14)'
                                  : 'rgba(244, 63, 94, 0.14)'
                                : 'var(--bg-secondary)',
                              border: `1px solid ${
                                isSelected
                                  ? isCorrect
                                    ? '#10b981'
                                    : '#f43f5e'
                                  : 'var(--border-subtle)'
                              }`,
                              color: 'var(--text-primary)',
                              fontSize: '0.86rem',
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Completion & Navigation Footer */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <button
            type="button"
            disabled={!prevLesson}
            onClick={() =>
              prevLesson && navigate(`/course/module/${moduleId}/lesson/${prevLesson.id}`)
            }
            className="btn btn-secondary"
          >
            <ArrowLeft size={15} />
            Previous
          </button>

          <button
            type="button"
            onClick={handleComplete}
            disabled={completing}
            className="btn landing-cta-amber"
          >
            <CheckCircle2 size={16} />
            {isCompleted ? 'Completed' : completing ? 'Saving...' : 'Mark as Read & Complete'}
          </button>

          <button
            type="button"
            disabled={!nextLesson}
            onClick={() =>
              nextLesson && navigate(`/course/module/${moduleId}/lesson/${nextLesson.id}`)
            }
            className="btn btn-secondary"
          >
            Next
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </PortalLayout>
  );
}
