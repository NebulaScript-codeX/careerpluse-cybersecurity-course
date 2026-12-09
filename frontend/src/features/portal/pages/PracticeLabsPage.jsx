import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, CheckCircle2, Terminal } from 'lucide-react';
import PortalLayout from '../components/PortalLayout.jsx';
import { ALL_LABS } from '../../../labs/data/index.js';
import { useLabsStore } from '../../../store/labsStore.js';
import './PracticeLabsPage.css';

const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Expert'];

const CATEGORIES = [
  'All',
  'Network',
  'Web',
  'Cloud',
  'Active Directory',
  'Wireless',
  'Mobile',
  'Malware & RE',
  'Forensics',
  'Incident Response',
  'CTF-style',
  'Blue Team',
];

export default function PracticeLabsPage() {
  const { solvedLabs, attemptedLabs, totalLabXp, hydrateFromBackend } = useLabsStore();

  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    hydrateFromBackend();
  }, [hydrateFromBackend]);

  const totalLabs = ALL_LABS.length;
  const solvedCount = solvedLabs.length;
  const pct = totalLabs > 0 ? Math.round((solvedCount / totalLabs) * 100) : 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_LABS.filter((lab) => {
      if (difficulty !== 'All' && lab.difficulty !== difficulty) return false;
      if (category !== 'All' && lab.category !== category) return false;
      if (!q) return true;
      return (
        lab.title.toLowerCase().includes(q) ||
        lab.summary.toLowerCase().includes(q) ||
        lab.environment.toLowerCase().includes(q) ||
        lab.category.toLowerCase().includes(q)
      );
    });
  }, [query, difficulty, category]);

  return (
    <PortalLayout>
      <div className="labs-page">
        <div className="labs-header">
          <div>
            <p className="labs-eyebrow">Interactive Cybersecurity Sandbox</p>
            <h1 className="labs-title">Practice Labs ({totalLabs})</h1>
            <p className="labs-subtitle">
              Safely simulated environments for hands-on investigation, remediation, and flag capture.
            </p>
          </div>

          <div className="labs-stats-card">
            <div>
              <div className="labs-stat-label">Completed</div>
              <div className="labs-stat-value">
                {solvedCount} / {totalLabs} <span className="labs-stat-pct">({pct}%)</span>
              </div>
            </div>
            <div className="labs-stat-divider" />
            <div>
              <div className="labs-stat-label">Lab XP</div>
              <div className="labs-stat-xp">+{totalLabXp} XP</div>
            </div>
          </div>
        </div>

        <div className="labs-filters">
          <div className="labs-filter-top">
            <div className="labs-search-wrap">
              <Search className="labs-search-icon" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search DVWA, Juice Shop, Nmap, AWS, Kerberoasting..."
                className="labs-search-input"
              />
            </div>

            <div className="labs-pill-row">
              {DIFFICULTIES.map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficulty(diff)}
                  className={`labs-pill ${difficulty === diff ? 'active-orange' : ''}`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          <div className="labs-pill-row">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`labs-pill ${category === cat ? 'active-blue' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="labs-card" style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: '#cbd5e1', margin: 0 }}>No labs match your current filters.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setDifficulty('All');
                setCategory('All');
              }}
              className="labs-pill active-blue"
              style={{ margin: '12px auto 0' }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="labs-grid">
            {filtered.map((lab) => {
              const isSolved = solvedLabs.includes(lab.id);
              const isAttempted = attemptedLabs.includes(lab.id);
              return (
                <div key={lab.id} className="labs-card">
                  <div>
                    <div className="labs-card-meta">
                      <span>
                        {lab.category} • {lab.environment}
                      </span>
                      {isSolved ? (
                        <CheckCircle2 size={16} color="#34d399" />
                      ) : isAttempted ? (
                        <span style={{ color: '#fbbf24', fontWeight: 600 }}>In Progress</span>
                      ) : null}
                    </div>

                    <h3 className="labs-card-title">{lab.title}</h3>
                    <p className="labs-card-summary">{lab.summary}</p>
                  </div>

                  <div className="labs-card-footer">
                    <div className="labs-card-info">
                      {lab.difficulty} • {lab.duration} • +{lab.xp} XP
                    </div>

                    <Link to={`/course/labs/${lab.id}`} className="labs-launch-btn">
                      <Terminal size={14} />
                      {isSolved ? 'Replay' : 'Launch Lab'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
