import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldAlert,
  FolderSearch,
  Terminal,
  Globe,
  Clock,
  NotebookPen,
  CheckSquare,
  FileText,
} from 'lucide-react';
import toast from 'react-hot-toast';
import InvestigationLayout from '../layouts/InvestigationLayout.jsx';
import { investigationApi } from '../services/investigationApi.js';
import EvidenceLockerPanel from '../components/EvidenceLockerPanel.jsx';
import LogAnalyzerPanel from '../components/LogAnalyzerPanel.jsx';
import IpInvestigationPanel from '../components/IpInvestigationPanel.jsx';
import IncidentTimelinePanel from '../components/IncidentTimelinePanel.jsx';
import InvestigationNotesPanel from '../components/InvestigationNotesPanel.jsx';
import FindingsSubmissionPanel from '../components/FindingsSubmissionPanel.jsx';

const TABS = [
  { id: 'overview', label: 'Case Brief', icon: ShieldAlert },
  { id: 'evidence', label: 'Evidence Locker', icon: FolderSearch },
  { id: 'logs', label: 'Log Analyzer', icon: Terminal },
  { id: 'ip', label: 'IP Intel', icon: Globe },
  { id: 'timeline', label: 'Timeline', icon: Clock },
  { id: 'notes', label: 'Notes', icon: NotebookPen },
  { id: 'findings', label: 'Findings & Verdict', icon: CheckSquare },
];

export default function InvestigationWorkspacePage() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [caseData, setCaseData] = useState(null);
  const [finding, setFinding] = useState(null);
  const [evidence, setEvidence] = useState([]);

  const loadAll = async () => {
    try {
      const [details, evData] = await Promise.all([
        investigationApi.getCaseDetails(caseId),
        investigationApi.getEvidence(caseId),
      ]);
      setCaseData(details.case);
      setFinding(details.finding);
      setEvidence(evData.evidence || []);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to load investigation workspace');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [caseId]);

  if (loading) {
    return (
      <InvestigationLayout>
        <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>Loading investigation workspace...</div>
      </InvestigationLayout>
    );
  }

  if (!caseData) {
    return (
      <InvestigationLayout>
        <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>Investigation case not found.</div>
      </InvestigationLayout>
    );
  }

  return (
    <InvestigationLayout>
      {/* Header */}
      <div style={{ marginBottom: '1.25rem' }}>
        <button
          type="button"
          onClick={() => navigate('/course/investigations')}
          className="btn btn-secondary"
          style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem', marginBottom: '0.75rem' }}
        >
          <ArrowLeft size={14} /> Back to Investigations
        </button>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', marginBottom: '0.25rem' }}>
              <span style={{ color: '#38bdf8', fontWeight: 700 }}>{caseData.caseId}</span>
              <span>• {caseData.category}</span>
              <span>• {caseData.severity} Severity</span>
              <span>• {caseData.difficulty}</span>
            </div>
            <h1 style={{ fontSize: '1.45rem', fontWeight: 700 }}>{caseData.title}</h1>
          </div>

          {finding && (
            <button
              type="button"
              onClick={() => navigate(`/course/investigations/${caseId}/report`)}
              className="btn landing-cta-amber"
              style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
            >
              <FileText size={15} /> View Report
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="inv-tabs-strip" style={{ marginBottom: '1.25rem', borderBottom: '1px solid rgba(148, 163, 184, 0.12)' }}>
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inv-tab-btn ${active ? 'active' : ''}`}
            >
              <Icon size={14} /> {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ padding: '1.25rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.45rem' }}>Incident Description</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>{caseData.description}</p>

            {caseData.initialAlert && (
              <div style={{ padding: '0.9rem', borderRadius: '10px', background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.35)' }}>
                <div style={{ fontSize: '0.76rem', color: '#ef4444', fontWeight: 700, marginBottom: '0.2rem' }}>
                  INITIAL SECURITY ALERT • {caseData.initialAlert.alertId} ({caseData.initialAlert.source})
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.94rem', marginBottom: '0.2rem' }}>{caseData.initialAlert.title}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{caseData.initialAlert.summary}</div>
              </div>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            <div style={{ padding: '1.15rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.5rem' }}>Affected Assets</h3>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {(caseData.affectedAssets || []).map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>

            <div style={{ padding: '1.15rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.5rem' }}>Investigation Objectives</h3>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {(caseData.objectives || []).map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'evidence' && (
        <EvidenceLockerPanel caseId={caseId} evidence={evidence} onUpdate={loadAll} />
      )}

      {activeTab === 'logs' && <LogAnalyzerPanel caseId={caseId} />}

      {activeTab === 'ip' && <IpInvestigationPanel caseId={caseId} />}

      {activeTab === 'timeline' && <IncidentTimelinePanel caseId={caseId} />}

      {activeTab === 'notes' && <InvestigationNotesPanel caseId={caseId} evidence={evidence} />}

      {activeTab === 'findings' && (
        <FindingsSubmissionPanel
          caseId={caseId}
          evidence={evidence}
          existingFinding={finding}
          onSubmitted={(f) => setFinding(f)}
        />
      )}
    </InvestigationLayout>
  );
}
