import { useState } from 'react';
import { Search } from 'lucide-react';

export default function LogViewer({ seedData, onEvent }) {
  const logs = seedData?.logs || [];
  const [query, setQuery] = useState('');
  const [severity, setSeverity] = useState('All');
  const [selectedId, setSelectedId] = useState(null);

  const filtered = logs.filter((l) => {
    const q = query.toLowerCase();
    const matchesQ =
      l.message.toLowerCase().includes(q) ||
      l.source.toLowerCase().includes(q) ||
      l.eventId.toLowerCase().includes(q);
    const matchesSev = severity === 'All' || l.severity === severity;
    return matchesQ && matchesSev;
  });

  const selectedLog = logs.find((l) => l.id === selectedId) || null;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '1rem', gap: '0.85rem' }}>
      <div style={{ display: 'flex', gap: '0.6rem' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={14} color="var(--text-muted)" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search logs by IP, Event ID, or message..."
            style={{
              width: '100%',
              padding: '0.5rem 0.75rem 0.5rem 2.1rem',
              borderRadius: '8px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontSize: '0.84rem',
            }}
          />
        </div>
        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
          style={{
            padding: '0.5rem 0.75rem',
            borderRadius: '8px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
            fontSize: '0.84rem',
          }}
        >
          <option>All</option>
          <option>Info</option>
          <option>Warning</option>
          <option>Critical</option>
        </select>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
        {filtered.map((log) => {
          const isCrit = log.severity === 'Critical';
          const isWarn = log.severity === 'Warning';
          return (
            <button
              key={log.id}
              type="button"
              onClick={() => {
                setSelectedId(log.id);
                onEvent({ type: 'selectedLog', value: log.id, source: 'Logs' });
              }}
              style={{
                textAlign: 'left',
                padding: '0.7rem 0.9rem',
                borderRadius: '9px',
                background: selectedId === log.id ? 'rgba(245, 158, 11, 0.1)' : 'var(--bg-secondary)',
                border: `1px solid ${selectedId === log.id ? '#f59e0b' : 'var(--border-subtle)'}`,
                color: 'var(--text-primary)',
                fontSize: '0.8rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                <span style={{ fontFamily: 'monospace', color: 'var(--text-muted)' }}>
                  {log.timestamp} • Event {log.eventId} • {log.source}
                </span>
                <span style={{ fontWeight: 700, color: isCrit ? '#f43f5e' : isWarn ? '#f59e0b' : '#10b981' }}>
                  {log.severity}
                </span>
              </div>
              <div>{log.message}</div>
            </button>
          );
        })}
      </div>

      {selectedLog && (
        <div
          style={{
            padding: '0.85rem 1rem',
            borderRadius: '10px',
            background: 'var(--bg-primary)',
            border: '1px solid var(--border-strong)',
            fontSize: '0.82rem',
          }}
        >
          <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '0.25rem' }}>
            Log Evidence Details
          </div>
          <div style={{ fontFamily: 'monospace', color: 'var(--text-primary)' }}>
            {selectedLog.detail}
          </div>
        </div>
      )}
    </div>
  );
}
