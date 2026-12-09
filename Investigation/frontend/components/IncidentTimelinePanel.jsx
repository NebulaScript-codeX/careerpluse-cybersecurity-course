import { useEffect, useState } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import { investigationApi } from '../services/investigationApi.js';

export default function IncidentTimelinePanel({ caseId }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const data = await investigationApi.getTimeline(caseId);
        if (mounted) setEvents(data.timeline || []);
      } catch (err) {
        toast.error(err.response?.data?.error || 'Failed to load timeline');
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [caseId]);

  if (loading) {
    return <div style={{ padding: '1.5rem', color: 'var(--text-secondary)' }}>Reconstructing incident timeline...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {events.map((ev, idx) => {
        const isSelected = selectedId === ev.id;
        return (
          <div
            key={`${ev.id}-${idx}`}
            onClick={() => setSelectedId(isSelected ? null : ev.id)}
            style={{
              padding: '0.9rem 1.1rem',
              borderRadius: '10px',
              background: 'var(--bg-card)',
              border: ev.isSuspicious ? '1px solid rgba(239, 68, 68, 0.45)' : '1px solid var(--border-subtle)',
              cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem' }}>
                <Clock size={13} color="#38bdf8" />
                <span style={{ fontFamily: 'monospace', color: '#38bdf8', fontWeight: 600 }}>
                  {new Date(ev.timestamp).toISOString().replace('T', ' ').slice(0, 19)}Z
                </span>
                <span style={{ padding: '0.1rem 0.45rem', borderRadius: '5px', background: 'rgba(148, 163, 184, 0.12)', fontSize: '0.72rem' }}>
                  {ev.kind.toUpperCase()}
                </span>
                {ev.isSuspicious && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', color: '#ef4444', fontWeight: 700 }}>
                    <AlertTriangle size={12} /> Suspicious
                  </span>
                )}
              </div>
              <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Source: {ev.source}</span>
            </div>

            <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{ev.title}</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>{ev.description}</div>

            {isSelected && ev.raw && (
              <pre style={{ marginTop: '0.6rem', padding: '0.65rem', borderRadius: '8px', background: '#0b1120', fontSize: '0.76rem', overflowX: 'auto', color: '#cbd5e1' }}>
                {ev.raw}
              </pre>
            )}
          </div>
        );
      })}
    </div>
  );
}
