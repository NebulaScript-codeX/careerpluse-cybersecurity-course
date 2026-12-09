import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, CheckCircle2, Award, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import { investigationApi } from '../services/investigationApi.js';

export default function FindingsSubmissionPanel({ caseId, evidence = [], existingFinding, onSubmitted }) {
  const navigate = useNavigate();
  const [summary, setSummary] = useState(existingFinding?.summary || '');
  const [iocsText, setIocsText] = useState((existingFinding?.iocs || []).join(', '));
  const [supportingEvidenceIds, setSupportingEvidenceIds] = useState(
    existingFinding?.supportingEvidenceIds || []
  );
  const [attackClassification, setAttackClassification] = useState(
    existingFinding?.attackClassification || ''
  );
  const [rootCause, setRootCause] = useState(existingFinding?.rootCause || '');
  const [impactAssessment, setImpactAssessment] = useState(
    existingFinding?.impactAssessment || ''
  );
  const [recommendedMitigation, setRecommendedMitigation] = useState(
    existingFinding?.recommendedMitigation || ''
  );
  const [finalVerdict, setFinalVerdict] = useState(existingFinding?.finalVerdict || 'Malicious');
  const [submitting, setSubmitting] = useState(false);

  const toggleEvidence = (id) => {
    setSupportingEvidenceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const iocs = iocsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const data = await investigationApi.submitFindings(caseId, {
        summary,
        iocs,
        supportingEvidenceIds,
        attackClassification,
        rootCause,
        impactAssessment,
        recommendedMitigation,
        finalVerdict,
      });
      toast.success('Findings evaluated & report generated!');
      onSubmitted?.(data.finding);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (existingFinding) {
    const ev = existingFinding.evaluation;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div
          style={{
            padding: '1.5rem',
            borderRadius: '14px',
            background: 'var(--bg-card)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <CheckCircle2 size={24} color="#10b981" />
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Investigation Completed</h3>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Submitted Verdict: <strong>{existingFinding.finalVerdict}</strong> | Expected: <strong>{ev.expectedVerdict}</strong>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '0.5rem 1rem', borderRadius: '10px', background: 'rgba(56, 189, 248, 0.12)', color: '#38bdf8', fontWeight: 700, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={18} /> {ev.score} / {ev.maxScore}
              </div>
              <button
                type="button"
                onClick={() => navigate(`/course/investigations/${caseId}/report`)}
                className="btn landing-cta-amber"
                style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
              >
                <FileText size={15} /> View &amp; Download Report
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.65rem', marginBottom: '1rem' }}>
            <ScorePill label="Verdict Accuracy" val={ev.breakdown?.verdictAccuracy} max={20} />
            <ScorePill label="Evidence ID" val={ev.breakdown?.evidenceIdentification} max={20} />
            <ScorePill label="Attack Class" val={ev.breakdown?.attackClassification} max={20} />
            <ScorePill label="IoC Detection" val={ev.breakdown?.suspiciousActivityDetection} max={15} />
            <ScorePill label="Root Cause" val={ev.breakdown?.rootCauseIdentification} max={15} />
            <ScorePill label="Completeness" val={ev.breakdown?.completeness} max={10} />
          </div>

          <div style={{ padding: '0.9rem', borderRadius: '10px', background: '#0b1120', marginBottom: '0.85rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#38bdf8', marginBottom: '0.35rem' }}>Analyst Feedback</div>
            <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {(ev.feedback || []).map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>

          {ev.explanation && (
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--text-primary)' }}>Official Case Resolution:</strong> {ev.explanation}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: '1.35rem',
        borderRadius: '14px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      <div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.2rem' }}>Submit Final Findings &amp; Verdict</h3>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          Complete all fields below. Once submitted, your investigation will be evaluated and a formal report will be generated.
        </p>
      </div>

      <Field label="Investigation Summary *">
        <textarea
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          rows={3}
          required
          placeholder="Summarize what happened, how it was detected, and key findings..."
          style={inputStyle}
        />
      </Field>

      <Field label="Identified Indicators of Compromise (comma-separated) *">
        <input
          type="text"
          value={iocsText}
          onChange={(e) => setIocsText(e.target.value)}
          required
          placeholder="e.g. 185.220.101.47, deploy, malicious.exe"
          style={inputStyle}
        />
      </Field>

      <Field label="Supporting Evidence *">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {evidence.map((ev) => (
            <label key={ev.evidenceId} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={supportingEvidenceIds.includes(ev.evidenceId)}
                onChange={() => toggleEvidence(ev.evidenceId)}
              />
              <span style={{ color: '#38bdf8', fontWeight: 600 }}>{ev.evidenceId}</span>
              <span>{ev.title}</span>
            </label>
          ))}
        </div>
      </Field>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
        <Field label="Attack Classification *">
          <input
            type="text"
            value={attackClassification}
            onChange={(e) => setAttackClassification(e.target.value)}
            required
            placeholder="e.g. Brute Force Authentication Attack"
            style={inputStyle}
          />
        </Field>

        <Field label="Final Verdict *">
          <select value={finalVerdict} onChange={(e) => setFinalVerdict(e.target.value)} style={inputStyle}>
            <option value="Benign">Benign</option>
            <option value="Suspicious">Suspicious</option>
            <option value="Malicious">Malicious</option>
          </select>
        </Field>
      </div>

      <Field label="Root Cause *">
        <textarea
          value={rootCause}
          onChange={(e) => setRootCause(e.target.value)}
          rows={2}
          required
          placeholder="Explain the underlying vulnerability or misconfiguration..."
          style={inputStyle}
        />
      </Field>

      <Field label="Impact Assessment *">
        <textarea
          value={impactAssessment}
          onChange={(e) => setImpactAssessment(e.target.value)}
          rows={2}
          required
          placeholder="Describe affected assets, accounts, or data..."
          style={inputStyle}
        />
      </Field>

      <Field label="Recommended Mitigation *">
        <textarea
          value={recommendedMitigation}
          onChange={(e) => setRecommendedMitigation(e.target.value)}
          rows={2}
          required
          placeholder="List containment and remediation steps..."
          style={inputStyle}
        />
      </Field>

      <div>
        <button type="submit" disabled={submitting} className="btn landing-cta-amber" style={{ padding: '0.65rem 1.3rem', fontSize: '0.9rem' }}>
          <Send size={15} /> {submitting ? 'Evaluating...' : 'Submit Findings & Generate Report'}
        </button>
      </div>
    </form>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.58rem 0.75rem',
  borderRadius: '8px',
  background: '#0b1120',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)',
  fontSize: '0.86rem',
};

function Field({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
      <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</label>
      {children}
    </div>
  );
}

function ScorePill({ label, val = 0, max }) {
  return (
    <div style={{ padding: '0.55rem 0.75rem', borderRadius: '8px', background: '#0b1120', fontSize: '0.78rem', display: 'flex', justifyContent: 'space-between' }}>
      <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
      <span style={{ fontWeight: 700, color: '#38bdf8' }}>{val}/{max}</span>
    </div>
  );
}
