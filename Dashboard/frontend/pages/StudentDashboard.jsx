import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Map,
  BookOpen,
  Play,
  Flame,
  Snowflake,
  Terminal,
  Search,
  Flag,
  ArrowUpRight,
  Zap,
  Sparkles,
  Award,
  Check,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PortalLayout from '../../../frontend/src/features/portal/components/PortalLayout.jsx';
import { useAuthStore } from '../../../frontend/src/store/authStore.js';
import { studentApi } from '../../../frontend/src/lib/api/studentApi.js';
import { apiClient } from '../../../frontend/src/lib/api/client.js';
import { cybersecurityModules } from '../../../frontend/src/data/courses/cybersecurity/index.js';
import {
  portalStudentStats,
  dailyQuestData,
  recentActivities,
  achievementsData,
} from '../../../frontend/src/data/portal/portalMockData.js';

function getGreeting() {
  const hr = new Date().getHours();
  if (hr < 12) return 'Good morning';
  if (hr < 17) return 'Good afternoon';
  return 'Good evening';
}

const commitmentConfig = {
  '10 min': { target: '1 / day', xpTarget: 30, lessonsNeeded: 1 },
  '20 min': { target: '2 / day', xpTarget: 50, lessonsNeeded: 2 },
  '40 min': { target: '3 / day', xpTarget: 90, lessonsNeeded: 3 },
};

const paceConfig = {
  Relaxed: { schedule: 'Mon, Tue, Thu, Sat' },
  Steady: { schedule: 'Mon – Thu, Sat' },
  Intensive: { schedule: 'Mon – Sat' },
};

const finishEstMatrix = {
  Relaxed: { '10 min': '~32 wks', '20 min': '~16 wks', '40 min': '~11 wks' },
  Steady: { '10 min': '~26 wks', '20 min': '~13 wks', '40 min': '~9 wks' },
  Intensive: { '10 min': '~22 wks', '20 min': '~11 wks', '40 min': '~8 wks' },
};

const learningStages = [
  { num: '01', title: 'Learn', desc: 'Core Principles & Architecture', active: true },
  { num: '02', title: 'Practice', desc: 'Recon & Hands-on Sandboxes', active: false },
  { num: '03', title: 'Exploit', desc: 'Authorized Ethical Testing', active: false },
  { num: '04', title: 'Defend', desc: 'Cloud, DevSecOps & SOC', active: false },
  { num: '05', title: 'Build', desc: 'Real-World Portfolio Projects', active: false },
  { num: '06', title: 'Certify', desc: 'CareerPluse Mastery & Hiring', active: false },
];

export default function StudentDashboard() {
  const { student, enrollment, setEnrollment } = useAuthStore();
  const progress = enrollment?.learningProgress || {};

  const [commitment, setCommitment] = useState(
    () => progress.studyPlan?.dailyCommitment || '20 min'
  );
  const [pace, setPace] = useState(
    () => progress.studyPlan?.weeklyPace || 'Steady'
  );
  const [questClaimed, setQuestClaimed] = useState(false);
  const [streakFrozen, setStreakFrozen] = useState(false);
  const [summary, setSummary] = useState(null);

  const loadSummary = async () => {
    try {
      const { data } = await apiClient.get('/api/progress/dashboard-summary');
      setSummary(data);
      if (data?.dailyQuest?.claimed) setQuestClaimed(true);
    } catch {
      // non-blocking
    }
  };

  useEffect(() => {
    loadSummary();
  }, []);

  const handlePlanChange = async (nextCommitment, nextPace) => {
    setCommitment(nextCommitment);
    setPace(nextPace);
    try {
      const res = await studentApi.updateStudyPlan({
        courseId: 'cybersecurity',
        dailyCommitment: nextCommitment,
        weeklyPace: nextPace,
      });
      if (enrollment) {
        setEnrollment({ ...enrollment, learningProgress: res.progress });
      }
      toast.success('Study plan saved');
    } catch {
      // keep local state if offline
    }
  };

  const completedLessons = progress.completedLessons || [];
  const completedModules = progress.completedModules || [];
  const currentModuleNum = progress.currentModule || '01';
  const overallProgress = progress.overallProgress ?? 0;

  const currentMod =
    cybersecurityModules.find(
      (m) => String(m.moduleNumber).padStart(2, '0') === currentModuleNum
    ) || cybersecurityModules[0];
  const currentLesson =
    currentMod.lessons.find((l) => l.id === (progress.currentLesson || 'cs-m01-l01')) ||
    currentMod.lessons[0];
  const nextLesson = currentMod.lessons[1] || currentMod.lessons[0];

  const modDone = currentMod.lessons.filter((l) =>
    completedLessons.includes(l.id)
  ).length;
  const modTotal = currentMod.lessons.length;
  const modPct = modTotal > 0 ? Math.round((modDone / modTotal) * 100) : 0;

  const totalLessonsCount = cybersecurityModules.reduce(
    (sum, m) => sum + m.lessons.length,
    0
  );

  const comm = commitmentConfig[commitment];
  const paceInfo = paceConfig[pace];
  const dailyXpEarned = progress.xp ? Math.min(comm.xpTarget, progress.xp) : 0;
  const dailyPct = Math.min(100, Math.round((dailyXpEarned / comm.xpTarget) * 100));
  const ringRadius = 26;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc - (dailyPct / 100) * ringCirc;

  return (
    <PortalLayout>
      {/* Top Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.25rem',
        }}
      >
        <div>
          <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '0.2rem' }}>
            Level {portalStudentStats.level} • {portalStudentStats.rank}
          </div>
          <h1 style={{ fontSize: '1.55rem', fontWeight: 700 }}>
            {getGreeting()}, {student?.fullName || 'Aarav Sharma'}
          </h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          <span>
            <strong>{completedLessons.length}</strong>/{totalLessonsCount} lessons ({overallProgress}%)
          </span>
          <span>•</span>
          <Link to="/course/map" style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>
            World Map →
          </Link>
        </div>
      </div>

      {/* Row 1: Continue Learning (1.35fr) + Daily Streak (0.9fr) */}
      <section
        className="portal-two-col"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.35fr 0.9fr',
          gap: '1.15rem',
          marginBottom: '1.15rem',
        }}
      >
        {/* Continue Learning Card */}
        <div
          style={{
            padding: '1.5rem',
            borderRadius: '16px',
            background:
              'linear-gradient(135deg, rgba(245, 158, 11, 0.08), var(--bg-card) 55%, rgba(99, 102, 241, 0.08))',
            border: '1px solid var(--border-strong)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.15rem',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>
                Up Next • Module {currentModuleNum}
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                ~{currentLesson.estimatedTime} • +{currentLesson.xp} XP
              </span>
            </div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.35rem' }}>
              {currentLesson.title}
            </h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              {currentMod.description}
            </p>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              <span>{currentMod.title}</span>
              <span>{modDone}/{modTotal} ({modPct}%)</span>
            </div>
            <div style={{ height: '6px', borderRadius: '999px', background: 'var(--bg-secondary)', overflow: 'hidden', marginBottom: '1.15rem' }}>
              <div style={{ width: `${Math.max(8, modPct)}%`, height: '100%', background: 'linear-gradient(90deg, #f59e0b, #6366f1)' }} />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link
                to={`/course/module/${currentModuleNum}/lesson/${currentLesson.id}`}
                className="btn landing-cta-amber"
                style={{ borderRadius: '10px', padding: '0.68rem 1.25rem', fontSize: '0.88rem' }}
              >
                <BookOpen size={15} /> Resume Lesson →
              </Link>
              <Link
                to="/course/syllabus"
                className="btn btn-secondary"
                style={{ borderRadius: '10px', padding: '0.68rem 1.15rem', fontSize: '0.88rem' }}
              >
                Browse Syllabus
              </Link>
            </div>
          </div>
        </div>

        {/* Daily Streak Card */}
        <div
          style={{
            padding: '1.5rem',
            borderRadius: '16px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(245, 158, 11, 0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Flame size={20} color="#f59e0b" />
              </div>
              <div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Daily Streak</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                  {portalStudentStats.streak} <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)' }}>consecutive days</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={streakFrozen}
              onClick={() => {
                setStreakFrozen(true);
                toast.success('Streak Freeze activated!');
              }}
              className="btn btn-secondary"
              style={{ padding: '0.35rem 0.65rem', fontSize: '0.74rem', borderRadius: '8px' }}
            >
              <Snowflake size={12} /> Freeze ({streakFrozen ? 0 : portalStudentStats.streakFreezeAvailable})
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.4rem' }}>
            {portalStudentStats.weeklyDays.map((d) => (
              <div
                key={d.day}
                style={{
                  padding: '0.55rem 0.2rem',
                  borderRadius: '9px',
                  textAlign: 'center',
                  background: d.completed ? 'rgba(245, 158, 11, 0.12)' : 'var(--bg-secondary)',
                  border: `1px ${d.isToday ? 'dashed' : 'solid'} ${d.completed || d.isToday ? 'rgba(245, 158, 11, 0.45)' : 'var(--border-subtle)'}`,
                  fontSize: '0.72rem',
                }}
              >
                <div style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{d.isToday ? 'Now' : d.day}</div>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  {d.completed ? (
                    <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#f59e0b', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Check size={11} />
                    </span>
                  ) : (
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)', margin: '6px 0' }} />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              <span>Complete 1 lesson today • Next: 7-day badge</span>
              <span style={{ color: '#f59e0b', fontWeight: 700 }}>{portalStudentStats.streak}/7</span>
            </div>
            <div style={{ height: '5px', borderRadius: '999px', background: 'var(--bg-secondary)', overflow: 'hidden' }}>
              <div style={{ width: `${Math.round((portalStudentStats.streak / 7) * 100)}%`, height: '100%', background: '#f59e0b' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Row 2: 4 Quick Access Cards */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '0.9rem',
          marginBottom: '1.15rem',
        }}
      >
        {[
          { title: 'World Map', stat: `${overallProgress}% explored`, to: '/course/map', icon: Map, color: '#6366f1' },
          { title: 'Practice Labs', stat: '1 / 4 solved', to: '/course/labs', icon: Terminal, color: '#f59e0b' },
          { title: 'Investigations', stat: '1 / 3 closed', to: '/course/investigations', icon: Search, color: '#10b981' },
          { title: 'CTF Arena', stat: '0 / 3 flags', to: '/course/ctf', icon: Flag, color: '#8b5cf6' },
        ].map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.title}
              to={c.to}
              style={{
                padding: '1rem 1.15rem',
                borderRadius: '14px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '9px', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={17} color={c.color} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{c.title}</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{c.stat}</div>
                </div>
              </div>
              <ArrowUpRight size={15} color="var(--text-muted)" />
            </Link>
          );
        })}
      </section>

      {/* Row 3: Daily Goal & Study Plan (1.35fr) + Daily Quest & Quick Review (0.9fr) */}
      <section
        className="portal-two-col"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.35fr 0.9fr',
          gap: '1.15rem',
          marginBottom: '1.15rem',
        }}
      >
        {/* Daily Goal & Study Plan */}
        <div style={{ padding: '1.5rem', borderRadius: '16px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
            <div>
              <h2 style={{ fontSize: '1.08rem', fontWeight: 700 }}>Daily Goal &amp; Study Plan</h2>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {dailyXpEarned} / {comm.xpTarget} XP today • {comm.lessonsNeeded} lessons needed today
              </div>
            </div>
            <svg width="64" height="64" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r={ringRadius} fill="none" stroke="var(--bg-secondary)" strokeWidth="5" />
              <circle cx="32" cy="32" r={ringRadius} fill="none" stroke="#f59e0b" strokeWidth="5" strokeDasharray={ringCirc} strokeDashoffset={ringOffset} strokeLinecap="round" transform="rotate(-90 32 32)" />
              <text x="32" y="34" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700">{dailyPct}%</text>
              <text x="32" y="45" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Today</text>
            </svg>
          </div>

          {/* Commitment & Pace Pills */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.15rem' }}>
            <div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Daily Commitment</div>
              <div style={{ display: 'flex', gap: '0.35rem', padding: '0.25rem', borderRadius: '9px', background: 'var(--bg-secondary)' }}>
                {['10 min', '20 min', '40 min'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handlePlanChange(opt, pace)}
                    className={commitment === opt ? 'landing-cta-amber' : ''}
                    style={{
                      flex: 1,
                      padding: '0.4rem 0.5rem',
                      borderRadius: '7px',
                      border: 'none',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      background: commitment === opt ? undefined : 'transparent',
                      color: commitment === opt ? '#fff' : 'var(--text-secondary)',
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Weekly Pace</div>
              <div style={{ display: 'flex', gap: '0.35rem', padding: '0.25rem', borderRadius: '9px', background: 'var(--bg-secondary)' }}>
                {['Relaxed', 'Steady', 'Intensive'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handlePlanChange(commitment, opt)}
                    className={pace === opt ? 'landing-cta-amber' : ''}
                    style={{
                      flex: 1,
                      padding: '0.4rem 0.5rem',
                      borderRadius: '7px',
                      border: 'none',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      background: pace === opt ? undefined : 'transparent',
                      color: pace === opt ? '#fff' : 'var(--text-secondary)',
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Target / Schedule / Finish Est */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', padding: '0.85rem 0', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', marginBottom: '1rem', fontSize: '0.82rem' }}>
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>Target</div>
              <strong>{comm.target}</strong>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>Schedule</div>
              <strong>{paceInfo.schedule}</strong>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>Finish Est.</div>
              <strong style={{ color: 'var(--accent-cyan)' }}>{finishEstMatrix[pace]?.[commitment] || '~13 wks'}</strong>
            </div>
          </div>

          {/* Today's Checklist */}
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Today&apos;s Checklist</div>
          <div style={{ borderRadius: '10px', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
            {[
              { num: '01', title: currentLesson.title, action: 'Lesson →', to: `/course/module/${currentModuleNum}/lesson/${currentLesson.id}`, isLink: true },
              { num: '02', title: 'Complete 1 Practice Lab', action: '+50 XP', to: '/course/labs', isLink: false },
              { num: '03', title: 'Solve 1 Investigation Case', action: '+45 XP', to: '/course/investigations', isLink: false },
            ].map((row, idx) => (
              <Link
                key={row.num}
                to={row.to}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.65rem 0.9rem',
                  borderBottom: idx < 2 ? '1px solid var(--border-subtle)' : 'none',
                  fontSize: '0.84rem',
                }}
              >
                <span>
                  <span style={{ fontFamily: 'monospace', color: idx === 0 ? '#f59e0b' : idx === 1 ? '#6366f1' : '#10b981', fontWeight: 700, marginRight: '0.65rem' }}>
                    {row.num}
                  </span>
                  {row.title}
                </span>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: row.isLink ? 'var(--text-muted)' : '#f59e0b' }}>
                  {row.action}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Right Column: Daily Quest + Quick Review */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          <div style={{ padding: '1.4rem', borderRadius: '16px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700 }}>
                <Sparkles size={16} color="#f59e0b" /> Daily Quest
              </span>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#f59e0b' }}>+{dailyQuestData.bonusXp} XP</span>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Finish any lesson test, lab, or investigation today to claim your daily bonus XP.
            </p>
            <button
              type="button"
              disabled={questClaimed}
              onClick={() => {
                setQuestClaimed(true);
                toast.success(`+${dailyQuestData.bonusXp} Daily Bonus XP claimed!`);
              }}
              className="btn landing-cta-amber"
              style={{ width: '100%', borderRadius: '10px', padding: '0.65rem' }}
            >
              {questClaimed ? 'Daily Bonus Claimed ✓' : `Claim Daily Bonus (+${dailyQuestData.bonusXp} XP)`}
            </button>
          </div>

          <div style={{ padding: '1.4rem', borderRadius: '16px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', flex: 1 }}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.75rem' }}>Course Progress</h3>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <div>Total Modules: <strong>24</strong></div>
              <div>Completed: <strong>{completedModules.length}</strong> • Pending: <strong>{24 - completedModules.length}</strong></div>
              <div>Current: <strong>Module {currentModuleNum}</strong> ({overallProgress}%)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Row 4: Learning Path • Stage 01 of 06 */}
      <section
        style={{
          padding: '1.5rem',
          borderRadius: '16px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>
            Learning Path • Stage 01 of 06
          </h2>
          <Link to="/course/career-kit" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', color: '#f59e0b', fontWeight: 600 }}>
            <Award size={14} /> Career Kit (Module 24)
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
          {learningStages.map((st) => (
            <div key={st.num}>
              <div style={{ height: '2px', background: st.active ? '#f59e0b' : 'var(--border-subtle)', marginBottom: '0.75rem' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontFamily: 'monospace', marginBottom: '0.25rem' }}>
                <span style={{ color: st.active ? '#f59e0b' : 'var(--text-muted)', fontWeight: 700 }}>{st.num}</span>
                {st.active && <span style={{ color: '#f59e0b', fontWeight: 700 }}>Active</span>}
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: '0.2rem' }}>{st.title}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{st.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Row 5: Recent Activity + Recommended Next + Achievements + Course Progress */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.15rem',
          marginTop: '1.15rem',
        }}
      >
        <div style={{ padding: '1.35rem', borderRadius: '14px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
          <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.85rem' }}>Recent Activity</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {recentActivities.map((act) => (
              <div key={act.id} style={{ fontSize: '0.82rem', display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>{act.title}</span>
                <span style={{ color: '#f59e0b', fontWeight: 600, flexShrink: 0 }}>{act.xp}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: '1.35rem', borderRadius: '14px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
          <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.5rem' }}>Recommended Next</h3>
          <div style={{ fontWeight: 600, fontSize: '0.92rem', marginBottom: '0.3rem' }}>{nextLesson.title}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            Module {currentModuleNum} • {nextLesson.estimatedTime} • Builds on core principles
          </div>
          <Link to={`/course/module/${currentModuleNum}/lesson/${nextLesson.id}`} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.82rem', borderRadius: '8px' }}>
            Start Learning
          </Link>
        </div>

        <div style={{ padding: '1.35rem', borderRadius: '14px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 700 }}>Achievements</h3>
            <Link to="/course/achievements" style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)' }}>View All</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {achievementsData.slice(0, 3).map((ach) => (
              <div key={ach.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: ach.unlocked ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                <Award size={14} color={ach.unlocked ? '#f59e0b' : 'var(--text-muted)'} />
                <span>{ach.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PortalLayout>
  );
}
