import { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, Lock, Search, Flame, Zap, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';
import PortalLayout from '../../../frontend/src/features/portal/components/PortalLayout.jsx';
import { apiClient } from '../../../frontend/src/lib/api/client.js';

const RARITY_COLORS = {
  Common: '#94a3b8',
  Uncommon: '#10b981',
  Rare: '#38bdf8',
  Epic: '#a855f7',
  Legendary: '#f59e0b',
};

export default function AchievementsPage() {
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState(null);
  const [featured, setFeatured] = useState(null);
  const [achievements, setAchievements] = useState([]);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const { data } = await apiClient.get('/api/achievements');
        if (!mounted) return;
        setOverview(data.overview);
        setFeatured(data.featured);
        setAchievements(data.achievements || []);
        for (const nu of data.newlyUnlocked || []) {
          toast.success(`Achievement Unlocked: ${nu.title} (+${nu.xpReward} XP)`, { icon: '🏆' });
        }
      } catch (err) {
        toast.error(err.response?.data?.error || 'Failed to load achievements');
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
    () => ['ALL', ...new Set(achievements.map((a) => a.category))],
    [achievements]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return achievements.filter((a) => {
      const matchesQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      const matchesCat = category === 'ALL' || a.category === category;
      const matchesStatus =
        statusFilter === 'ALL' ||
        (statusFilter === 'unlocked' && a.unlocked) ||
        (statusFilter === 'locked' && !a.unlocked) ||
        (statusFilter === 'in_progress' && !a.unlocked && a.currentProgress > 0);
      return matchesQ && matchesCat && matchesStatus;
    });
  }, [achievements, search, category, statusFilter]);

  return (
    <PortalLayout>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '0.35rem' }}>
          My Achievements
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
          Track your unlocked badges, XP rewards, streaks, and upcoming mastery milestones.
        </p>
      </div>

      {loading ? (
        <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>Loading achievements...</div>
      ) : (
        <>
          {/* Overview Stats */}
          {overview && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.85rem', marginBottom: '1.35rem' }}>
              <StatCard label="Unlocked" value={`${overview.unlockedCount} / ${overview.totalAchievements}`} icon={<Trophy size={16} color="#f59e0b" />} />
              <StatCard label="Completion" value={`${overview.completionPct}%`} icon={<CheckCircle2 size={16} color="#10b981" />} />
              <StatCard label="Total XP" value={`${overview.totalXp} XP`} icon={<Zap size={16} color="#38bdf8" />} />
              <StatCard label="Current Level" value={`Level ${overview.currentLevel}`} icon={<Award size={16} color="#a855f7" />} />
              <StatCard label="Current Streak" value={`${overview.currentStreak}d (Best ${overview.longestStreak}d)`} icon={<Flame size={16} color="#ef4444" />} />
            </div>
          )}

          {/* Featured Achievement */}
          {featured && (
            <div
              style={{
                padding: '1.25rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.12), rgba(56, 189, 248, 0.08))',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                marginBottom: '1.35rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#f59e0b', letterSpacing: '0.06em' }}>
                  FEATURED ACHIEVEMENT • {featured.category.toUpperCase()}
                </div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: '0.2rem' }}>{featured.title}</h2>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{featured.description}</p>
              </div>
              <div style={{ textAlign: 'right', fontSize: '0.82rem' }}>
                <div style={{ color: '#f59e0b', fontWeight: 700 }}>+{featured.xpReward} XP</div>
                <div style={{ color: 'var(--text-muted)' }}>
                  Unlocked {new Date(featured.unlockedAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          )}

          {/* Filters */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <div style={{ position: 'relative', flex: '1 1 220px' }}>
              <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search achievements..."
                style={{
                  width: '100%',
                  padding: '0.5rem 0.75rem 0.5rem 2rem',
                  borderRadius: '8px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '0.84rem',
                }}
              />
            </div>

            <select value={category} onChange={(e) => setCategory(e.target.value)} style={selectStyle}>
              {categories.map((c) => (
                <option key={c} value={c}>{c === 'ALL' ? 'All Categories' : c}</option>
              ))}
            </select>

            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={selectStyle}>
              <option value="ALL">All Statuses</option>
              <option value="unlocked">Unlocked</option>
              <option value="in_progress">In Progress</option>
              <option value="locked">Locked</option>
            </select>
          </div>

          {/* Badges Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '1rem' }}>
            {filtered.map((ach) => {
              const rColor = RARITY_COLORS[ach.rarity] || '#94a3b8';
              return (
                <div
                  key={ach.code}
                  style={{
                    padding: '1.25rem',
                    borderRadius: '14px',
                    background: 'var(--bg-card)',
                    border: `1px solid ${ach.unlocked ? 'rgba(16, 185, 129, 0.45)' : 'var(--border-subtle)'}`,
                    opacity: ach.unlocked ? 1 : 0.85,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.65rem',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, color: rColor }}>
                        {ach.rarity} • {ach.tier}
                      </span>
                      {ach.unlocked ? (
                        <CheckCircle2 size={16} color="#10b981" />
                      ) : (
                        <Lock size={15} color="var(--text-muted)" />
                      )}
                    </div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.25rem' }}>{ach.title}</h3>
                    <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{ach.description}</p>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
                      <span>Progress: {ach.currentProgress} / {ach.targetCount}</span>
                      <span style={{ color: '#f59e0b', fontWeight: 600 }}>+{ach.xpReward} XP</span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(148, 163, 184, 0.15)', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${ach.progressPct}%`,
                          height: '100%',
                          background: ach.unlocked ? '#10b981' : '#38bdf8',
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </PortalLayout>
  );
}

function StatCard({ label, value, icon }) {
  return (
    <div style={{ padding: '0.9rem 1rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>
        <span>{label}</span>
        {icon}
      </div>
      <div style={{ fontSize: '1.15rem', fontWeight: 700 }}>{value}</div>
    </div>
  );
}

const selectStyle = {
  padding: '0.5rem 0.75rem',
  borderRadius: '8px',
  background: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)',
  fontSize: '0.84rem',
};
