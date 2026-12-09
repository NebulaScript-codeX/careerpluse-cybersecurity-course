import { useState } from 'react';
import { Lock, Unlock, CheckCircle2, XCircle, Lightbulb, Shield } from 'lucide-react';

export default function LeftPanel({
  lab,
  unlockedHints = [],
  onUnlockHint,
  isSolved,
  hasGivenUp,
  onGiveUp,
  submissions = [],
}) {
  const [tab, setTab] = useState('Scenario');
  const [confirmHintIdx, setConfirmHintIdx] = useState(null);

  const solutionUnlocked = isSolved || hasGivenUp;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--bg-card)' }}>
      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'var(--bg-secondary)',
          padding: '0 0.5rem',
        }}
      >
        {['Scenario', 'Hints', 'Solution', 'Submissions'].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            style={{
              padding: '0.65rem 0.85rem',
              background: 'transparent',
              border: 'none',
              borderBottom: `2px solid ${tab === t ? '#f59e0b' : 'transparent'}`,
              color: tab === t ? 'var(--text-primary)' : 'var(--text-muted)',
              fontSize: '0.82rem',
              fontWeight: tab === t ? 700 : 500,
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
        {tab === 'Scenario' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.35rem' }}>{lab.title}</h2>
              <p style={{ color: 'var(--text-secondary)' }}>{lab.scenario}</p>
            </div>

            <div style={{ padding: '0.85rem', borderRadius: '10px', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '0.25rem', fontSize: '0.8rem' }}>
                OBJECTIVE
              </div>
              <div>{lab.objective}</div>
            </div>

            <div>
              <div style={{ fontWeight: 700, marginBottom: '0.35rem' }}>Learning Objectives</div>
              <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)' }}>
                {(lab.learningObjectives || []).map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>
            </div>

            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              <div><strong>Environment:</strong> {lab.environment}</div>
              <div><strong>Allowed Tools:</strong> {(lab.allowedTools || []).join(', ')}</div>
              <div><strong>Submission Format:</strong> <code>AEGIS&#123;...&#125;</code></div>
            </div>
          </div>
        )}

        {tab === 'Hints' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {lab.hints.map((hint, idx) => {
              const isUnlocked = unlockedHints.includes(idx);
              return (
                <div
                  key={idx}
                  style={{
                    padding: '1rem',
                    borderRadius: '10px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <span style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Lightbulb size={15} color="#f59e0b" /> Hint {idx + 1}
                    </span>
                    <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      {isUnlocked ? 'Unlocked' : `Cost: ${hint.cost} XP`}
                    </span>
                  </div>

                  {isUnlocked ? (
                    <p style={{ color: 'var(--text-primary)' }}>{hint.text}</p>
                  ) : confirmHintIdx === idx ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.8rem', color: '#f59e0b' }}>
                        Unlock this hint for {hint.cost} XP?
                      </span>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          type="button"
                          onClick={() => {
                            onUnlockHint(idx);
                            setConfirmHintIdx(null);
                          }}
                          className="btn landing-cta-amber"
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem', borderRadius: '7px' }}
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmHintIdx(null)}
                          className="btn btn-secondary"
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem', borderRadius: '7px' }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmHintIdx(idx)}
                      className="btn btn-secondary"
                      style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem', borderRadius: '8px' }}
                    >
                      <Unlock size={13} /> Unlock Hint ({hint.cost} XP)
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {tab === 'Solution' && (
          <div>
            {solutionUnlocked ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#10b981', fontWeight: 700 }}>
                  <Shield size={16} /> Official Walkthrough
                </div>
                <ol style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)' }}>
                  {lab.solution.steps.map((s, i) => (
                    <li key={i} style={{ marginBottom: '0.4rem' }}>{s}</li>
                  ))}
                </ol>
                <div style={{ padding: '0.85rem', borderRadius: '10px', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}>
                  <strong>Why this matters:</strong> {lab.solution.explanation}
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <Lock size={28} color="var(--text-muted)" style={{ margin: '0 auto 0.75rem' }} />
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Solution is locked until you solve this lab or choose to give up.
                </p>
                <button
                  type="button"
                  onClick={onGiveUp}
                  className="btn btn-secondary"
                  style={{ borderRadius: '8px', fontSize: '0.82rem' }}
                >
                  Give Up &amp; Unlock Solution
                </button>
              </div>
            )}
          </div>
        )}

        {tab === 'Submissions' && (
          <div>
            {submissions.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No submissions yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {submissions.map((sub, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '0.75rem',
                      borderRadius: '9px',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-subtle)',
                      fontSize: '0.8rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: sub.status === 'Accepted' ? '#10b981' : '#f43f5e' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        {sub.status === 'Accepted' ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                        {sub.status}
                      </span>
                      <span>+{sub.xpAwarded} XP</span>
                    </div>
                    <div style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      {sub.timestamp} • Time: {sub.timeTaken}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
