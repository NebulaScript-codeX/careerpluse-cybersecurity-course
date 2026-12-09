import { ILLUSTRATED_DISTRICTS } from '../../../../data/portal/illustratedMapData.js';

export default function DistrictNavigation({ activeDistrictId, onJumpToDistrict }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
      {ILLUSTRATED_DISTRICTS.map((dist) => {
        const isActive = activeDistrictId === dist.id;
        return (
          <button
            key={dist.id}
            type="button"
            onClick={() => onJumpToDistrict(dist.id)}
            style={{
              padding: '0.4rem 0.8rem',
              borderRadius: '999px',
              fontSize: '0.76rem',
              fontWeight: 600,
              background: isActive ? dist.accent : 'var(--bg-card)',
              color: isActive ? '#ffffff' : 'var(--text-secondary)',
              border: `1px solid ${isActive ? dist.accent : 'var(--border-subtle)'}`,
              transition: 'all 0.15s ease',
            }}
          >
            0{dist.id}. {dist.name}
          </button>
        );
      })}
    </div>
  );
}
