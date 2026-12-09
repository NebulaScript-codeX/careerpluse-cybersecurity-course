import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FolderGit2,
  Search,
  Play,
  RotateCcw,
  Award,
  Clock,
  Briefcase,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PortalLayout from '../../../frontend/src/features/portal/components/PortalLayout.jsx';
import { projectsApi } from '../services/projectsApi.js';

const DIFF_COLORS = {
  Beginner: '#10b981',
  Intermediate: '#f59e0b',
  Advanced: '#ef4444',
};

export default function ProjectsHubPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');
  const [difficulty, setDifficulty] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const data = await projectsApi.getHub();
        if (!mounted) return;
        setStats(data.stats);
        setProjects(data.projects || []);
      } catch (err) {
        toast.error(err.response?.data?.error || 'Failed to load projects');
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const categories = useMemo(
    () => ['ALL', ...new Set(projects.map((p) => p.category))],
    [projects]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.projectId.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      const matchesCat = category === 'ALL' || p.category === category;
      const matchesDiff = difficulty === 'ALL' || p.difficulty === difficulty;
      const matchesStatus = statusFilter === 'ALL' || p.studentStatus === statusFilter;
      return matchesQ && matchesCat && matchesDiff && matchesStatus;
    });
  }, [projects, search, category, difficulty, statusFilter]);

  return (
    <PortalLayout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '0.3rem' }}>
            Cybersecurity Project Hub
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            Execute industry-grade security projects, collect evidence, and build your portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/course/projects/portfolio')}
          className="btn btn-secondary"
          style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
        >
          <Briefcase size={15} /> My Project Portfolio
        </button>
      </div>

      {loading ? (
        <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>Loading projects...</div>
      ) : (
        <>
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))', gap: '0.85rem', marginBottom: '1.5rem' }}>
            <StatCard label="Available Projects" value={stats?.totalAvailable ?? 0} />
            <StatCard label="Started" value={stats?.started ?? 0} color="#38bdf8" />
            <StatCard label="Submitted" value={stats?.submitted ?? 0} color="#f59e0b" />
            <StatCard label="Approved" value={stats?.approved ?? 0} color="#10b981" />
            <StatCard label="Project XP" value={`${stats?.totalXp ?? 0} XP`} color="#a855f7" />
          </div>

          {/* Search & Filters */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '1.35rem' }}>
            <div style={{ position: 'relative', flex: '1 1 240px' }}>
              <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects..."
                style={selectStyle({ width: '100%', paddingLeft: '2rem' })}
              />
            </div>

            <select value={category} onChange={(e) => setCategory(e.target.value)} style={selectStyle()}>
              {categories.map((c) => (
                <option key={c} value={c}>{c === 'ALL' ? 'All Categories' : c}</option>
              ))}
            </select>

            <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} style={selectStyle()}>
              <option value="ALL">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={selectStyle()}>
              <option value="ALL">All Statuses</option>
              <option value="not_started">Not Started</option>
              <option value="in_progress">In Progress</option>
              <option value="submitted">Submitted</option>
              <option value="approved">Approved</option>
            </select>
          </div>

          {/* Project Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '1.1rem' }}>
            {filtered.map((p) => (
              <div
                key={p.projectId}
                style={{
                  padding: '1.3rem',
                  borderRadius: '14px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '0.85rem',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', marginBottom: '0.4rem' }}>
                    <span style={{ color: 'var(--accent-cyan)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      <FolderGit2 size={13} /> {p.projectId} • {p.category}
                    </span>
                    <span style={{ color: DIFF_COLORS[p.difficulty] || '#38bdf8', fontWeight: 700 }}>{p.difficulty}</span>
                  </div>

                  <h2 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '0.35rem' }}>{p.title}</h2>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '0.65rem' }}>{p.description}</p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Clock size={12} /> {p.estimatedHours}h
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#f59e0b' }}>
                      <Award size={12} /> +{p.xpReward} XP
                    </span>
                    {p.studentStatus !== 'not_started' && (
                      <span style={{ color: '#10b981', fontWeight: 600 }}>
                        • {p.progressPct}% tasks ({p.studentStatus.replace('_', ' ')})
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(`/course/projects/${p.projectId}`)}
                  className="btn landing-cta-amber"
                  style={{ padding: '0.55rem 1rem', fontSize: '0.84rem', borderRadius: '9px' }}
                >
                  {p.studentStatus === 'not_started' ? (
                    <>
                      <Play size={14} /> Open Project
                    </>
                  ) : (
                    <>
                      <RotateCcw size={14} /> Continue Workspace
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </PortalLayout>
  );
}

function StatCard({ label, value, color = 'var(--text-primary)' }) {
  return (
    <div style={{ padding: '0.9rem 1rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>{label}</div>
      <div style={{ fontSize: '1.3rem', fontWeight: 700, color }}>{value}</div>
    </div>
  );
}

function selectStyle(extra = {}) {
  return {
    padding: '0.55rem 0.75rem',
    borderRadius: '8px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-subtle)',
    color: 'var(--text-primary)',
    fontSize: '0.84rem',
    ...extra,
  };
}
