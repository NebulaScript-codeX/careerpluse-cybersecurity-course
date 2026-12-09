import { useEffect, useState } from 'react';
import { Search, AlertTriangle, Terminal } from 'lucide-react';
import toast from 'react-hot-toast';
import { investigationApi } from '../services/investigationApi.js';

const SEV_COLORS = {
  CRITICAL: '#ef4444',
  HIGH: '#f97316',
  MEDIUM: '#eab308',
  LOW: '#38bdf8',
  INFO: '#94a3b8',
};

export default function LogAnalyzerPanel({ caseId }) {
  const [logs, setLogs] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  const [keyword, setKeyword] = useState('');
  const [severity, setSeverity] = useState('ALL');
  const [eventType, setEventType] = useState('ALL');
  const [sourceIp, setSourceIp] = useState('');
  const [expandedLogId, setExpandedLogId] = useState(null);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const data = await investigationApi.getLogs(caseId, {
        keyword: keyword.trim() || undefined,
        severity,
        eventType,
        sourceIp: sourceIp.trim() || undefined,
      });
      setLogs(data.logs || []);
      setAnalysis(data.analysis || null);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to load logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [caseId, severity, eventType]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Dynamic Analysis Summary */}
      {analysis && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem' }}>
          <MiniStat label="Total Events" value={analysis.totalLogs} />
          <MiniStat label="Anomalous Events" value={analysis.anomalousCount} color="#ef4444" />
          <MiniStat label="Failed Logins" value={analysis.failedLogins} color="#f97316" />
          <MiniStat
            label="Repeated Source IPs"
            value={analysis.repeatedIps?.length ? analysis.repeatedIps.map((r) => `${r.ip} (${r.count})`).join(', ') : 'None'}
            small
          />
        </div>
      )}

      {/* Filter Bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1 1 200px' }}>
          <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchLogs()}
            placeholder="Search message, user, asset..."
            style={{
              width: '100%',
              padding: '0.5rem 0.7rem 0.5rem 2rem',
              borderRadius: '8px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontSize: '0.84rem',
            }}
          />
        </div>

        <input
          type="text"
          value={sourceIp}
          onChange={(e) => setSourceIp(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && fetchLogs()}
          placeholder="Filter Source IP..."
          style={{
            padding: '0.5rem 0.75rem',
            borderRadius: '8px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
            fontSize: '0.84rem',
            width: '160px',
          }}
        />

        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
          style={{
            padding: '0.5rem 0.75rem',
            borderRadius: '8px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
            fontSize: '0.84rem',
          }}
        >
          <option value="ALL">All Severities</option>
          <option value="CRITICAL">CRITICAL</option>
          <option value="HIGH">HIGH</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="INFO">INFO</option>
        </select>

        <select
          value={eventType}
          onChange={(e) => setEventType(e.target.value)}
          style={{
            padding: '0.5rem 0.75rem',
            borderRadius: '8px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
            fontSize: '0.84rem',
          }}
        >
          <option value="ALL">All Event Types</option>
          {(analysis?.eventTypes || []).map((et) => (
            <option key={et} value={et}>{et}</option>
          ))}
        </select>

        <button type="button" onClick={fetchLogs} className="btn landing-cta-amber" style={{ padding: '0.5rem 0.9rem', fontSize: '0.83rem' }}>
          Apply
        </button>
      </div>

      {/* Logs Table */}
      <div style={{ borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Analyzing logs...</div>
        ) : logs.length === 0 ? (
          <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No logs match your filters.</div>
        ) : (
          logs.map((log) => (
            <div
              key={log.logId}
              onClick={() => setExpandedLogId(expandedLogId === log.logId ? null : log.logId)}
              style={{
                padding: '0.75rem 1rem',
                borderBottom: '1px solid var(--border-subtle)',
                background: log.isAnomalous ? 'rgba(239, 68, 68, 0.05)' : 'transparent',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                  {new Date(log.timestamp).toISOString().replace('T', ' ').slice(0, 19)}Z
                </span>
                <span style={{ color: SEV_COLORS[log.severity] || '#94a3b8', fontWeight: 700, minWidth: '68px' }}>
                  {log.severity}
                </span>
                <span style={{ padding: '0.1rem 0.45rem', borderRadius: '5px', background: 'rgba(56, 189, 248, 0.12)', color: '#38bdf8', fontFamily: 'monospace', fontSize: '0.74rem' }}>
                  {log.eventType}
                </span>
                {log.sourceIp && <span style={{ fontFamily: 'monospace', color: '#e2e8f0' }}>{log.sourceIp}</span>}
                {log.isAnomalous && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', color: '#ef4444', fontWeight: 600, fontSize: '0.75rem' }}>
                    <AlertTriangle size={12} /> Suspicious
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.86rem', marginTop: '0.25rem', color: 'var(--text-primary)' }}>{log.message}</div>

              {expandedLogId === log.logId && (
                <div style={{ marginTop: '0.6rem', padding: '0.65rem', borderRadius: '8px', background: '#0b1120', fontFamily: 'monospace', fontSize: '0.76rem', color: '#cbd5e1', overflowX: 'auto' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#38bdf8', marginBottom: '0.25rem' }}>
                    <Terminal size={12} /> Raw Log
                  </div>
                  {log.rawLog}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function MiniStat({ label, value, color = 'var(--text-primary)', small = false }) {
  return (
    <div style={{ padding: '0.8rem 1rem', borderRadius: '10px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
      <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>{label}</div>
      <div style={{ fontSize: small ? '0.82rem' : '1.2rem', fontWeight: 700, color, wordBreak: 'break-all' }}>{value}</div>
    </div>
  );
}
