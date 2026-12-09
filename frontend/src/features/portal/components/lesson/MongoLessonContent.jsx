import React, { useState } from 'react';
import {
  Copy,
  Check,
  Terminal,
  BookOpen,
  ExternalLink,
  Briefcase,
} from 'lucide-react';

function CopyableCode({ title, code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="l2-code-wrap">
      <div className="l2-code-header">
        <span>{title}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="cp-btn-secondary"
          style={{ padding: '0.22rem 0.55rem', fontSize: '0.72rem' }}
        >
          {copied ? <Check size={13} color="#34d399" /> : <Copy size={13} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="l2-code-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function MongoLessonContent({ lessonData, moduleNumber = '02' }) {
  if (!lessonData) return null;

  const topics = lessonData.topics || [];
  const objectives = lessonData.objectives || [];
  const prerequisites = lessonData.prerequisites || [];
  const lab = lessonData.lab || null;
  const connections = lessonData.connections || [];
  const revisionNotes = lessonData.revisionNotes || [];
  const glossary = lessonData.glossary || [];
  const exercises = lessonData.exercises || [];
  const references = lessonData.references || [];

  const tocItems = [
    ...topics.map((t) => ({ id: t.id, label: `${t.badge ? `${t.badge}. ` : ''}${t.title}` })),
    ...(lab ? [{ id: 'hands-on-lab', label: 'Guided Hands-On Lab' }] : []),
    { id: 'revision-support', label: 'Revision, Glossary & References' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Lesson Overview Card */}
      <section className="cp-card" style={{ borderTop: '3px solid #22d3ee', padding: '1.25rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.75rem' }}>
          <span className="cp-badge cp-badge--blue">
            Module {moduleNumber} · Lesson {String(lessonData.lessonNumber || 1).padStart(2, '0')}
          </span>
          <span className="cp-badge">Difficulty: {lessonData.difficulty || 'Beginner to Intermediate'}</span>
          <span className="cp-badge">Estimated Time: {lessonData.estimatedTime || '75–100 min'}</span>
          <span className="cp-badge cp-badge--orange">+{lessonData.xp || 150} XP</span>
        </div>

        {prerequisites.length > 0 && (
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #cbd5e1)', marginBottom: '0.85rem' }}>
            <strong style={{ color: 'var(--text-primary, #f1f5f9)' }}>Prerequisites:</strong> {prerequisites.join(' · ')}
          </p>
        )}

        {objectives.length > 0 && (
          <div className="cp-subcard" style={{ padding: '0.9rem 1rem', marginBottom: '0.85rem' }}>
            <p className="cp-eyebrow" style={{ marginBottom: '0.45rem' }}>
              Learning Objectives
            </p>
            <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: 'var(--text-primary, #e2e8f0)' }}>
              {objectives.map((obj) => (
                <li key={obj} style={{ marginBottom: '0.28rem' }}>
                  {obj}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="cp-subcard" style={{ padding: '0.9rem 1rem' }}>
          <p className="cp-eyebrow" style={{ marginBottom: '0.5rem' }}>
            Lesson Overview · Subtopics
          </p>
          <div className="l2-overview-grid">
            {tocItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="l2-toc-link">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Topics */}
      {topics.map((topic) => (
        <section key={topic.id} id={topic.id} className="l2-topic-card">
          {topic.badge && (
            <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>
              {topic.badge}
            </span>
          )}
          <h2 className="cp-h2">{topic.title}</h2>

          {(topic.paragraphs || []).map((p, idx) => (
            <p key={idx} style={{ marginTop: 10 }}>
              {p}
            </p>
          ))}

          {topic.table && (
            <div className="cp-table-wrap" style={{ marginTop: '0.9rem' }}>
              <table className="cp-table">
                <thead>
                  <tr>
                    {topic.table.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {topic.table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx}>{cIdx === 0 ? <strong>{cell}</strong> : cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {[
            ...(topic.diagrams || []),
            ...(topic.diagram ? [topic.diagram] : []),
            ...(topic.svgDiagram ? [topic.svgDiagram] : []),
          ].map((diag, dIdx) => (
            <figure key={dIdx} className="l2-diagram-figure">
              <div className="l2-diagram-title">{diag.title}</div>
              <div
                className="l2-diagram-svg-wrap"
                dangerouslySetInnerHTML={{ __html: diag.svg }}
              />
              {diag.caption && diag.caption !== topic.title && (
                <figcaption className="l2-diagram-caption">{diag.caption}</figcaption>
              )}
            </figure>
          ))}

          {(topic.codeBlocks || []).map((cb, cbIdx) => (
            <div key={cbIdx} style={{ marginTop: '0.9rem' }}>
              <CopyableCode title={cb.title} code={cb.code} />
            </div>
          ))}

          {topic.callout && (
            <div
              className={
                topic.callout.variant === 'amber'
                  ? 'cp-callout-orange'
                  : topic.callout.variant === 'emerald'
                  ? 'cp-callout-emerald'
                  : 'cp-callout-blue'
              }
              style={{ marginTop: '0.9rem', fontSize: '0.84rem' }}
            >
              <strong>{topic.callout.title}:</strong> {topic.callout.text}
            </div>
          )}
        </section>
      ))}

      {/* Guided Lab */}
      {lab && (
        <section id="hands-on-lab" className="l2-topic-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: 6 }}>
            <Terminal size={17} color="#22d3ee" />
            <span className="cp-eyebrow">Guided Hands-On Lab · Local Read-Only Inspection</span>
          </div>
          <h2 className="cp-h2">{lab.title}</h2>
          {lab.environment && (
            <p style={{ marginTop: 6, fontSize: '0.84rem', color: 'var(--text-secondary, #cbd5e1)' }}>
              <strong>Environment:</strong> {lab.environment}
            </p>
          )}
          {lab.safetyNote && (
            <div className="cp-callout-orange" style={{ marginTop: '0.75rem', fontSize: '0.84rem' }}>
              <strong>Safety Rule:</strong> {lab.safetyNote}
            </div>
          )}
          {lab.objectives && (
            <ul style={{ marginTop: 8, paddingLeft: '1.25rem', fontSize: '0.86rem' }}>
              {lab.objectives.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          )}
          {lab.commands && <CopyableCode title="bash · local_network_inspect.sh" code={lab.commands} />}
          {(lab.steps || []).length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.85rem' }}>
              {lab.steps.map((s) => (
                <div key={s.step} className="cp-subcard" style={{ padding: '0.85rem 1rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--accent-cyan, #67e8f9)' }}>
                    Step {s.step}: {s.title}
                  </div>
                  {s.command && (
                    <div style={{ marginTop: '0.5rem' }}>
                      <CopyableCode title={`Step ${s.step} Command`} code={s.command} />
                    </div>
                  )}
                  <p style={{ marginTop: '0.45rem', fontSize: '0.83rem', color: 'var(--text-secondary, #cbd5e1)' }}>
                    {s.explanation}
                  </p>
                </div>
              ))}
            </div>
          )}
          {lab.expectedObservations && (
            <div className="cp-callout-blue" style={{ marginTop: '0.75rem', fontSize: '0.84rem' }}>
              <strong>Expected Observations:</strong> {lab.expectedObservations}
            </div>
          )}
          {lab.reflectionQuestions && (
            <div className="cp-subcard" style={{ marginTop: '0.75rem' }}>
              <strong>Reflection Questions:</strong>
              <ol style={{ marginTop: 6, paddingLeft: '1.25rem', fontSize: '0.82rem' }}>
                {lab.reflectionQuestions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
            </div>
          )}
        </section>
      )}

      {/* Revision, Glossary, Exercises & References */}
      <section id="revision-support" className="l2-topic-card">
        <h2 className="cp-h2">Revision Notes, Glossary, Exercises &amp; References</h2>
        {revisionNotes.length > 0 && (
          <div className="cp-callout-emerald" style={{ marginTop: '0.85rem' }}>
            <strong>Key Revision:</strong>
            <ul style={{ marginTop: 6, paddingLeft: '1.2rem', fontSize: '0.84rem' }}>
              {revisionNotes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        )}

        {glossary.length > 0 && (
          <div className="cp-table-wrap" style={{ marginTop: '0.85rem' }}>
            <table className="cp-table">
              <thead>
                <tr>
                  <th>Term</th>
                  <th>Definition</th>
                </tr>
              </thead>
              <tbody>
                {glossary.map((g) => (
                  <tr key={g.term}>
                    <td><strong>{g.term}</strong></td>
                    <td>{g.definition}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {exercises.length > 0 && (
          <div className="cp-subcard" style={{ marginTop: '0.85rem' }}>
            <strong>Practice Exercises:</strong>
            <ol style={{ marginTop: 6, paddingLeft: '1.25rem', fontSize: '0.82rem', color: 'var(--text-secondary, #cbd5e1)' }}>
              {exercises.map((ex) => (
                <li key={ex}>{ex}</li>
              ))}
            </ol>
          </div>
        )}

        {references.length > 0 && (
          <div style={{ marginTop: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: 6 }}>
              <BookOpen size={16} color="#22d3ee" />
              <span className="cp-eyebrow">Authoritative References</span>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.8rem' }}>
              {references.map((ref) => (
                <li key={ref.url}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-cyan, #67e8f9)' }}
                  >
                    <ExternalLink size={13} />
                    <span>{ref.label || ref.title || ref.url}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
