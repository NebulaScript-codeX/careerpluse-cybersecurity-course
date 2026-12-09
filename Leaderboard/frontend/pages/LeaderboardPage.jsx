import { useEffect, useState } from 'react';
import { Trophy, Search, Award, Users, Zap, Crown } from 'lucide-react';
import toast from 'react-hot-toast';
import PortalLayout from '../../../frontend/src/features/portal/components/PortalLayout.jsx';
import { apiClient } from '../../../frontend/src/lib/api/client.js';

export default function LeaderboardPage() {
  const [period, setPeriod] = useState('allTime');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  const loadLeaderboard = async (p = period, q = search, pg = page) => {
    setLoading(true);
    try {
      const { data: res } = await apiClient.get('/api/leaderboard', {
        params: { period: p, search: q.trim() || undefined, page: pg, limit: 20 },
      });
      setData(res);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to load leaderboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaderboard(period, search, page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [period, page]);

  const podium = data?.podium || [];
  const rankings = data?.rankings || [];
  const me = data?.currentUser;

  return (
    <PortalLayout>
      {/* Competitive Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '0.3rem' }}>
            Cybersecurity Ranking Arena
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            Live cohort rankings calculated from verified XP transactions.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.4rem' }}>
          {[
            { id: 'weekly', label: 'Weekly' },
            { id: 'monthly', label: 'Monthly' },
            { id: 'allTime', label: 'All-Time' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setPeriod(t.id);
                setPage(1);
              }}
              className={period === t.id ? 'btn landing-cta-amber' : 'btn btn-secondary'}
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem', borderRadius: '8px' }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Personal Ranking Stats */}
      {data && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))', gap: '0.85rem', marginBottom: '1.5rem' }}>
          <StatCard icon={<Users size={16} color="#38bdf8" />} label="Ranked Students" value={data.totalRankedStudents} />
          <StatCard icon={<Trophy size={16} color="#f59e0b" />} label="Your Rank" value={me?.rank ? `#${me.rank}` : 'Unranked'} />
          <StatCard icon={<Zap size={16} color="#10b981" />} label="Your Period XP" value={`${me?.xp ?? 0} XP`} />
          <StatCard
            icon={<Award size={16} color="#a855f7" />}
            label="To Next Rank"
            value={me?.rank === 1 ? 'Top Rank!' : `${me?.xpToNextRank ?? 0} XP`}
          />
        </div>
      )}

      {/* Top 3 Podium */}
      {podium.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          {podium.map((p) => {
            const isFirst = p.rank === 1;
            return (
              <div
                key={p.studentId}
                style={{
                  padding: '1.25rem',
                  borderRadius: '14px',
                  background: isFirst
                    ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.14), rgba(56, 189, 248, 0.08))'
                    : 'var(--bg-card)',
                  border: `1px solid ${isFirst ? 'rgba(245, 158, 11, 0.45)' : 'var(--border-subtle)'}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 800, fontSize: '1.05rem', color: isFirst ? '#f59e0b' : '#38bdf8', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    {isFirst && <Crown size={16} />} #{p.rank}
                  </span>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Level {p.level}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                  {p.name} {p.isCurrentUser && <span style={{ color: '#38bdf8', fontSize: '0.75rem' }}>(You)</span>}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  <span style={{ color: '#f59e0b', fontWeight: 700 }}>{p.xp} XP</span>
                  <span>{p.achievements} badges</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Search */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', maxWidth: '380px' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && loadLeaderboard(period, search, 1)}
            placeholder="Search student name..."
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
        <button type="button" onClick={() => loadLeaderboard(period, search, 1)} className="btn btn-secondary" style={{ padding: '0.5rem 0.85rem', fontSize: '0.82rem' }}>
          Search
        </button>
      </div>

      {/* Rankings List */}
      <div style={{ borderRadius: '14px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '1.75rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading rankings...</div>
        ) : rankings.length === 0 ? (
          <div style={{ padding: '1.75rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            No XP transactions recorded for this period yet.
          </div>
        ) : (
          rankings.map((row) => (
            <div
              key={row.studentId}
              style={{
                padding: '0.95rem 1.25rem',
                borderBottom: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: row.isCurrentUser ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                <span style={{ fontFamily: 'monospace', fontWeight: 800, fontSize: '0.95rem', color: row.rank === 1 ? '#f59e0b' : 'var(--text-muted)', width: '28px' }}>
                  #{row.rank}
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>
                    {row.name} {row.isCurrentUser && <span style={{ fontSize: '0.75rem', color: '#38bdf8' }}>(You)</span>}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    Level {row.level} • {row.achievements} achievements
                  </div>
                </div>
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700, color: '#f59e0b' }}>
                <Trophy size={15} /> {row.xp} XP
              </div>
            </div>
          ))
        )}
      </div>
    </PortalLayout>
  );
}

function StatCard({ icon, label, value }) {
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
