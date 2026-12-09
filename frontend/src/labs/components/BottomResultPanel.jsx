import { CheckCircle2, XCircle, ChevronDown, ChevronUp, Send } from 'lucide-react';

export default function BottomResultPanel({
  collapsed,
  onToggleCollapse,
  result,
  flagInput,
  onFlagChange,
  onSubmitFlag,
  statusLabel,
}) {
  return (
    <div
      style={{
        borderTop: '1px solid var(--border-strong)',
        background: 'var(--bg-secondary)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header Bar */}
      <div
        style={{
          padding: '0.55rem 1rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <button
          type="button"
          onClick={onToggleCollapse}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-primary)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.84rem',
            fontWeight: 700,
          }}
        >
          {collapsed ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          <span>Validation &amp; Flag Submission</span>
          <span
            style={{
              fontSize: '0.74rem',
              padding: '0.15rem 0.5rem',
              borderRadius: '999px',
              background:
                statusLabel === 'Accepted'
                  ? 'rgba(16, 185, 129, 0.16)'
                  : statusLabel === 'Wrong Answer'
                  ? 'rgba(244, 63, 94, 0.16)'
                  : 'rgba(148, 163, 184, 0.16)',
              color:
                statusLabel === 'Accepted'
                  ? '#10b981'
                  : statusLabel === 'Wrong Answer'
                  ? '#f43f5e'
                  : 'var(--text-muted)',
            }}
          >
            {statusLabel}
          </span>
        </button>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmitFlag();
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: '1 1 280px', maxWidth: '460px' }}
        >
          <input
            value={flagInput}
            onChange={(e) => onFlagChange(e.target.value)}
            placeholder="Enter flag: AEGIS{...}"
            style={{
              flex: 1,
              padding: '0.45rem 0.75rem',
              borderRadius: '8px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontFamily: 'monospace',
              fontSize: '0.82rem',
            }}
          />
          <button
            type="submit"
            className="btn landing-cta-amber"
            style={{ padding: '0.45rem 0.95rem', fontSize: '0.82rem', borderRadius: '8px' }}
          >
            <Send size={13} /> Submit
          </button>
        </form>
      </div>

      {/* Collapsible Checks Body */}
      {!collapsed && result && (
        <div
          style={{
            padding: '0.75rem 1rem 1rem',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          {result.checks.map((c) => (
            <div
              key={c.id}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.4rem 0.75rem',
                borderRadius: '8px',
                background: 'var(--bg-card)',
                border: `1px solid ${c.passed ? 'rgba(16, 185, 129, 0.35)' : 'var(--border-subtle)'}`,
                fontSize: '0.8rem',
              }}
            >
              {c.passed ? (
                <CheckCircle2 size={14} color="#10b981" />
              ) : (
                <XCircle size={14} color="#f43f5e" />
              )}
              <span>{c.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
