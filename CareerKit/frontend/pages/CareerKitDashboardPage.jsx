import { useEffect, useState } from 'react';
import {
  Briefcase,
  Award,
  FileText,
  MessageSquare,
  Compass,
  ExternalLink,
  Download,
  Save,
  Plus,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PortalLayout from '../../../frontend/src/features/portal/components/PortalLayout.jsx';
import { careerKitApi } from '../services/careerKitApi.js';

const TABS = [
  { id: 'paths', label: 'Career Paths', icon: Compass },
  { id: 'certs', label: 'Certifications', icon: Award },
  { id: 'resume', label: 'Resume Builder', icon: FileText },
  { id: 'interview', label: 'Mock Interview', icon: MessageSquare },
  { id: 'jobs', label: 'Job Tracker', icon: Briefcase },
  { id: 'roadmap', label: 'Roadmap', icon: CheckCircle2 },
];

export default function CareerKitDashboardPage() {
  const [tab, setTab] = useState('paths');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [resume, setResume] = useState({});
  const [answers, setAnswers] = useState({});
  const [jobForm, setJobForm] = useState({ company: '', role: '', status: 'Applied', link: '' });

  const loadData = async () => {
    try {
      const res = await careerKitApi.getDashboard();
      setData(res);
      setResume(res.careerProfile?.resume || {});
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to load Career Kit');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSelectPath = async (title) => {
    try {
      await careerKitApi.selectCareerPath(title);
      toast.success(`Career Goal set to ${title}`);
      loadData();
    } catch {
      toast.error('Failed to save career path');
    }
  };

  const handleCertStatus = async (certId, status) => {
    try {
      await careerKitApi.updateCertStatus(certId, status);
      toast.success('Certification status updated');
      loadData();
    } catch {
      toast.error('Failed to update certification');
    }
  };

  const handleSaveResume = async (e) => {
    e.preventDefault();
    try {
      await careerKitApi.saveResume(resume);
      toast.success('Resume saved to database');
      loadData();
    } catch {
      toast.error('Failed to save resume');
    }
  };

  const handleExportResume = () => {
    const md = [
      `# ${resume.fullName || 'Cybersecurity Resume'}`,
      `${resume.email || ''} | ${resume.phone || ''} | ${resume.location || ''}`,
      '',
      '## Professional Summary',
      resume.summary || '',
      '',
      '## Technical Skills',
      resume.skills || '',
      '',
      '## Projects',
      resume.projects || '',
      '',
      '## Certifications',
      resume.certifications || '',
      '',
      '## Education',
      resume.education || '',
    ].join('\n');
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cybersecurity-resume.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmitInterview = async (e) => {
    e.preventDefault();
    const questions = data?.catalogs?.interviewQuestions || [];
    const payload = questions.map((q) => ({ questionId: q.id, text: answers[q.id] || '' }));
    try {
      const res = await careerKitApi.submitInterview(
        data?.careerProfile?.selectedCareerPath || 'SOC Analyst',
        payload
      );
      toast.success(`Mock Interview Evaluated: ${res.score}/100`);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to evaluate interview');
    }
  };

  const handleAddJob = async (e) => {
    e.preventDefault();
    try {
      await careerKitApi.addJob(jobForm);
      setJobForm({ company: '', role: '', status: 'Applied', link: '' });
      toast.success('Application added');
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add application');
    }
  };

  if (loading) {
    return (
      <PortalLayout>
        <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>Loading Career Kit...</div>
      </PortalLayout>
    );
  }

  const cp = data?.careerProfile;
  const catalogs = data?.catalogs;

  return (
    <PortalLayout>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '0.3rem' }}>
            Career Kit &amp; Job Readiness
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            Selected Path: <strong style={{ color: '#38bdf8' }}>{cp?.selectedCareerPath}</strong>
          </p>
        </div>

        <div style={{ padding: '0.75rem 1.15rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid rgba(56, 189, 248, 0.35)' }}>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Career Readiness Score</div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#38bdf8' }}>{data?.readinessScore ?? 0} / 100</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.35rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.7rem' }}>
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className="btn btn-secondary"
              style={{
                padding: '0.48rem 0.85rem',
                fontSize: '0.82rem',
                borderColor: tab === t.id ? '#38bdf8' : undefined,
                color: tab === t.id ? '#38bdf8' : undefined,
              }}
            >
              <Icon size={14} /> {t.label}
            </button>
          );
        })}
      </div>

      {/* 1. Career Paths */}
      {tab === 'paths' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1rem' }}>
          {(catalogs?.careerPaths || []).map((p) => {
            const selected = cp?.selectedCareerPath === p.title;
            return (
              <div key={p.id} style={{ ...cardStyle, borderColor: selected ? '#38bdf8' : undefined, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.75rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.3rem' }}>{p.title}</h2>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '0.6rem' }}>{p.overview}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {p.skills.map((s) => (
                      <span key={s} style={{ padding: '0.15rem 0.5rem', borderRadius: '6px', background: 'rgba(56, 189, 248, 0.12)', color: '#38bdf8', fontSize: '0.74rem' }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectPath(p.title)}
                  className={selected ? 'btn btn-secondary' : 'btn landing-cta-amber'}
                  style={{ padding: '0.5rem 0.9rem', fontSize: '0.82rem' }}
                >
                  {selected ? 'Selected Goal' : 'Set as Career Goal'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* 2. Certifications */}
      {tab === 'certs' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          {(catalogs?.certifications || []).map((c) => (
            <div key={c.certId} style={{ ...cardStyle, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.65rem' }}>
              <div>
                <div style={{ fontSize: '0.74rem', color: '#38bdf8', fontWeight: 700 }}>{c.category} • {c.level}</div>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 700, margin: '0.2rem 0' }}>{c.name}</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Provider: {c.provider}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{c.experienceRequired}</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <select
                  value={c.status}
                  onChange={(e) => handleCertStatus(c.certId, e.target.value)}
                  style={{ ...inputStyle, width: 'auto', padding: '0.35rem 0.6rem', fontSize: '0.78rem' }}
                >
                  <option value="none">Not Tracked</option>
                  <option value="interested">Interested</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <a href={c.officialUrl} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '0.35rem 0.7rem', fontSize: '0.76rem', textDecoration: 'none' }}>
                  Official Site <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. Resume Builder */}
      {tab === 'resume' && (
        <form onSubmit={handleSaveResume} style={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ fontSize: '1.08rem', fontWeight: 700 }}>ATS Cybersecurity Resume Builder</h2>
            <button type="button" onClick={handleExportResume} className="btn btn-secondary" style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem' }}>
              <Download size={14} /> Export Markdown
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
            <input value={resume.fullName || ''} onChange={(e) => setResume({ ...resume, fullName: e.target.value })} placeholder="Full Name" style={inputStyle} />
            <input value={resume.email || ''} onChange={(e) => setResume({ ...resume, email: e.target.value })} placeholder="Email" style={inputStyle} />
            <input value={resume.location || ''} onChange={(e) => setResume({ ...resume, location: e.target.value })} placeholder="Location" style={inputStyle} />
          </div>
          <textarea value={resume.summary || ''} onChange={(e) => setResume({ ...resume, summary: e.target.value })} rows={2} placeholder="Professional Summary..." style={inputStyle} />
          <textarea value={resume.skills || ''} onChange={(e) => setResume({ ...resume, skills: e.target.value })} rows={2} placeholder="Technical Skills (SIEM, Wireshark, Nmap, Python...)" style={inputStyle} />
          <textarea value={resume.projects || ''} onChange={(e) => setResume({ ...resume, projects: e.target.value })} rows={3} placeholder="Cybersecurity Projects & Deliverables..." style={inputStyle} />
          <textarea value={resume.education || ''} onChange={(e) => setResume({ ...resume, education: e.target.value })} rows={2} placeholder="Education & Certifications..." style={inputStyle} />
          <div>
            <button type="submit" className="btn landing-cta-amber" style={{ padding: '0.55rem 1.1rem', fontSize: '0.84rem' }}>
              <Save size={14} /> Save Resume
            </button>
          </div>
        </form>
      )}

      {/* 4. Mock Interview */}
      {tab === 'interview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <form onSubmit={handleSubmitInterview} style={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <h2 style={{ fontSize: '1.08rem', fontWeight: 700 }}>Mock Interview ({cp?.selectedCareerPath})</h2>
            {(catalogs?.interviewQuestions || []).map((q) => (
              <div key={q.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                  [{q.category}] {q.question}
                </label>
                <textarea
                  rows={2}
                  value={answers[q.id] || ''}
                  onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                  placeholder="Write your technical answer..."
                  style={inputStyle}
                />
              </div>
            ))}
            <div>
              <button type="submit" className="btn landing-cta-amber" style={{ padding: '0.55rem 1.15rem', fontSize: '0.84rem' }}>
                Submit &amp; Evaluate
              </button>
            </div>
          </form>

          {(cp?.interviewAttempts || []).length > 0 && (
            <div style={cardStyle}>
              <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.6rem' }}>Previous Attempts</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {cp.interviewAttempts.map((a) => (
                  <div key={a.attemptId} style={{ padding: '0.6rem 0.8rem', borderRadius: '8px', background: '#0b1120', display: 'flex', justifyContent: 'space-between', fontSize: '0.83rem' }}>
                    <span>{a.role} — {a.feedback}</span>
                    <strong style={{ color: '#38bdf8' }}>{a.score}/100</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. Job Tracker */}
      {tab === 'jobs' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <form onSubmit={handleAddJob} style={{ ...cardStyle, display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
            <input value={jobForm.company} onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })} placeholder="Company" required style={{ ...inputStyle, flex: '1 1 160px' }} />
            <input value={jobForm.role} onChange={(e) => setJobForm({ ...jobForm, role: e.target.value })} placeholder="Role (e.g. SOC Analyst Intern)" required style={{ ...inputStyle, flex: '1 1 180px' }} />
            <select value={jobForm.status} onChange={(e) => setJobForm({ ...jobForm, status: e.target.value })} style={{ ...inputStyle, width: 'auto' }}>
              <option value="Interested">Interested</option>
              <option value="Applied">Applied</option>
              <option value="Interview Scheduled">Interview Scheduled</option>
              <option value="Selected">Selected</option>
            </select>
            <button type="submit" className="btn landing-cta-amber" style={{ padding: '0.52rem 0.95rem', fontSize: '0.82rem' }}>
              <Plus size={14} /> Add
            </button>
          </form>

          {(cp?.jobApplications || []).map((j) => (
            <div key={j.appId} style={{ ...cardStyle, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>{j.role}</strong> at {j.company} • <span style={{ color: '#38bdf8' }}>{j.status}</span>
              </div>
              <button type="button" onClick={() => careerKitApi.deleteJob(j.appId).then(loadData)} className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', color: '#ef4444' }}>
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 6. Roadmap */}
      {tab === 'roadmap' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {(catalogs?.roadmap || []).map((r) => {
            const done = (cp?.roadmapCompleted || []).includes(r.id);
            return (
              <div
                key={r.id}
                onClick={() => careerKitApi.toggleRoadmap(r.id).then(loadData)}
                style={{ ...cardStyle, cursor: 'pointer', borderColor: done ? '#10b981' : undefined, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <div>
                  <div style={{ fontSize: '0.74rem', color: '#38bdf8', fontWeight: 700 }}>{r.stage}</div>
                  <div style={{ fontWeight: 700 }}>{r.title}</div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{r.desc}</div>
                </div>
                <CheckCircle2 size={20} color={done ? '#10b981' : 'var(--text-muted)'} />
              </div>
            );
          })}
        </div>
      )}
    </PortalLayout>
  );
}

const cardStyle = {
  padding: '1.2rem',
  borderRadius: '14px',
  background: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
};

const inputStyle = {
  width: '100%',
  padding: '0.52rem 0.75rem',
  borderRadius: '8px',
  background: '#0b1120',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)',
  fontSize: '0.84rem',
};
