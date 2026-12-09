import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, Briefcase, Download, CheckCircle2, AlertCircle, Sparkles, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import PortalLayout from '../components/PortalLayout.jsx';
import { apiClient } from '../../../lib/api/client.js';

export default function CourseCompletionPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [status, setStatus] = useState({
    eligible: false,
    hasProfileName: false,
    studentName: '',
    certificate: null,
  });

  const loadStatus = async () => {
    try {
      const { data } = await apiClient.get('/certificates/status?courseId=cybersecurity');
      setStatus(data);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to load completion status');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  const handleClaim = async () => {
    setClaiming(true);
    try {
      const { data } = await apiClient.post('/certificates/claim', { courseId: 'cybersecurity' });
      setStatus((prev) => ({ ...prev, certificate: data.certificate }));
      toast.success('Certificate claimed successfully!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Could not claim certificate');
    } finally {
      setClaiming(false);
    }
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  const cert = status.certificate;
  const issuedDate = cert?.issuedAt
    ? new Date(cert.issuedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  return (
    <PortalLayout>
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          #cp-certificate-print, #cp-certificate-print * { visibility: visible !important; }
          #cp-certificate-print {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            margin: 0 !important;
            box-shadow: none !important;
          }
        }
        @keyframes cp-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
      `}</style>

      <div style={{ maxWidth: '920px', margin: '0 auto', padding: '1.5rem 1rem' }}>
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            Verifying course completion...
          </div>
        ) : !status.eligible ? (
          <div
            style={{
              padding: '2.5rem',
              borderRadius: '16px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              textAlign: 'center',
            }}
          >
            <Lock size={40} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
            <h1 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              Complete M01–M23 to Unlock Your Certificate
            </h1>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto 1.75rem' }}>
              Finish all required modules and assessments (M01–M23) to unlock your verified
              CareerPlus Master Program Certificate. You can explore the Career Kit anytime.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => navigate('/course/syllabus')}
                style={{
                  padding: '0.75rem 1.4rem',
                  borderRadius: '10px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Go to Syllabus
              </button>
              <button
                type="button"
                onClick={() => navigate('/course/career-kit')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #2563eb, #0ea5e9)',
                  color: '#fff',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <Briefcase size={18} />
                Explore Career Kit
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {/* Celebration Header */}
            <div
              style={{
                padding: '2.5rem 2rem',
                borderRadius: '18px',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(37, 99, 235, 0.14))',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.35rem 0.9rem',
                  borderRadius: '999px',
                  background: 'rgba(16, 185, 129, 0.18)',
                  color: '#34d399',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  marginBottom: '1rem',
                  animation: 'cp-float 3s ease-in-out infinite',
                }}
              >
                <Sparkles size={15} />
                Course Completed
              </div>

              <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
                Congratulations! You&apos;ve Completed the Course!
              </h1>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '640px', margin: '0 auto 1.75rem', lineHeight: 1.6 }}>
                Your cybersecurity learning journey has reached an important milestone. You&apos;ve
                completed the CareerPlus Master Program in Cybersecurity &amp; Ethical Hacking.
              </p>

              {/* Two Primary Actions */}
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                {!cert && status.hasProfileName && (
                  <button
                    type="button"
                    disabled={claiming}
                    onClick={handleClaim}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.85rem 1.6rem',
                      borderRadius: '10px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #10b981, #059669)',
                      color: '#fff',
                      fontWeight: 700,
                      cursor: claiming ? 'wait' : 'pointer',
                    }}
                  >
                    <Award size={18} />
                    {claiming ? 'Generating Certificate...' : 'Claim Your Certificate'}
                  </button>
                )}

                {cert && (
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.85rem 1.6rem',
                      borderRadius: '10px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #10b981, #059669)',
                      color: '#fff',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <Download size={18} />
                    Download Certificate (PDF)
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => navigate('/course/career-kit')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.85rem 1.6rem',
                    borderRadius: '10px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #2563eb, #0ea5e9)',
                    color: '#fff',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <Briefcase size={18} />
                  Explore Career Kit
                </button>
              </div>
            </div>

            {/* Missing Profile Name Warning */}
            {!status.hasProfileName && !cert && (
              <div
                style={{
                  padding: '1.25rem 1.5rem',
                  borderRadius: '12px',
                  background: 'rgba(245, 158, 11, 0.12)',
                  border: '1px solid rgba(245, 158, 11, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <AlertCircle size={20} style={{ color: '#fbbf24', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.95rem' }}>
                    Please complete your profile name before claiming your certificate.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/course/profile')}
                  style={{
                    padding: '0.55rem 1.1rem',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#f59e0b',
                    color: '#111827',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Complete Profile
                </button>
              </div>
            )}

            {/* Certificate Preview */}
            {cert && (
              <div
                id="cp-certificate-print"
                style={{
                  padding: '3rem 2.5rem',
                  borderRadius: '16px',
                  background: 'linear-gradient(180deg, #0f172a, #1e293b)',
                  border: '2px solid #38bdf8',
                  color: '#f8fafc',
                  textAlign: 'center',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.35)',
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#38bdf8', fontWeight: 700, letterSpacing: '0.12em', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1rem' }}>
                  <CheckCircle2 size={16} />
                  Certificate of Completion
                </div>
                <h2 style={{ fontSize: '1.1rem', color: '#94a3b8', fontWeight: 500, marginBottom: '0.75rem' }}>
                  This certifies that
                </h2>
                <div style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontWeight: 800, color: '#ffffff', marginBottom: '0.75rem' }}>
                  {cert.studentName}
                </div>
                <p style={{ color: '#cbd5e1', maxWidth: '560px', margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
                  has successfully completed all required modules and assessments of the{' '}
                  <strong style={{ color: '#38bdf8' }}>{cert.courseTitle}</strong>.
                </p>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    maxWidth: '560px',
                    margin: '2rem auto 0',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid rgba(148, 163, 184, 0.25)',
                    fontSize: '0.85rem',
                    color: '#94a3b8',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                  }}
                >
                  <span>Issued: {issuedDate}</span>
                  <span>Certificate ID: {cert.certificateId}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
