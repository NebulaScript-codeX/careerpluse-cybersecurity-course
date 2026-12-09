import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Play,
  CheckSquare,
  FolderPlus,
  NotebookPen,
  FileText,
  Send,
  Download,
  Trash2,
  Wrench,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PortalLayout from '../../../frontend/src/features/portal/components/PortalLayout.jsx';
import { projectsApi } from '../services/projectsApi.js';

const TABS = [
  { id: 'overview', label: 'Brief & Scenario' },
  { id: 'tasks', label: 'Task Board' },
  { id: 'evidence', label: 'Evidence' },
  { id: 'notes', label: 'Technical Notes' },
  { id: 'report', label: 'Report Builder & Submit' },
];

export default function ProjectWorkspacePage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [project, setProject] = useState(null);
  const [sp, setSp] = useState(null);

  // Evidence form
  const [evTitle, setEvTitle] = useState('');
  const [evContent, setEvContent] = useState('');
  const [evType, setEvType] = useState('Text Evidence');

  // Note form
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');

  // Report state
  const [report, setReport] = useState({
    executiveSummary: '',
    scope: '',
    methodology: '',
    toolsUsed: '',
    technicalAnalysis: '',
    findings: '',
    riskAssessment: '',
    recommendations: '',
    conclusion: '',
  });

  const loadDetail = async () => {
    try {
      const data = await projectsApi.getDetail(projectId);
      setProject(data.project);
      setSp(data.studentProject);
      if (data.studentProject?.report) {
        setReport((prev) => ({ ...prev, ...data.studentProject.report }));
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to load project');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  const handleStart = async () => {
    try {
      const data = await projectsApi.startProject(projectId);
      setSp(data.studentProject);
      toast.success('Project started! Workspace initialized.');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Could not start project');
    }
  };

  const handleTaskChange = async (taskId, status) => {
    try {
      const data = await projectsApi.updateTaskStatus(projectId, taskId, status);
      setSp(data.studentProject);
      toast.success('Task updated');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update task');
    }
  };

  const handleAddEvidence = async (e) => {
    e.preventDefault();
    try {
      await projectsApi.addEvidence(projectId, { title: evTitle, content: evContent, evidenceType: evType });
      setEvTitle('');
      setEvContent('');
      toast.success('Evidence saved');
      loadDetail();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add evidence');
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    try {
      await projectsApi.addNote(projectId, { title: noteTitle, content: noteContent });
      setNoteTitle('');
      setNoteContent('');
      toast.success('Note saved');
      loadDetail();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save note');
    }
  };

  const handleSaveReport = async () => {
    try {
      await projectsApi.saveReport(projectId, report);
      toast.success('Report draft saved');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save report');
    }
  };

  const handleSubmitProject = async () => {
    try {
      await projectsApi.saveReport(projectId, report);
      const data = await projectsApi.submitProject(projectId);
      setSp(data.studentProject);
      toast.success(data.message || 'Project submitted!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Submission failed');
    }
  };

  const handleExportMarkdown = () => {
    if (!project) return;
    const md = [
      `# ${project.projectId}: ${project.title}`,
      `**Category:** ${project.category} | **Difficulty:** ${project.difficulty}`,
      '',
      `## Executive Summary`,
      report.executiveSummary,
      '',
      `## Scope & Methodology`,
      report.scope,
      report.methodology,
      '',
      `## Technical Analysis & Findings`,
      report.technicalAnalysis,
      report.findings,
      '',
      `## Recommendations`,
      report.recommendations,
    ].join('\n');
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.projectId}-report.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <PortalLayout>
        <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>Loading project workspace...</div>
      </PortalLayout>
    );
  }

  if (!project) {
    return (
      <PortalLayout>
        <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>Project not found.</div>
      </PortalLayout>
    );
  }

  return (
    <PortalLayout>
      <div style={{ marginBottom: '1.25rem' }}>
        <button type="button" onClick={() => navigate('/course/projects')} className="btn btn-secondary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
          <ArrowLeft size={14} /> Back to Project Hub
        </button>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>
              {project.projectId} • {project.category} • {project.difficulty} • +{project.xpReward} XP
            </div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{project.title}</h1>
          </div>

          {!sp ? (
            <button type="button" onClick={handleStart} className="btn landing-cta-amber" style={{ padding: '0.6rem 1.2rem', fontSize: '0.86rem' }}>
              <Play size={15} /> Start Project
            </button>
          ) : (
            <span style={{ padding: '0.35rem 0.8rem', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.12)', color: '#10b981', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase' }}>
              Status: {sp.status.replace('_', ' ')}
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.65rem' }}>
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className="btn btn-secondary"
            style={{
              padding: '0.45rem 0.85rem',
              fontSize: '0.82rem',
              borderColor: tab === t.id ? '#38bdf8' : undefined,
              color: tab === t.id ? '#38bdf8' : undefined,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={cardStyle}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.4rem' }}>Real-World Scenario</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{project.scenario}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            <div style={cardStyle}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.45rem' }}>Required Tools</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.75rem' }}>
                {(project.toolsRequired || []).map((t) => (
                  <span key={t} style={{ padding: '0.2rem 0.55rem', borderRadius: '6px', background: 'rgba(56, 189, 248, 0.12)', color: '#38bdf8', fontSize: '0.76rem' }}>
                    {t}
                  </span>
                ))}
              </div>
              <button type="button" onClick={() => navigate('/course/tools')} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.78rem' }}>
                <Wrench size={13} /> Open Security Tools
              </button>
            </div>

            <div style={cardStyle}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.45rem' }}>Expected Deliverables</h3>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {(project.deliverables || []).map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {tab === 'tasks' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {!sp && <div style={{ color: 'var(--text-secondary)' }}>Click "Start Project" above to track tasks.</div>}
          {(project.tasks || []).map((t) => {
            const current = sp?.taskStatuses?.[t.taskId] || 'Not Started';
            return (
              <div key={t.taskId} style={{ ...cardStyle, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <CheckSquare size={15} color="#38bdf8" /> {t.taskId}: {t.title}
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>{t.description}</div>
                </div>
                {sp && (
                  <select
                    value={current}
                    onChange={(e) => handleTaskChange(t.taskId, e.target.value)}
                    style={{ padding: '0.45rem 0.7rem', borderRadius: '8px', background: '#0b1120', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.82rem' }}
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Needs Review">Needs Review</option>
                  </select>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'evidence' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {!sp ? (
            <div style={{ color: 'var(--text-secondary)' }}>Start the project to collect evidence.</div>
          ) : (
            <>
              <form onSubmit={handleAddEvidence} style={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <h3 style={{ fontSize: '0.96rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <FolderPlus size={15} /> Add Project Evidence
                </h3>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <input value={evTitle} onChange={(e) => setEvTitle(e.target.value)} placeholder="Evidence title..." required style={{ ...inputStyle, flex: '1 1 200px' }} />
                  <select value={evType} onChange={(e) => setEvType(e.target.value)} style={inputStyle}>
                    <option value="Text Evidence">Text Evidence</option>
                    <option value="Log Excerpt">Log Excerpt</option>
                    <option value="Configuration Snippet">Configuration Snippet</option>
                    <option value="Tool Output">Tool Output</option>
                  </select>
                </div>
                <textarea value={evContent} onChange={(e) => setEvContent(e.target.value)} rows={3} placeholder="Paste log excerpt, hash, or tool output..." required style={inputStyle} />
                <div>
                  <button type="submit" className="btn landing-cta-amber" style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}>
                    Save Evidence
                  </button>
                </div>
              </form>

              {(sp.evidence || []).map((ev) => (
                <div key={ev.evidenceId} style={cardStyle}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                    <strong>{ev.title} ({ev.evidenceType})</strong>
                    <button type="button" onClick={() => projectsApi.deleteEvidence(projectId, ev.evidenceId).then(loadDetail)} className="btn btn-secondary" style={{ padding: '0.2rem 0.45rem', color: '#ef4444' }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                  <pre style={{ margin: 0, padding: '0.65rem', borderRadius: '8px', background: '#0b1120', fontSize: '0.78rem', overflowX: 'auto' }}>{ev.content}</pre>
                </div>
              ))}
            </>
          )}
        </div>
      )}

      {tab === 'notes' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {!sp ? (
            <div style={{ color: 'var(--text-secondary)' }}>Start the project to save technical notes.</div>
          ) : (
            <>
              <form onSubmit={handleAddNote} style={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <h3 style={{ fontSize: '0.96rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <NotebookPen size={15} /> Add Technical Note
                </h3>
                <input value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} placeholder="Note title..." required style={inputStyle} />
                <textarea value={noteContent} onChange={(e) => setNoteContent(e.target.value)} rows={3} placeholder="Markdown or technical notes..." required style={inputStyle} />
                <div>
                  <button type="submit" className="btn landing-cta-amber" style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}>
                    Save Note
                  </button>
                </div>
              </form>

              {(sp.notes || []).map((n) => (
                <div key={n.noteId} style={cardStyle}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                    <strong>{n.title}</strong>
                    <button type="button" onClick={() => projectsApi.deleteNote(projectId, n.noteId).then(loadDetail)} className="btn btn-secondary" style={{ padding: '0.2rem 0.45rem', color: '#ef4444' }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap' }}>{n.content}</p>
                </div>
              ))}
            </>
          )}
        </div>
      )}

      {tab === 'report' && (
        <div style={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <FileText size={16} /> Professional Report Builder
            </h3>
            <button type="button" onClick={handleExportMarkdown} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
              <Download size={14} /> Export Markdown
            </button>
          </div>

          <ReportField label="Executive Summary *" value={report.executiveSummary} onChange={(v) => setReport({ ...report, executiveSummary: v })} />
          <ReportField label="Scope & Methodology" value={report.methodology} onChange={(v) => setReport({ ...report, methodology: v })} />
          <ReportField label="Technical Analysis & Findings *" value={report.findings} onChange={(v) => setReport({ ...report, findings: v })} />
          <ReportField label="Recommendations *" value={report.recommendations} onChange={(v) => setReport({ ...report, recommendations: v })} />

          {sp && (
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <button type="button" onClick={handleSaveReport} className="btn btn-secondary" style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}>
                Save Draft
              </button>
              <button type="button" onClick={handleSubmitProject} className="btn landing-cta-amber" style={{ padding: '0.55rem 1.2rem', fontSize: '0.84rem' }}>
                <Send size={14} /> Submit Project for Review
              </button>
            </div>
          )}
        </div>
      )}
    </PortalLayout>
  );
}

const cardStyle = {
  padding: '1.2rem',
  borderRadius: '12px',
  background: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
};

const inputStyle = {
  width: '100%',
  padding: '0.55rem 0.75rem',
  borderRadius: '8px',
  background: '#0b1120',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)',
  fontSize: '0.85rem',
};

function ReportField({ label, value, onChange }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
      <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</label>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={3} style={inputStyle} />
    </div>
  );
}
