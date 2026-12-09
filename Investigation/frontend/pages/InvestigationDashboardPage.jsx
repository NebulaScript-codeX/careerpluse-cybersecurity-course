import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  Search,
  Play,
  RotateCcw,
  FileText,
  CheckCircle2,
  Clock,
  Activity,
  Award,
} from 'lucide-react';
import toast from 'react-hot-toast';
import InvestigationLayout from '../layouts/InvestigationLayout.jsx';
import { investigationApi } from '../services/investigationApi.js';

const SEVERITY_COLORS = {
  Critical: '#ef4444',
  High: '#f97316',
  Medium: '#eab308',
  Low: '#38bdf8',
};

const STATUS_LABELS = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
};

export default function InvestigationDashboardPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [cases, setCases] = useState([]);
  const [recent, setRecent] = useState([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const data = await investigationApi.getDashboard();
        if (!mounted) return;
        setStats(data.stats);
        setCases(data.cases || []);
        setRecent(data.recentInvestigations || []);
      } catch (err) {
        toast.error(err.response?.data?.error || 'Failed to load investigation dashboard');
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredCases = useMemo(() => {
    return cases.filter((c) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.caseId.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q);
      const matchesDiff = difficultyFilter === 'ALL' || c.difficulty === difficultyFilter;
      const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;
      return matchesQuery && matchesDiff && matchesStatus;
    });
  }, [cases, searchQuery, difficultyFilter, statusFilter]);

  const handleOpenCase = async (caseItem) => {
    try {
      if (caseItem.status !== 'completed') {
        await investigationApi.startOrResumeCase(caseItem.caseId);
      }
      navigate(`/course/investigations/${caseItem.caseId}`);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Could not open case');
    }
  };

  return (
    <InvestigationLayout>
      <div style={{ marginBottom: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
          <ShieldAlert size={24} color="var(--accent-cyan)" />
          <h1 style={{ fontSize: '1.65rem', fontWeight: 700 }}>
            SOC Investigation Center
          </h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
          Investigate simulated cyber incidents, analyze logs &amp; evidence, and submit your verdict.
        </p>
      </div>

      {loading ? (
        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Loading investigation cases from database...
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            <StatCard label="Total Cases" value={stats?.totalCases ?? 0} icon={<ShieldAlert size={18} color="#38bdf8" />} />
            <StatCard label="Active Investigations" value={stats?.activeInvestigations ?? 0} icon={<Activity size={18} color="#f59e0b" />} />
            <StatCard label="Completed" value={stats?.completedInvestigations ?? 0} icon={<CheckCircle2 size={18} color="#10b981" />} />
            <StatCard label="Pending Cases" value={stats?.pendingCases ?? 0} icon={<Clock size={18} color="#94a3b8" />} />
            <StatCard label="Success Rate" value={`${stats?.successRate ?? 0}%`} icon={<Award size={18} color="#a855f7" />} />
          </div>

          {/* Student Progress Bar */}
          <div
            style={{
              padding: '1rem 1.25rem',
              borderRadius: '12px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              marginBottom: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
              <span style={{ fontWeight: 600 }}>Overall Investigation Progress</span>
              <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>
                {stats?.completedInvestigations ?? 0} / {stats?.totalCases ?? 0} Cases ({stats?.progressPercentage ?? 0}%)
              </span>
            </div>
            <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(148, 163, 184, 0.15)', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${stats?.progressPercentage ?? 0}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #38bdf8, #10b981)',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
          </div>

          {/* Search & Filters */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '1.25rem',
              alignItems: 'center',
            }}
          >
            <div style={{ position: 'relative', flex: '1 1 260px' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Case ID, title, or category..."
                style={{
                  width: '100%',
                  padding: '0.6rem 0.75rem 0.6rem 2.25rem',
                  borderRadius: '8px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '0.88rem',
                }}
              />
            </div>

            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              style={{
                padding: '0.6rem 0.85rem',
                borderRadius: '8px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.88rem',
              }}
            >
              <option value="ALL">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                padding: '0.6rem 0.85rem',
                borderRadius: '8px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.88rem',
              }}
            >
              <option value="ALL">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {/* Case List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            {filteredCases.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', background: 'var(--bg-card)', borderRadius: '12px', color: 'var(--text-secondary)' }}>
                No investigation cases match your filters.
              </div>
            ) : (
              filteredCases.map((c) => (
                <div
                  key={c.caseId}
                  style={{
                    padding: '1.35rem',
                    borderRadius: '14px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div style={{ maxWidth: '720px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem', fontSize: '0.76rem', marginBottom: '0.45rem' }}>
                      <span style={{ padding: '0.15rem 0.5rem', borderRadius: '6px', background: 'rgba(56, 189, 248, 0.12)', color: '#38bdf8', fontWeight: 700 }}>
                        {c.caseId}
                      </span>
                      <span style={{ padding: '0.15rem 0.5rem', borderRadius: '6px', background: 'rgba(148, 163, 184, 0.12)', color: 'var(--text-secondary)' }}>
                        {c.category}
                      </span>
                      <span style={{ color: SEVERITY_COLORS[c.severity] || '#38bdf8', fontWeight: 700 }}>
                        {c.severity} Severity
                      </span>
                      <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{c.difficulty}</span>
                      <span style={{ color: c.status === 'completed' ? '#10b981' : c.status === 'in_progress' ? '#f59e0b' : 'var(--text-muted)', fontWeight: 600 }}>
                        • {STATUS_LABELS[c.status] || c.status}
                        {c.status === 'completed' && c.score !== null ? ` (${c.score}/100)` : ''}
                      </span>
                    </div>
                    <h2 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '0.3rem' }}>{c.title}</h2>
                    <p style={{ fontSize: '0.87rem', color: 'var(--text-secondary)' }}>{c.description}</p>
                  </div>

                  <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                    {c.status === 'completed' ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleOpenCase(c)}
                          className="btn btn-secondary"
                          style={{ padding: '0.55rem 1rem', fontSize: '0.83rem', borderRadius: '9px' }}
                        >
                          <FileText size={14} /> Review Case
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(`/course/investigations/${c.caseId}/report`)}
                          className="btn landing-cta-amber"
                          style={{ padding: '0.55rem 1rem', fontSize: '0.83rem', borderRadius: '9px' }}
                        >
                          <Award size={14} /> View Report
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleOpenCase(c)}
                        className="btn landing-cta-amber"
                        style={{ padding: '0.6rem 1.15rem', fontSize: '0.84rem', borderRadius: '9px' }}
                      >
                        {c.status === 'in_progress' ? (
                          <>
                            <RotateCcw size={14} /> Resume Investigation
                          </>
                        ) : (
                          <>
                            <Play size={14} /> Start Investigation
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Recent Investigations History */}
          {recent.length > 0 && (
            <div
              style={{
                padding: '1.25rem',
                borderRadius: '14px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.85rem' }}>
                Recent Investigation Activity
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {recent.map((r) => (
                  <div
                    key={r.caseId}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.6rem 0.85rem',
                      borderRadius: '8px',
                      background: 'rgba(15, 23, 42, 0.5)',
                      fontSize: '0.84rem',
                    }}
                  >
                    <div>
                      <strong style={{ color: '#38bdf8', marginRight: '0.5rem' }}>{r.caseId}</strong>
                      <span>{r.title}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ color: r.status === 'completed' ? '#10b981' : '#f59e0b' }}>
                        {STATUS_LABELS[r.status]}
                      </span>
                      {r.score !== null && <span style={{ fontWeight: 700 }}>{r.score}/100</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </InvestigationLayout>
  );
}

function StatCard({ label, value, icon }) {
  return (
    <div
      style={{
        padding: '1rem 1.15rem',
        borderRadius: '12px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.35rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{label}</span>
        {icon}
      </div>
      <div style={{ fontSize: '1.45rem', fontWeight: 700 }}>{value}</div>
    </div>
  );
}
