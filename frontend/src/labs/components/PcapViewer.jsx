import { useState } from 'react';
import { Search } from 'lucide-react';

export default function PcapViewer({ seedData, onEvent }) {
  const packets = seedData?.packets || [];
  const [filter, setFilter] = useState('');
  const [selectedNo, setSelectedNo] = useState(null);

  const filtered = packets.filter((p) => {
    const f = filter.trim().toLowerCase();
    if (!f) return true;
    return (
      p.protocol.toLowerCase().includes(f) ||
      p.src.toLowerCase().includes(f) ||
      p.dst.toLowerCase().includes(f) ||
      p.info.toLowerCase().includes(f)
    );
  });

  const selectedPacket = packets.find((p) => p.no === selectedNo) || null;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '1rem', gap: '0.85rem' }}>
      <div style={{ position: 'relative' }}>
        <Search size={14} color="var(--text-muted)" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter packets (e.g. http, dns, 10.0.0.50)..."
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

      <div style={{ flex: 1, overflowY: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem', fontFamily: 'monospace' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
              <th style={{ padding: '0.45rem' }}>No.</th>
              <th style={{ padding: '0.45rem' }}>Time</th>
              <th style={{ padding: '0.45rem' }}>Source</th>
              <th style={{ padding: '0.45rem' }}>Destination</th>
              <th style={{ padding: '0.45rem' }}>Proto</th>
              <th style={{ padding: '0.45rem' }}>Info</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((pkt) => (
              <tr
                key={pkt.no}
                onClick={() => {
                  setSelectedNo(pkt.no);
                  onEvent({ type: 'selectedPacket', value: String(pkt.no), source: 'PCAP' });
                }}
                style={{
                  cursor: 'pointer',
                  background: selectedNo === pkt.no ? 'rgba(245, 158, 11, 0.14)' : 'transparent',
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                <td style={{ padding: '0.45rem' }}>{pkt.no}</td>
                <td style={{ padding: '0.45rem' }}>{pkt.time}</td>
                <td style={{ padding: '0.45rem' }}>{pkt.src}</td>
                <td style={{ padding: '0.45rem' }}>{pkt.dst}</td>
                <td style={{ padding: '0.45rem', color: '#f59e0b', fontWeight: 700 }}>{pkt.protocol}</td>
                <td style={{ padding: '0.45rem' }}>{pkt.info}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedPacket && (
        <div
          style={{
            padding: '0.85rem 1rem',
            borderRadius: '10px',
            background: 'var(--bg-primary)',
            border: '1px solid var(--border-strong)',
            fontSize: '0.82rem',
            fontFamily: 'monospace',
            whiteSpace: 'pre-wrap',
          }}
        >
          <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '0.25rem' }}>
            Packet #{selectedPacket.no} Payload
          </div>
          {selectedPacket.payload}
        </div>
      )}
    </div>
  );
}
