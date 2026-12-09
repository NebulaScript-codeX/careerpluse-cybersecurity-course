import { motion } from 'framer-motion';
import { Check, Lock, MapPin, BookOpen } from 'lucide-react';

export default function ModuleCheckpoint({ node, isSelected, onSelect }) {
  const isCompleted = node.status === 'completed';
  const isCurrent = node.status === 'current';
  const isAvailable = node.status === 'available';

  const bg = isCompleted
    ? 'linear-gradient(145deg, #10b981, #059669)'
    : isCurrent
    ? 'linear-gradient(145deg, #f59e0b, #ea580c)'
    : isAvailable
    ? 'linear-gradient(145deg, #6366f1, #4f46e5)'
    : 'linear-gradient(145deg, #64748b, #475569)';

  const ringColor = isSelected
    ? '#ffffff'
    : isCurrent
    ? '#fef3c7'
    : 'rgba(255,255,255,0.75)';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem' }}>
      {isCurrent && (
        <span
          style={{
            fontSize: '0.66rem',
            fontWeight: 800,
            padding: '0.15rem 0.55rem',
            borderRadius: '999px',
            background: '#0f172a',
            color: '#fbbf24',
            border: '1px solid #f59e0b',
            letterSpacing: '0.05em',
            boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
          }}
        >
          YOU ARE HERE
        </span>
      )}

      <motion.button
        type="button"
        onClick={onSelect}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
        animate={isCurrent ? { scale: [1, 1.06, 1] } : undefined}
        transition={isCurrent ? { repeat: Infinity, duration: 2 } : undefined}
        aria-label={`Module ${node.pad}: ${node.title}`}
        style={{
          width: isCurrent ? '62px' : '54px',
          height: isCurrent ? '62px' : '54px',
          borderRadius: '50%',
          background: bg,
          border: `3.5px solid ${ringColor}`,
          boxShadow: isCurrent
            ? '0 0 0 6px rgba(245, 158, 11, 0.3), 0 10px 22px rgba(15, 23, 42, 0.35)'
            : isSelected
            ? '0 0 0 4px rgba(255,255,255,0.45), 0 8px 18px rgba(15, 23, 42, 0.3)'
            : '0 8px 16px rgba(15, 23, 42, 0.28)',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          position: 'relative',
        }}
      >
        {isCompleted ? (
          <Check size={18} strokeWidth={3} />
        ) : isCurrent ? (
          <MapPin size={19} />
        ) : isAvailable ? (
          <BookOpen size={16} />
        ) : (
          <Lock size={15} />
        )}
        <span style={{ fontSize: '0.68rem', fontWeight: 800, fontFamily: 'monospace', marginTop: '1px' }}>
          {node.pad}
        </span>
      </motion.button>

      {/* Title Pill */}
      <div
        style={{
          padding: '0.2rem 0.6rem',
          borderRadius: '8px',
          background: 'rgba(15, 23, 42, 0.88)',
          color: '#f8fafc',
          fontSize: '0.72rem',
          fontWeight: 600,
          maxWidth: '155px',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
        }}
      >
        {node.title}
      </div>
    </div>
  );
}
