import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Award, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import InvestigationLayout from '../layouts/InvestigationLayout.jsx';
import { investigationApi } from '../services/investigationApi.js';

export default function InvestigationReportPage() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const data = await investigationApi.getReport(caseId);
        if (mounted) setReport(data.report);
      } catch (err) {
        if (err.response?.status !== 404) {
          toast.error(err.response?.data?.error || 'Failed to load investigation report');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [caseId]);

  const handleDownloadMarkdown = () => {
    if (!report) return;
    const md = [
      `# Cybersecurity Investigation Report: ${report.caseInfo?.caseId} - ${report.caseInfo?.title}`,
      `**Report ID:** ${report.reportId}`,
      `**Completion Date:** ${new Date(report.completionDate).toISOString()}`,
      `**Final Verdict:** ${report.finalVerdict}`,
      `**Investigation Score:** ${report.score}/100`,
      '',
      `## Incident Overview`,
      report.incidentOverview,
      '',
      `## Investigation Summary`,
      report.investigationSummary,
      '',
      `## Attack Classification`,
      report.attackClassification,
      '',
      `## Indicators of Compromise (IoCs)`,
      ...(report.iocs || []).map((i) => `- ${i}`),
      '',
      `## Root Cause`,
      report.rootCause,
      '',
      `## Impact Assessment`,
      report.impactAssessment,
      '',
      `## Recommended Mitigation`,
      report.recommendedMitigation,
      '',
      `## Evidence Examined`,
      ...(report.evidenceExamined || []).map((e) => `- [${e.evidenceId}] ${e.title} (${e.type}) — Mark: ${e.mark}`),
      '',
      `## Analyst Observations`,
      ...(report.observations || []).map((o) => `- **${o.title}** (${o.noteType}): ${o.content}`),
      '',
      `## Incident Timeline`,
      ...(report.timeline || []).map(
        (t) => `- \`${new Date(t.timestamp).toISOString()}\` [${t.severity}] ${t.eventType}: ${t.message}`
      ),
    ].join('\n');

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report.caseInfo?.caseId || 'investigation'}-report.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Report downloaded!');
  };

  if (loading) {
    return (
      <InvestigationLayout>
        <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>Loading investigation report...</div>
      </InvestigationLayout>
    );
  }

  if (!report) {
    return (
      <InvestigationLayout>
        <div
          style={{
            padding: '2rem',
            borderRadius: '14px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '0.85rem',
          }}
        >
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Report Not Generated Yet</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Complete the investigation and submit your <strong>Findings &amp; Verdict</strong> for {caseId} first to generate the report.
          </p>
          <button
            type="button"
            onClick={() => navigate(`/course/investigations/${caseId}`)}
            className="btn landing-cta-amber"
            style={{ padding: '0.55rem 1.1rem', fontSize: '0.85rem' }}
          >
            <ArrowLeft size={14} /> Go to {caseId} Workspace
          </button>
        </div>
      </InvestigationLayout>
    );
  }

  return (
    <InvestigationLayout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <button
          type="button"
          onClick={() => navigate(`/course/investigations/${caseId}`)}
          className="btn btn-secondary"
          style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
        >
          <ArrowLeft size={14} /> Back to Case
        </button>

        <button
          type="button"
          onClick={handleDownloadMarkdown}
          className="btn landing-cta-amber"
          style={{ padding: '0.55rem 1.1rem', fontSize: '0.85rem' }}
        >
          <Download size={15} /> Download Report (.md)
        </button>
      </div>

      <div
        style={{
          padding: '1.75rem',
          borderRadius: '14px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.78rem', color: '#38bdf8', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={15} /> {report.reportId}
            </div>
            <h1 style={{ fontSize: '1.45rem', fontWeight: 700, marginTop: '0.2rem' }}>
              {report.caseInfo?.caseId}: {report.caseInfo?.title}
            </h1>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              Completed: {new Date(report.completionDate).toLocaleString()} • Verdict: <strong>{report.finalVerdict}</strong>
            </div>
          </div>

          <div style={{ padding: '0.6rem 1.1rem', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.12)', color: '#10b981', fontWeight: 700, fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.4rem', height: 'fit-content' }}>
            <Award size={20} /> {report.score} / 100
          </div>
        </div>

        <Section title="Incident Overview" body={report.incidentOverview} />
        <Section title="Investigation Summary" body={report.investigationSummary} />
        <Section title="Attack Classification" body={report.attackClassification} />
        <Section title="Root Cause" body={report.rootCause} />
        <Section title="Impact Assessment" body={report.impactAssessment} />
        <Section title="Recommended Mitigation" body={report.recommendedMitigation} />

        <div>
          <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.45rem' }}>Indicators of Compromise (IoCs)</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {(report.iocs || []).map((ioc) => (
              <span key={ioc} style={{ padding: '0.2rem 0.6rem', borderRadius: '6px', background: 'rgba(239, 68, 68, 0.12)', color: '#ef4444', fontFamily: 'monospace', fontSize: '0.8rem' }}>
                {ioc}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.45rem' }}>Evidence Examined</h3>
          <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            {(report.evidenceExamined || []).map((e) => (
              <li key={e.evidenceId}>
                <strong>{e.evidenceId}</strong> — {e.title} ({e.type}) • Marked: <em>{e.mark}</em>
              </li>
            ))}
          </ul>
        </div>

        {report.observations?.length > 0 && (
          <div>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.45rem' }}>Analyst Observations</h3>
            <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {report.observations.map((o, idx) => (
                <li key={idx}>
                  <strong>{o.title}</strong> ({o.noteType}): {o.content}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </InvestigationLayout>
  );
}

function Section({ title, body }) {
  return (
    <div>
      <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.3rem' }}>{title}</h3>
      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap' }}>{body}</p>
    </div>
  );
}
