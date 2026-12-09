export default function MapLegend() {
  const items = [
    { label: 'Completed', color: '#10b981' },
    { label: 'Current', color: '#f59e0b' },
    { label: 'Available', color: '#6366f1' },
    { label: 'Locked', color: '#475569' },
  ];

  return (
    <div
      style={{
        display: 'inline-flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '0.85rem',
        padding: '0.45rem 0.85rem',
        borderRadius: '10px',
        background: 'rgba(17, 25, 44, 0.85)',
        backdropFilter: 'blur(8px)',
        border: '1px solid var(--border-subtle)',
        fontSize: '0.75rem',
        color: '#e2e8f0',
      }}
    >
      {items.map((it) => (
        <span key={it.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
          <span
            style={{
              width: '9px',
              height: '9px',
              borderRadius: '50%',
              background: it.color,
            }}
          />
          {it.label}
        </span>
      ))}
    </div>
  );
}
