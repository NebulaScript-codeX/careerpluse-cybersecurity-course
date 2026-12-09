import { useEffect, useState } from 'react';
import { Globe, ShieldAlert, Activity } from 'lucide-react';
import toast from 'react-hot-toast';
import { investigationApi } from '../services/investigationApi.js';

const RISK_COLORS = {
  Critical: '#ef4444',
  High: '#f97316',
  Medium: '#eab308',
  Low: '#38bdf8',
  Clean: '#10b981',
};

export default function IpInvestigationPanel({ caseId }) {
  const [ipIntel, setIpIntel] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const data = await investigationApi.getIpIntel(caseId);
        if (mounted) setIpIntel(data.ipIntel || []);
      } catch (err) {
        toast.error(err.response?.data?.error || 'Failed to load IP intelligence');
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
    return <div style={{ padding: '1.5rem', color: 'var(--text-secondary)' }}>Loading IP threat intelligence...</div>;
  }

  if (ipIntel.length === 0) {
    return <div style={{ padding: '1.5rem', color: 'var(--text-secondary)' }}>No external or internal IP records found for this case.</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {ipIntel.map((ip) => (
        <div
          key={ip.ipAddress}
          style={{
            padding: '1.2rem',
            borderRadius: '12px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Globe size={18} color="#38bdf8" />
              <span style={{ fontSize: '1.1rem', fontWeight: 700, fontFamily: 'monospace' }}>{ip.ipAddress}</span>
              <span
                style={{
                  padding: '0.15rem 0.55rem',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  background: `${RISK_COLORS[ip.riskLevel] || '#94a3b8'}22`,
                  color: RISK_COLORS[ip.riskLevel] || '#94a3b8',
                }}
              >
                {ip.riskLevel} Risk
              </span>
            </div>

            <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>
              Simulated Reputation Score:{' '}
              <span style={{ color: ip.reputationScore < 40 ? '#ef4444' : '#10b981' }}>
                {ip.reputationScore} / 100
              </span>
            </div>
          </div>

          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
            {ip.activitySummary}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem', marginBottom: '0.85rem', fontSize: '0.82rem' }}>
            <div><span style={{ color: 'var(--text-muted)' }}>Country:</span> {ip.geolocation?.country || 'Unknown'}</div>
            <div><span style={{ color: 'var(--text-muted)' }}>City:</span> {ip.geolocation?.city || 'Unknown'}</div>
            <div><span style={{ color: 'var(--text-muted)' }}>ISP:</span> {ip.geolocation?.isp || 'Unknown'}</div>
            <div><span style={{ color: 'var(--text-muted)' }}>ASN:</span> {ip.geolocation?.asn || 'Unknown'}</div>
          </div>

          {ip.threatCategories?.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.85rem' }}>
              {ip.threatCategories.map((cat) => (
                <span key={cat} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: '0.2rem 0.55rem', borderRadius: '6px', background: 'rgba(239, 68, 68, 0.12)', color: '#ef4444', fontSize: '0.75rem', fontWeight: 600 }}>
                  <ShieldAlert size={12} /> {cat}
                </span>
              ))}
            </div>
          )}

          {ip.associatedEvents?.length > 0 && (
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Activity size={13} /> Associated Log Events ({ip.associatedEvents.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {ip.associatedEvents.map((ev) => (
                  <div key={ev.logId} style={{ padding: '0.45rem 0.65rem', borderRadius: '6px', background: '#0b1120', fontSize: '0.78rem', display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <span>{ev.message}</span>
                    <span style={{ color: 'var(--text-muted)', fontFamily: 'monospace', whiteSpace: 'nowrap' }}>
                      {new Date(ev.timestamp).toISOString().slice(11, 19)}Z
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
