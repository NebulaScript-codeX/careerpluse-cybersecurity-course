import { useEffect, useMemo, useState } from 'react';
import {
  Flag,
  HelpCircle,
  Trophy,
  Download,
  CheckCircle2,
  Copy,
  ChevronDown,
  ChevronUp,
  Clock,
  Award,
  Zap,
  Shield,
  Users,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PortalLayout from '../../../frontend/src/features/portal/components/PortalLayout.jsx';
import { ctfApi } from '../services/ctfApi.js';
import { useAuthStore } from '../../../frontend/src/store/authStore.js';

const TRACKS = [
  { id: 'ALL', label: 'All Tracks' },
  { id: 'Easy', label: 'Beginner Track' },
  { id: 'Medium', label: 'Intermediate Track' },
  { id: 'Hard', label: 'Advanced Track' },
];

const DIFF_COLORS = {
  Easy: '#10b981',
  Medium: '#f59e0b',
  Hard: '#ef4444',
};

function useCountdown(targetIso) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!targetIso) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  if (!targetIso) return null;
  const diff = Math.max(0, new Date(targetIso).getTime() - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return `${days}d ${hours}h ${mins}m ${secs}s`;
}

export default function CtfArenaPage() {
  const { student } = useAuthStore();
  const [challenges, setChallenges] = useState([]);
  const [stats, setStats] = useState(null);
  const [tournament, setTournament] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [trackFilter, setTrackFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [expandedEvidence, setExpandedEvidence] = useState({});
  const [flags, setFlags] = useState({});
  const [submittingId, setSubmittingId] = useState(null);

  const countdown = useCountdown(tournament?.endsAt);

  const loadData = async () => {
    setError('');
    try {
      const [chData, lbData] = await Promise.all([
        ctfApi.getChallenges(),
        ctfApi.getLeaderboard(),
      ]);
      setChallenges(chData.challenges || []);
      setStats(chData.stats || null);
      setTournament(chData.tournament || null);
      setLeaderboard(lbData.leaderboard || []);
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to load CTF Arena';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const categories = useMemo(() => {
    const counts = {};
    for (const c of challenges) {
      if (trackFilter === 'ALL' || c.difficulty === trackFilter) {
        counts[c.category] = (counts[c.category] || 0) + 1;
      }
    }
    return [
      { name: 'ALL', count: Object.values(counts).reduce((a, b) => a + b, 0) },
      ...Object.entries(counts).map(([name, count]) => ({ name, count })),
    ];
  }, [challenges, trackFilter]);

  const filtered = useMemo(() => {
    return challenges.filter((c) => {
      const matchesTrack = trackFilter === 'ALL' || c.difficulty === trackFilter;
      const matchesCat = categoryFilter === 'ALL' || c.category === categoryFilter;
      return matchesTrack && matchesCat;
    });
  }, [challenges, trackFilter, categoryFilter]);

  const categoryMastery = useMemo(() => {
    const map = {};
    for (const c of challenges) {
      if (!map[c.category]) map[c.category] = { total: 0, solved: 0 };
      map[c.category].total += 1;
      if (c.solved) map[c.category].solved += 1;
    }
    return Object.entries(map);
  }, [challenges]);

  const handleSubmit = async (ch) => {
    const val = (flags[ch.challengeId] || '').trim();
    if (!val) {
      toast.error('Please enter a flag.');
      return;
    }
    setSubmittingId(ch.challengeId);
    try {
      const res = await ctfApi.submitFlag(ch.challengeId, val);
      toast.success(res.message || `Correct flag! +${res.pointsAwarded} pts`);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Incorrect flag. Try again!');
    } finally {
      setSubmittingId(null);
    }
  };

  const handleUnlockHint = async (challengeId, hintId) => {
    try {
      const res = await ctfApi.unlockHint(challengeId, hintId);
      toast(res.text, { icon: '💡', duration: 6000 });
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to unlock hint');
    }
  };

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  return (
    <PortalLayout>
      {/* Championship Banner */}
      <div
        style={{
          padding: '1.5rem',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.9))',
          border: '1px solid rgba(56, 189, 248, 0.28)',
          marginBottom: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.25rem',
        }}
      >
        <div style={{ maxWidth: '640px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.07em', color: '#38bdf8', marginBottom: '0.4rem' }}>
            <Shield size={14} /> LIVE MONTHLY CTF CHAMPIONSHIP
          </div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '0.35rem' }}>
            {tournament?.title || 'CareerPlus CTF Arena'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {tournament?.description ||
              'Analyze inline artifacts, decode payloads, and capture flags to climb the live cohort scoreboard.'}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {countdown && (
            <BannerStat icon={<Clock size={15} color="#f59e0b" />} label="Ends In" value={countdown} />
          )}
          <BannerStat icon={<Award size={15} color="#38bdf8" />} label="Your Score" value={`${stats?.totalPoints ?? 0} pts`} />
          <BannerStat icon={<Zap size={15} color="#10b981" />} label="XP Earned" value={`${stats?.totalXp ?? 0} XP`} />
          {stats?.totalParticipants > 0 && (
            <BannerStat icon={<Users size={15} color="#a855f7" />} label="Participants" value={stats.totalParticipants} />
          )}
        </div>
      </div>

      {/* Track System */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
        {TRACKS.map((t) => {
          const active = trackFilter === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTrackFilter(t.id);
                setCategoryFilter('ALL');
              }}
              className="btn btn-secondary"
              style={{
                padding: '0.45rem 0.9rem',
                fontSize: '0.82rem',
                fontWeight: 600,
                background: active ? 'rgba(56, 189, 248, 0.14)' : undefined,
                borderColor: active ? '#38bdf8' : undefined,
                color: active ? '#38bdf8' : undefined,
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Category Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.5rem' }}>
        {categories.map((cat) => {
          const active = categoryFilter === cat.name;
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => setCategoryFilter(cat.name)}
              className="btn btn-secondary"
              style={{
                padding: '0.35rem 0.72rem',
                fontSize: '0.77rem',
                borderColor: active ? '#f59e0b' : undefined,
                color: active ? '#f59e0b' : undefined,
              }}
            >
              {cat.name === 'ALL' ? 'All Categories' : cat.name} ({cat.count})
            </button>
          );
        })}
      </div>

      {/* Main Two-Column Layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem',
          alignItems: 'start',
        }}
      >
        {/* LEFT COLUMN: Detailed Challenge Feed */}
        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          {loading ? (
            <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>Loading CTF challenges...</div>
          ) : error ? (
            <div style={{ padding: '1.5rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid #ef4444' }}>
              <div style={{ color: '#ef4444', fontWeight: 600, marginBottom: '0.5rem' }}>{error}</div>
              <button type="button" onClick={loadData} className="btn landing-cta-amber" style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem' }}>
                Retry
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ padding: '2rem', borderRadius: '12px', background: 'var(--bg-card)', color: 'var(--text-secondary)' }}>
              No challenges match the selected track and category.
            </div>
          ) : (
            filtered.map((ch) => {
              const isEvOpen = expandedEvidence[ch.challengeId] !== false; // default open
              return (
                <div
                  key={ch.challengeId}
                  style={{
                    padding: '1.35rem',
                    borderRadius: '14px',
                    background: 'var(--bg-card)',
                    border: `1px solid ${ch.solved ? '#10b981' : 'var(--border-subtle)'}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                  }}
                >
                  {/* Card Header */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', fontSize: '0.76rem' }}>
                      <span style={{ padding: '0.15rem 0.5rem', borderRadius: '6px', background: 'rgba(56, 189, 248, 0.12)', color: '#38bdf8', fontWeight: 700 }}>
                        {ch.challengeId}
                      </span>
                      <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{ch.category}</span>
                      <span style={{ color: DIFF_COLORS[ch.difficulty] || '#38bdf8', fontWeight: 700 }}>
                        • {ch.difficulty}
                      </span>
                      <span style={{ color: 'var(--text-muted)' }}>• {ch.solveCount || 0} solves</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.8rem' }}>
                      <span style={{ color: '#f59e0b', fontWeight: 700 }}>{ch.points} pts</span>
                      <span style={{ color: '#38bdf8', fontWeight: 600 }}>+{ch.xpReward} XP</span>
                      {ch.solved && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#10b981', fontWeight: 700 }}>
                          <CheckCircle2 size={15} /> Solved
                        </span>
                      )}
                    </div>
                  </div>

                  <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{ch.title}</h2>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{ch.description}</p>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <strong>Task:</strong> {ch.instructions}
                  </div>

                  {/* Inline Challenge Workspace */}
                  {ch.files?.length > 0 && (
                    <div style={{ borderRadius: '10px', background: '#0b1120', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
                      <div
                        onClick={() =>
                          setExpandedEvidence((p) => ({ ...p, [ch.challengeId]: !isEvOpen }))
                        }
                        style={{
                          padding: '0.55rem 0.85rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          cursor: 'pointer',
                          background: 'rgba(15, 23, 42, 0.8)',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          color: '#38bdf8',
                        }}
                      >
                        <span>Inline Challenge Artifact ({ch.files[0].fileName})</span>
                        {isEvOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      </div>

                      {isEvOpen && (
                        <div style={{ padding: '0.75rem 0.85rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                          {ch.files.map((f) => (
                            <div key={f.fileName}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{f.description}</span>
                                <div style={{ display: 'flex', gap: '0.4rem' }}>
                                  <button
                                    type="button"
                                    onClick={() => copyText(f.content)}
                                    className="btn btn-secondary"
                                    style={{ padding: '0.22rem 0.55rem', fontSize: '0.72rem' }}
                                  >
                                    <Copy size={11} /> Copy
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => ctfApi.downloadFile(ch.challengeId, f.fileName)}
                                    className="btn btn-secondary"
                                    style={{ padding: '0.22rem 0.55rem', fontSize: '0.72rem' }}
                                  >
                                    <Download size={11} /> Download
                                  </button>
                                </div>
                              </div>
                              <pre
                                style={{
                                  margin: 0,
                                  padding: '0.65rem',
                                  borderRadius: '8px',
                                  background: '#050914',
                                  fontSize: '0.78rem',
                                  color: '#e2e8f0',
                                  overflowX: 'auto',
                                  maxHeight: '180px',
                                }}
                              >
                                {f.content}
                              </pre>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Flag Submission */}
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <input
                      value={flags[ch.challengeId] || ''}
                      onChange={(e) => setFlags((p) => ({ ...p, [ch.challengeId]: e.target.value }))}
                      placeholder={ch.solved ? 'Challenge Solved!' : ch.flagFormat || 'CP{...}'}
                      disabled={ch.solved}
                      style={{
                        flex: '1 1 220px',
                        padding: '0.55rem 0.8rem',
                        borderRadius: '8px',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)',
                        fontSize: '0.85rem',
                      }}
                    />
                    <button
                      type="button"
                      disabled={ch.solved || submittingId === ch.challengeId}
                      onClick={() => handleSubmit(ch)}
                      className="btn landing-cta-amber"
                      style={{ padding: '0.55rem 1.05rem', fontSize: '0.83rem', borderRadius: '8px' }}
                    >
                      <Flag size={14} /> {ch.solved ? 'Solved' : 'Submit Flag'}
                    </button>
                  </div>

                  {/* Progressive Hints */}
                  {ch.hints?.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                      {ch.hints.map((h) => (
                        <button
                          key={h.hintId}
                          type="button"
                          onClick={() =>
                            h.unlocked
                              ? toast(h.text, { icon: '💡' })
                              : handleUnlockHint(ch.challengeId, h.hintId)
                          }
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: h.unlocked ? '#38bdf8' : 'var(--text-muted)',
                            fontSize: '0.77rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            cursor: 'pointer',
                            padding: 0,
                          }}
                        >
                          <HelpCircle size={13} />
                          {h.unlocked
                            ? `Hint ${h.hintId}: ${h.text}`
                            : `Unlock Hint ${h.hintId} (-${h.penaltyPoints} pts)`}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* RIGHT COLUMN: Tournament Scoreboard & Personal Progress */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          {/* Personal Progress */}
          <div style={{ padding: '1.2rem', borderRadius: '14px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem' }}>Personal CTF Progress</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginBottom: '0.85rem', fontSize: '0.82rem' }}>
              <div style={{ padding: '0.6rem', borderRadius: '8px', background: 'var(--bg-secondary)' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>Solved</div>
                <strong>{stats?.solvedCount ?? 0} / {stats?.totalChallenges ?? 0}</strong>
              </div>
              <div style={{ padding: '0.6rem', borderRadius: '8px', background: 'var(--bg-secondary)' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>Current Rank</div>
                <strong>{stats?.studentRank ? `#${stats.studentRank}` : 'Unranked'}</strong>
              </div>
            </div>

            {categoryMastery.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Category Mastery</div>
                {categoryMastery.map(([cat, data]) => (
                  <div key={cat} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{cat}</span>
                    <span style={{ fontWeight: 600, color: data.solved === data.total ? '#10b981' : '#38bdf8' }}>
                      {data.solved}/{data.total}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tournament Scoreboard */}
          <div style={{ padding: '1.2rem', borderRadius: '14px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.75rem' }}>
              <Trophy size={18} color="#f59e0b" />
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Tournament Scoreboard</h3>
            </div>

            {leaderboard.length === 0 ? (
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                No solves recorded yet. Capture a flag to claim #1!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {leaderboard.map((row) => {
                  const isMe = student?.studentId && row.studentId === student.studentId;
                  return (
                    <div
                      key={row.studentId}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.55rem 0.75rem',
                        borderRadius: '8px',
                        background: isMe ? 'rgba(56, 189, 248, 0.14)' : 'var(--bg-secondary)',
                        border: isMe ? '1px solid rgba(56, 189, 248, 0.4)' : '1px solid transparent',
                        fontSize: '0.82rem',
                      }}
                    >
                      <span>
                        <strong style={{ color: '#f59e0b', marginRight: '0.45rem' }}>#{row.rank}</strong>
                        {row.name} {isMe && <span style={{ color: '#38bdf8', fontSize: '0.72rem' }}>(You)</span>}
                      </span>
                      <span>
                        {row.solvedCount} solved • <strong>{row.totalPoints} pts</strong>
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}

function BannerStat({ icon, label, value }) {
  return (
    <div
      style={{
        padding: '0.6rem 0.9rem',
        borderRadius: '10px',
        background: 'rgba(15, 23, 42, 0.75)',
        border: '1px solid rgba(148, 163, 184, 0.16)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.2rem',
        minWidth: '110px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
        {icon} {label}
      </div>
      <div style={{ fontSize: '0.98rem', fontWeight: 700 }}>{value}</div>
    </div>
  );
}
