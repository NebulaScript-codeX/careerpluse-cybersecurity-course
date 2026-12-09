import { useMemo, useState } from 'react';
import { Bookmark, CheckCircle, XCircle, Search, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { investigationApi } from '../services/investigationApi.js';

export default function EvidenceLockerPanel({ caseId, evidence, onUpdate }) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [markFilter, setMarkFilter] = useState('ALL');
  const [selectedId, setSelectedId] = useState(evidence[0]?.evidenceId || null);

  const types = useMemo(() => ['ALL', ...new Set(evidence.map((e) => e.type))], [evidence]);

  const filtered = useMemo(() => {
    return evidence.filter((e) => {
      const q = search.trim().toLowerCase();
      const matchesQ =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.evidenceId.toLowerCase().includes(q) ||
        (e.indicators || []).some((i) => i.toLowerCase().includes(q));
      const matchesType = typeFilter === 'ALL' || e.type === typeFilter;
      const matchesMark =
        markFilter === 'ALL' ||
        (markFilter === 'bookmarked' ? e.bookmarked : e.studentMark === markFilter);
      return matchesQ && matchesType && matchesMark;
    });
  }, [evidence, search, typeFilter, markFilter]);

  const selected = evidence.find((e) => e.evidenceId === selectedId) || filtered[0] || null;

  const handleMark = async (evidenceId, payload) => {
    try {
      await investigationApi.markEvidence(caseId, evidenceId, payload);
      toast.success('Evidence updated');
      onUpdate?.();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update evidence');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
        <div style={{ position: 'relative', flex: '1 1 220px' }}>
          <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search evidence or indicators..."
            style={{
              width: '100%',
              padding: '0.5rem 0.7rem 0.5rem 2rem',
              borderRadius: '8px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontSize: '0.85rem',
            }}
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          style={{
            padding: '0.5rem 0.75rem',
            borderRadius: '8px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
            fontSize: '0.85rem',
          }}
        >
          {types.map((t) => (
            <option key={t} value={t}>{t === 'ALL' ? 'All Types' : t}</option>
          ))}
        </select>
        <select
          value={markFilter}
          onChange={(e) => setMarkFilter(e.target.value)}
          style={{
            padding: '0.5rem 0.75rem',
            borderRadius: '8px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
            fontSize: '0.85rem',
          }}
        >
          <option value="ALL">All Marks</option>
          <option value="relevant">Relevant</option>
          <option value="irrelevant">Irrelevant</option>
          <option value="unmarked">Unmarked</option>
          <option value="bookmarked">Bookmarked</option>
        </select>
      </div>

      {/* Split View */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '1.5rem', background: 'var(--bg-card)', borderRadius: '10px', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              No evidence matches your filter.
            </div>
          ) : (
            filtered.map((ev) => (
              <div
                key={ev.evidenceId}
                onClick={() => setSelectedId(ev.evidenceId)}
                style={{
                  padding: '0.95rem',
                  borderRadius: '10px',
                  background: selected?.evidenceId === ev.evidenceId ? 'rgba(56, 189, 248, 0.1)' : 'var(--bg-card)',
                  border: selected?.evidenceId === ev.evidenceId ? '1px solid #38bdf8' : '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', marginBottom: '0.3rem' }}>
                  <span style={{ color: '#38bdf8', fontWeight: 700 }}>{ev.evidenceId} • {ev.type}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    {ev.bookmarked && <Bookmark size={13} color="#f59e0b" fill="#f59e0b" />}
                    {ev.studentMark === 'relevant' && <span style={{ color: '#10b981', fontWeight: 600 }}>Relevant</span>}
                    {ev.studentMark === 'irrelevant' && <span style={{ color: '#94a3b8' }}>Irrelevant</span>}
                  </div>
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.92rem', marginBottom: '0.2rem' }}>{ev.title}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{ev.summary}</div>
              </div>
            ))
          )}
        </div>

        {/* Detail Inspector */}
        {selected && (
          <div style={{ padding: '1.15rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: '#38bdf8', fontWeight: 700 }}>{selected.evidenceId} • {selected.source}</div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{selected.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => handleMark(selected.evidenceId, { bookmarked: !selected.bookmarked })}
                className="btn btn-secondary"
                style={{ padding: '0.35rem 0.65rem', fontSize: '0.78rem' }}
              >
                <Bookmark size={14} color={selected.bookmarked ? '#f59e0b' : 'currentColor'} />
                {selected.bookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>
            </div>

            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
              {selected.summary}
            </p>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
              <button
                type="button"
                onClick={() => handleMark(selected.evidenceId, { mark: 'relevant' })}
                className="btn btn-secondary"
                style={{
                  padding: '0.4rem 0.75rem',
                  fontSize: '0.8rem',
                  borderColor: selected.studentMark === 'relevant' ? '#10b981' : undefined,
                  color: selected.studentMark === 'relevant' ? '#10b981' : undefined,
                }}
              >
                <CheckCircle size={14} /> Mark Relevant
              </button>
              <button
                type="button"
                onClick={() => handleMark(selected.evidenceId, { mark: 'irrelevant' })}
                className="btn btn-secondary"
                style={{
                  padding: '0.4rem 0.75rem',
                  fontSize: '0.8rem',
                  borderColor: selected.studentMark === 'irrelevant' ? '#ef4444' : undefined,
                  color: selected.studentMark === 'irrelevant' ? '#ef4444' : undefined,
                }}
              >
                <XCircle size={14} /> Mark Irrelevant
              </button>
            </div>

            {selected.indicators?.length > 0 && (
              <div style={{ marginBottom: '0.85rem' }}>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>Extracted Indicators</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {selected.indicators.map((ind) => (
                    <span key={ind} style={{ padding: '0.2rem 0.55rem', borderRadius: '6px', background: 'rgba(56, 189, 248, 0.12)', color: '#38bdf8', fontSize: '0.76rem', fontFamily: 'monospace' }}>
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Eye size={13} /> Raw Evidence Data
              </div>
              <pre
                style={{
                  padding: '0.85rem',
                  borderRadius: '8px',
                  background: '#0b1120',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.78rem',
                  overflowX: 'auto',
                  color: '#e2e8f0',
                }}
              >
                {JSON.stringify(selected.rawData, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
