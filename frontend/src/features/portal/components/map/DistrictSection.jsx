import ModuleCheckpoint from './ModuleCheckpoint.jsx';

export default function DistrictSection({
  district,
  nodes,
  selectedNodeId,
  onSelectNode,
}) {
  return (
    <section
      id={`district-${district.id}`}
      style={{
        position: 'relative',
        height: '460px',
        background: district.bgGradient,
        overflow: 'hidden',
      }}
    >
      {/* Floating Clouds */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 140"
        style={{
          position: 'absolute',
          top: '12px',
          left: 0,
          width: '100%',
          height: '110px',
          opacity: 0.5,
          pointerEvents: 'none',
        }}
      >
        <ellipse cx="110" cy="45" rx="52" ry="18" fill="#ffffff" />
        <ellipse cx="140" cy="37" rx="34" ry="16" fill="#ffffff" />
        <ellipse cx="420" cy="30" rx="46" ry="15" fill="#ffffff" />
        <ellipse cx="660" cy="65" rx="60" ry="20" fill="#ffffff" />
        <ellipse cx="695" cy="56" rx="38" ry="16" fill="#ffffff" />
      </svg>

      {/* Layered Illustrated Scenery: Grid, Smooth Wave Hills, & Stream */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 460"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      >
        {/* Subtle Tactical Grid */}
        <defs>
          <pattern id={`grid-${district.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke={district.accent} strokeWidth="0.6" opacity="0.12" />
          </pattern>
        </defs>
        <rect width="800" height="460" fill={`url(#grid-${district.id})`} />

        {/* Smooth Wave Hills */}
        <path
          d="M0 315 Q 200 225 420 295 T 800 265 L 800 460 L 0 460 Z"
          fill={district.hillBack}
          opacity="0.35"
        />
        <path
          d="M0 375 Q 260 305 520 365 T 800 335 L 800 460 L 0 460 Z"
          fill={district.hillFront}
          opacity="0.3"
        />

        {/* Subtle Glowing Stream */}
        <path
          d="M0 410 Q 220 370 440 415 T 800 390"
          fill="none"
          stroke={district.accent}
          strokeWidth="6"
          opacity="0.22"
        />
      </svg>

      {/* District Title Banner (Always Top-Right, zero overlap with checkpoints) */}
      <div
        style={{
          position: 'relative',
          zIndex: 12,
          display: 'flex',
          justifyContent: 'flex-end',
          padding: '1rem 1.5rem 0',
        }}
      >
        <div
          style={{
            padding: '0.45rem 1.25rem',
            borderRadius: '999px',
            background: district.bannerBg,
            color: '#ffffff',
            boxShadow: '0 6px 18px rgba(15, 23, 42, 0.25)',
            border: '2px solid rgba(255, 255, 255, 0.45)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', opacity: 0.9 }}>
            DISTRICT 0{district.id}
          </div>
          <div style={{ fontSize: '0.96rem', fontWeight: 800 }}>
            {district.name}
          </div>
        </div>
      </div>

      {/* 4 Module Checkpoints positioned along the winding path */}
      {nodes.map((node, idx) => {
        const topPercent = 28 + idx * 18;
        return (
          <div
            key={node.id}
            style={{
              position: 'absolute',
              top: `${topPercent}%`,
              left: `${node.xPercent}%`,
              transform: 'translate(-50%, -50%)',
              zIndex: 10,
            }}
          >
            <ModuleCheckpoint
              node={node}
              isSelected={selectedNodeId === node.id}
              onSelect={() => onSelectNode(node.id)}
            />
          </div>
        );
      })}
    </section>
  );
}
