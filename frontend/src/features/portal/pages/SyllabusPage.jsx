import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  BookOpen,
  Clock,
  Zap,
  Search,
  Play,
  Award,
  Briefcase,
  Lock,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PortalLayout from '../components/PortalLayout.jsx';
import { useAuthStore } from '../../../store/authStore.js';
import { apiClient } from '../../../lib/api/client.js';
import { cybersecurityModules } from '../../../data/courses/cybersecurity/index.js';
import { ILLUSTRATED_DISTRICTS } from '../../../data/portal/illustratedMapData.js';

export default function SyllabusPage() {
  const navigate = useNavigate();
  const { enrollment } = useAuthStore();
  const [certStatus, setCertStatus] = useState({
    loading: true,
    eligible: false,
    hasProfileName: false,
    studentName: '',
    certificate: null,
  });
  const [claimingCert, setClaimingCert] = useState(false);

  useEffect(() => {
    let active = true;
    apiClient
      .get('/certificates/status?courseId=cybersecurity')
      .then(({ data }) => {
        if (active) setCertStatus({ loading: false, ...data });
      })
      .catch(() => {
        if (active) setCertStatus((prev) => ({ ...prev, loading: false }));
      });
    return () => {
      active = false;
    };
  }, []);

  const handleClaimCertificate = async () => {
    setClaimingCert(true);
    try {
      const { data } = await apiClient.post('/certificates/claim', { courseId: 'cybersecurity' });
      setCertStatus((prev) => ({ ...prev, certificate: data.certificate }));
      toast.success('Certificate claimed! Opening certificate view...');
      navigate('/course/complete');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Could not claim certificate');
    } finally {
      setClaimingCert(false);
    }
  };
  const completedLessons = enrollment?.learningProgress?.completedLessons || [];

  const [openModule, setOpenModule] = useState('cybersecurity-module-01');
  const [query, setQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState('all');

  const totalLessons = useMemo(
    () => cybersecurityModules.reduce((sum, m) => sum + m.lessons.length, 0),
    []
  );
  const overallPct =
    totalLessons > 0
      ? Math.round((completedLessons.length / totalLessons) * 100)
      : 0;

  // Find first incomplete lesson for "Continue Where You Left Off"
  const continueTarget = useMemo(() => {
    for (const mod of cybersecurityModules) {
      const pad = String(mod.moduleNumber).padStart(2, '0');
      for (const l of mod.lessons) {
        if (!completedLessons.includes(l.id)) {
          return `/course/module/${pad}/lesson/${l.id}`;
        }
      }
    }
    return '/course/module/01/lesson/cs-m01-l01';
  }, [completedLessons]);

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cybersecurityModules.filter((mod) => {
      if (districtFilter !== 'all') {
        const dist = ILLUSTRATED_DISTRICTS.find((d) => d.id === Number(districtFilter));
        if (dist && (mod.moduleNumber < dist.range[0] || mod.moduleNumber > dist.range[1])) {
          return false;
        }
      }
      if (!q) return true;
      if (
        mod.title.toLowerCase().includes(q) ||
        mod.description.toLowerCase().includes(q)
      ) {
        return true;
      }
      return mod.lessons.some(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          (l.topicTitle && l.topicTitle.toLowerCase().includes(q)) ||
          (l.subtopicTitle && l.subtopicTitle.toLowerCase().includes(q))
      );
    });
  }, [query, districtFilter]);

  return (
    <PortalLayout>
      {/* 1. Syllabus Header – Learning Journey */}
      <section
        style={{
          padding: '1.75rem',
          borderRadius: '18px',
          background:
            'linear-gradient(135deg, rgba(245, 158, 11, 0.08), var(--bg-card) 55%, rgba(99, 102, 241, 0.08))',
          border: '1px solid var(--border-strong)',
          marginBottom: '1.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          alignItems: 'center',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '0.76rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: 'var(--accent-cyan)',
              marginBottom: '0.35rem',
            }}
          >
            24-Module Curriculum Syllabus
          </div>
          <h1 style={{ fontSize: '1.7rem', fontWeight: 800, marginBottom: '0.4rem' }}>
            Learning Journey
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Your complete roadmap from cybersecurity fundamentals to advanced
            security expertise.
          </p>
        </div>

        <div
          style={{
            padding: '1.15rem 1.25rem',
            borderRadius: '14px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.84rem',
              marginBottom: '0.45rem',
            }}
          >
            <span style={{ color: 'var(--text-secondary)' }}>
              <strong>{completedLessons.length}</strong> / {totalLessons} lessons
            </span>
            <strong style={{ color: 'var(--accent-cyan)' }}>{overallPct}%</strong>
          </div>

          <div
            style={{
              height: '7px',
              borderRadius: '999px',
              background: 'var(--bg-card)',
              overflow: 'hidden',
              marginBottom: '1rem',
            }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${overallPct}%` }}
              transition={{ duration: 0.5 }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #f59e0b, #6366f1)',
              }}
            />
          </div>

          <Link
            to={continueTarget}
            className="btn landing-cta-amber"
            style={{ width: '100%', borderRadius: '10px', padding: '0.68rem 1rem', fontSize: '0.88rem' }}
          >
            <Play size={14} /> Continue Where You Left Off
          </Link>
        </div>
      </section>

      {/* 2. Search & District Filters */}
      <section
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.85rem',
          marginBottom: '1.35rem',
        }}
      >
        <div style={{ position: 'relative', flex: '1 1 280px', maxWidth: '420px' }}>
          <Search
            size={15}
            color="var(--text-muted)"
            style={{
              position: 'absolute',
              left: '0.85rem',
              top: '50%',
              transform: 'translateY(-50%)',
            }}
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules, topics, subtopics or lessons..."
            style={{
              width: '100%',
              padding: '0.62rem 0.9rem 0.62rem 2.35rem',
              borderRadius: '10px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontSize: '0.88rem',
              outline: 'none',
            }}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          <button
            type="button"
            onClick={() => setDistrictFilter('all')}
            className={districtFilter === 'all' ? 'btn landing-cta-amber' : 'btn btn-secondary'}
            style={{ padding: '0.4rem 0.75rem', fontSize: '0.78rem', borderRadius: '999px' }}
          >
            All Districts
          </button>
          {ILLUSTRATED_DISTRICTS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDistrictFilter(String(d.id))}
              className={districtFilter === String(d.id) ? 'btn landing-cta-amber' : 'btn btn-secondary'}
              style={{ padding: '0.4rem 0.75rem', fontSize: '0.78rem', borderRadius: '999px' }}
            >
              D0{d.id}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Expandable Module Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {filteredModules.map((mod) => {
          const pad = String(mod.moduleNumber).padStart(2, '0');
          const isOpen = openModule === mod.id;
          const doneCount = mod.lessons.filter((l) =>
            completedLessons.includes(l.id)
          ).length;
          const pct =
            mod.lessons.length > 0
              ? Math.round((doneCount / mod.lessons.length) * 100)
              : 0;

          return (
            <div
              key={mod.id}
              style={{
                borderRadius: '14px',
                background: 'var(--bg-card)',
                border: `1px solid ${isOpen ? 'var(--border-strong)' : 'var(--border-subtle)'}`,
                overflow: 'hidden',
              }}
            >
              <button
                type="button"
                onClick={() => setOpenModule(isOpen ? null : mod.id)}
                style={{
                  width: '100%',
                  padding: '1.15rem 1.35rem',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  textAlign: 'left',
                }}
              >
                <div style={{ flex: '1 1 280px' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '0.6rem',
                      fontSize: '0.74rem',
                      marginBottom: '0.3rem',
                    }}
                  >
                    <span style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                      MODULE {pad}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>• {mod.level}</span>
                    <span style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Clock size={12} /> {mod.estimatedTime}
                    </span>
                    <span style={{ color: '#f59e0b', display: 'inline-flex', alignItems: 'center', gap: '0.2rem', fontWeight: 600 }}>
                      <Zap size={12} /> {mod.xp} XP
                    </span>
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                    {mod.title}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {mod.isCompletionMilestone ? (
                    <span
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        padding: '0.3rem 0.75rem',
                        borderRadius: '999px',
                        background: certStatus.eligible
                          ? 'rgba(16, 185, 129, 0.14)'
                          : 'rgba(56, 189, 248, 0.12)',
                        color: certStatus.eligible ? '#34d399' : '#38bdf8',
                        border: `1px solid ${certStatus.eligible ? 'rgba(16, 185, 129, 0.35)' : 'rgba(56, 189, 248, 0.3)'}`,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Course Completion Milestone
                    </span>
                  ) : (
                    <div style={{ width: '130px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                        <span>{doneCount}/{mod.lessons.length} lessons</span>
                        <strong style={{ color: pct === 100 ? '#10b981' : 'var(--text-primary)' }}>{pct}%</strong>
                      </div>
                      <div style={{ height: '5px', borderRadius: '999px', background: 'var(--bg-secondary)', overflow: 'hidden' }}>
                        <div style={{ width: `${pct}%`, height: '100%', background: pct === 100 ? '#10b981' : 'linear-gradient(90deg, #f59e0b, #6366f1)' }} />
                      </div>
                    </div>
                  )}
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div
                      style={{
                        padding: '0 1.35rem 1.35rem',
                        borderTop: '1px solid var(--border-subtle)',
                      }}
                    >
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '0.9rem 0' }}>
                        {mod.description}
                      </p>

                      {mod.isCompletionMilestone ? (
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                            gap: '1rem',
                            marginTop: '0.5rem',
                          }}
                        >
                          {/* A. Claim Your Certificate */}
                          <div
                            style={{
                              padding: '1.25rem',
                              borderRadius: '12px',
                              background: 'var(--bg-elevated)',
                              border: `1px solid ${certStatus.eligible ? 'rgba(16, 185, 129, 0.4)' : 'var(--border-subtle)'}`,
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              gap: '1rem',
                            }}
                          >
                            <div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                                <Award size={18} style={{ color: certStatus.eligible ? '#10b981' : 'var(--text-muted)' }} />
                                Claim Your Certificate
                              </div>
                              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                                {certStatus.certificate
                                  ? `Issued to ${certStatus.certificate.studentName} (${certStatus.certificate.certificateId}).`
                                  : certStatus.eligible
                                    ? certStatus.hasProfileName
                                      ? `Ready to issue for ${certStatus.studentName}.`
                                      : 'Complete your profile name before claiming your certificate.'
                                    : 'Complete all required modules (M01–M23) to unlock your verified Certificate of Completion.'}
                              </p>
                            </div>

                            {certStatus.certificate ? (
                              <button
                                type="button"
                                onClick={() => navigate('/course/complete')}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: '0.5rem',
                                  padding: '0.65rem 1rem',
                                  borderRadius: '8px',
                                  border: 'none',
                                  background: 'linear-gradient(135deg, #10b981, #059669)',
                                  color: '#fff',
                                  fontWeight: 600,
                                  cursor: 'pointer',
                                }}
                              >
                                <Award size={16} />
                                View &amp; Download Certificate (PDF)
                              </button>
                            ) : certStatus.eligible && !certStatus.hasProfileName ? (
                              <button
                                type="button"
                                onClick={() => navigate('/course/profile')}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: '0.5rem',
                                  padding: '0.65rem 1rem',
                                  borderRadius: '8px',
                                  border: 'none',
                                  background: '#f59e0b',
                                  color: '#111827',
                                  fontWeight: 600,
                                  cursor: 'pointer',
                                }}
                              >
                                Complete Profile Name
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={!certStatus.eligible || claimingCert || certStatus.loading}
                                onClick={handleClaimCertificate}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: '0.5rem',
                                  padding: '0.65rem 1rem',
                                  borderRadius: '8px',
                                  border: 'none',
                                  background: certStatus.eligible
                                    ? 'linear-gradient(135deg, #10b981, #059669)'
                                    : 'var(--bg-secondary)',
                                  color: certStatus.eligible ? '#fff' : 'var(--text-muted)',
                                  fontWeight: 600,
                                  cursor: certStatus.eligible ? 'pointer' : 'not-allowed',
                                  opacity: certStatus.eligible ? 1 : 0.75,
                                }}
                              >
                                {certStatus.eligible ? <Award size={16} /> : <Lock size={15} />}
                                {claimingCert ? 'Claiming...' : 'Claim Your Certificate'}
                              </button>
                            )}
                          </div>

                          {/* B. Explore Career Kit */}
                          <div
                            style={{
                              padding: '1.25rem',
                              borderRadius: '12px',
                              background: 'var(--bg-elevated)',
                              border: '1px solid rgba(56, 189, 248, 0.35)',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              gap: '1rem',
                            }}
                          >
                            <div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                                <Briefcase size={18} style={{ color: '#38bdf8' }} />
                                Explore Career Kit
                              </div>
                              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                                Access certification roadmaps, cybersecurity career paths, resume builder,
                                mock interviews, and job tracker anytime.
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => navigate('/course/career-kit')}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                padding: '0.65rem 1rem',
                                borderRadius: '8px',
                                border: 'none',
                                background: 'linear-gradient(135deg, #2563eb, #0ea5e9)',
                                color: '#fff',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              <Briefcase size={16} />
                              Explore Career Kit
                            </button>
                          </div>
                        </div>
                      ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {mod.lessons.map((lesson) => {
                          const isDone = completedLessons.includes(lesson.id);
                          return (
                            <Link
                              key={lesson.id}
                              to={`/course/module/${pad}/lesson/${lesson.id}`}
                              style={{
                                padding: '0.75rem 1rem',
                                borderRadius: '10px',
                                background: 'var(--bg-secondary)',
                                border: '1px solid var(--border-subtle)',
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '0.75rem',
                              }}
                            >
                              <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.9rem', fontWeight: 600 }}>
                                  {isDone ? (
                                    <CheckCircle2 size={15} color="#10b981" />
                                  ) : (
                                    <BookOpen size={15} color="var(--accent-cyan)" />
                                  )}
                                  <span>
                                    Lesson {lesson.lessonNumber}: {lesson.title}
                                  </span>
                                </div>
                                {lesson.topicTitle && (
                                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.2rem', paddingLeft: '1.45rem' }}>
                                    {lesson.topicTitle}
                                    {lesson.subtopicTitle ? ` → ${lesson.subtopicTitle}` : ''}
                                  </div>
                                )}
                              </div>

                              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-cyan)' }}>
                                {isDone ? 'Review' : 'Start Lesson'} →
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </PortalLayout>
  );
}
