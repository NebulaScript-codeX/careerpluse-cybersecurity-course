import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  ShieldCheck,
  UserCheck,
  Save,
  ArrowRight,
  Loader2,
  Sparkles,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { studentApi } from '../../lib/api/studentApi.js';
import { useAuthStore } from '../../store/authStore.js';

const inputStyle = {
  width: '100%',
  padding: '0.62rem 0.85rem',
  borderRadius: '9px',
  background: 'var(--bg-secondary)',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)',
  fontSize: '0.9rem',
  outline: 'none',
};

const labelStyle = {
  display: 'block',
  fontSize: '0.8rem',
  fontWeight: 600,
  color: 'var(--text-secondary)',
  marginBottom: '0.35rem',
};

const sectionCardStyle = {
  padding: '1.5rem',
  borderRadius: '14px',
  background: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  marginBottom: '1.25rem',
};

export default function EnrollmentPage() {
  const navigate = useNavigate();
  const { setStudent, setEnrollment } = useAuthStore();

  const [form, setForm] = useState(null);
  const [eligibility, setEligibility] = useState(null);
  const [enrollmentData, setEnrollmentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [enrolling, setEnrolling] = useState(false);
  const [enrolledSuccess, setEnrolledSuccess] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadData() {
      setLoading(true);
      try {
        const [{ student }, eligRes, statusRes] = await Promise.all([
          studentApi.getProfile(),
          studentApi.checkEligibility('cybersecurity'),
          studentApi.getEnrollmentStatus('cybersecurity'),
        ]);
        if (!active) return;
        setForm(student);
        setStudent(student);
        setEligibility(eligRes);
        if (statusRes.enrolled) {
          setEnrollmentData(statusRes.enrollment);
          setEnrollment(statusRes.enrollment);
          setEnrolledSuccess(true);
        }
      } catch (err) {
        toast.error(
          err?.response?.data?.error || 'Failed to load student profile.'
        );
      } finally {
        if (active) setLoading(false);
      }
    }
    loadData();
    return () => {
      active = false;
    };
  }, [setStudent, setEnrollment]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!form.fullName?.trim() || !form.email?.trim() || !form.phoneNumber?.trim()) {
      toast.error('Full Name, Email, and Phone Number are required.');
      return;
    }

    setSaving(true);
    try {
      const { student: updated } = await studentApi.updateProfile(form);
      setForm(updated);
      setStudent(updated);
      const eligRes = await studentApi.checkEligibility('cybersecurity');
      setEligibility(eligRes);
      toast.success('Profile updated and eligibility re-verified.');
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleEnroll = async () => {
    setEnrolling(true);
    try {
      const res = await studentApi.enrollFreeCourse('cybersecurity');
      setEnrollmentData(res.enrollment);
      setEnrollment(res.enrollment);
      setEnrolledSuccess(true);
      toast.success(
        res.alreadyEnrolled
          ? 'You are already enrolled in this course!'
          : 'Successfully enrolled in Carrer-Pluse Cybersecurity!'
      );
    } catch (err) {
      toast.error(
        err?.response?.data?.error || 'Enrollment failed. Please check eligibility.'
      );
    } finally {
      setEnrolling(false);
    }
  };

  if (loading || !form) {
    return (
      <main className="container" style={{ padding: '3rem 1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Loader2 size={18} />
          <span>Loading your profile and eligibility...</span>
        </div>
      </main>
    );
  }

  if (enrolledSuccess && enrollmentData) {
    return (
      <main
        className="container"
        style={{ padding: '3.5rem 1.25rem', maxWidth: '680px' }}
      >
        <div
          style={{
            padding: '2.5rem 2rem',
            borderRadius: '18px',
            background: 'var(--bg-card)',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'rgba(16, 185, 129, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem',
            }}
          >
            <CheckCircle2 size={30} color="#10b981" />
          </div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            Enrollment Confirmed!
          </h1>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.95rem',
              marginBottom: '1.5rem',
            }}
          >
            Welcome, <strong>{form.fullName}</strong>. Your free enrollment in{' '}
            <strong>{enrollmentData.courseName}</strong> is active.
          </p>

          <div
            style={{
              padding: '1rem 1.25rem',
              borderRadius: '12px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              textAlign: 'left',
              fontSize: '0.86rem',
              marginBottom: '1.75rem',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.65rem',
            }}
          >
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Student ID:</span>{' '}
              <strong>{enrollmentData.studentId}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Status:</span>{' '}
              <strong style={{ color: '#10b981' }}>
                {enrollmentData.enrollmentStatus}
              </strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Fee:</span>{' '}
              <strong>{enrollmentData.enrollmentFee}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Type:</span>{' '}
              <strong>{enrollmentData.enrollmentType}</strong>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/course')}
            className="btn landing-cta-amber"
            style={{ padding: '0.8rem 1.6rem', borderRadius: '10px' }}
          >
            Go to Student Dashboard
            <ArrowRight size={16} />
          </button>
        </div>
      </main>
    );
  }

  return (
    <main
      className="container"
      style={{ padding: '2.5rem 1.25rem 4rem', maxWidth: '960px' }}
    >
      {/* Student Identity Header */}
      <div
        style={{
          padding: '1.5rem',
          borderRadius: '16px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-strong)',
          marginBottom: '1.75rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '12px',
              background: 'rgba(245, 158, 11, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <UserCheck size={22} color="#f59e0b" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
              {form.fullName}
            </h1>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Student ID: <strong>{form.studentId}</strong> • {form.email}
            </div>
          </div>
        </div>
        <span
          style={{
            fontSize: '0.78rem',
            fontWeight: 600,
            padding: '0.35rem 0.8rem',
            borderRadius: '999px',
            background: 'rgba(99, 102, 241, 0.14)',
            color: '#818cf8',
          }}
        >
          Pre-filled from Database
        </span>
      </div>

      {/* Pre-filled 5-Section Enrollment Form */}
      <form onSubmit={handleSaveProfile}>
        {/* 1. Personal Information */}
        <section style={sectionCardStyle}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>
            1. Personal Information
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
            }}
          >
            <div>
              <label style={labelStyle}>Student ID</label>
              <input style={{ ...inputStyle, opacity: 0.7 }} value={form.studentId} disabled />
            </div>
            <div>
              <label style={labelStyle}>Full Name *</label>
              <input
                style={inputStyle}
                value={form.fullName || ''}
                onChange={(e) => handleChange('fullName', e.target.value)}
                required
              />
            </div>
            <div>
              <label style={labelStyle}>Email *</label>
              <input
                type="email"
                style={inputStyle}
                value={form.email || ''}
                onChange={(e) => handleChange('email', e.target.value)}
                required
              />
            </div>
            <div>
              <label style={labelStyle}>Phone Number *</label>
              <input
                style={inputStyle}
                value={form.phoneNumber || ''}
                onChange={(e) => handleChange('phoneNumber', e.target.value)}
                required
              />
            </div>
            <div>
              <label style={labelStyle}>Date of Birth</label>
              <input
                type="date"
                style={inputStyle}
                value={form.dateOfBirth || ''}
                onChange={(e) => handleChange('dateOfBirth', e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Country</label>
              <input
                style={inputStyle}
                value={form.country || ''}
                onChange={(e) => handleChange('country', e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>State</label>
              <input
                style={inputStyle}
                value={form.state || ''}
                onChange={(e) => handleChange('state', e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>City</label>
              <input
                style={inputStyle}
                value={form.city || ''}
                onChange={(e) => handleChange('city', e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* 2. Educational Background */}
        <section style={sectionCardStyle}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>
            2. Educational Background
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
            }}
          >
            <div>
              <label style={labelStyle}>Highest Qualification</label>
              <input
                style={inputStyle}
                value={form.highestQualification || ''}
                onChange={(e) => handleChange('highestQualification', e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Current Education Status</label>
              <input
                style={inputStyle}
                value={form.currentEducationStatus || ''}
                onChange={(e) => handleChange('currentEducationStatus', e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>College / University</label>
              <input
                style={inputStyle}
                value={form.collegeUniversity || ''}
                onChange={(e) => handleChange('collegeUniversity', e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Stream / Specialization</label>
              <input
                style={inputStyle}
                value={form.streamSpecialization || ''}
                onChange={(e) => handleChange('streamSpecialization', e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Current Year / Semester</label>
              <input
                style={inputStyle}
                value={form.currentYearSemester || ''}
                onChange={(e) => handleChange('currentYearSemester', e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* 3. Professional Background */}
        <section style={sectionCardStyle}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>
            3. Professional Background
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1rem',
            }}
          >
            <div>
              <label style={labelStyle}>Professional Status</label>
              <input
                style={inputStyle}
                value={form.professionalStatus || ''}
                onChange={(e) => handleChange('professionalStatus', e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Work Experience</label>
              <input
                style={inputStyle}
                value={form.workExperience || ''}
                onChange={(e) => handleChange('workExperience', e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* 4. Technical Knowledge */}
        <section style={sectionCardStyle}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>
            4. Technical Knowledge
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1rem',
            }}
          >
            <div>
              <label style={labelStyle}>Programming Knowledge</label>
              <input
                style={inputStyle}
                value={form.programmingKnowledge || ''}
                onChange={(e) => handleChange('programmingKnowledge', e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Technical Skill Level</label>
              <input
                style={inputStyle}
                value={form.technicalSkillLevel || ''}
                onChange={(e) => handleChange('technicalSkillLevel', e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Cybersecurity Knowledge</label>
              <input
                style={inputStyle}
                value={form.cybersecurityKnowledge || ''}
                onChange={(e) => handleChange('cybersecurityKnowledge', e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Previous Cybersecurity Experience</label>
              <input
                style={inputStyle}
                value={form.previousCybersecurityExperience || ''}
                onChange={(e) =>
                  handleChange('previousCybersecurityExperience', e.target.value)
                }
              />
            </div>
          </div>
        </section>

        {/* 5. Career Goals */}
        <section style={sectionCardStyle}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>
            5. Career Goals
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem',
            }}
          >
            <div>
              <label style={labelStyle}>Reason for Joining</label>
              <input
                style={inputStyle}
                value={form.reasonForJoining || ''}
                onChange={(e) => handleChange('reasonForJoining', e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Career Goals</label>
              <input
                style={inputStyle}
                value={form.careerGoals || ''}
                onChange={(e) => handleChange('careerGoals', e.target.value)}
              />
            </div>
          </div>

          <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="submit"
              disabled={saving}
              className="btn btn-secondary"
              style={{ borderRadius: '9px' }}
            >
              <Save size={15} />
              {saving ? 'Saving...' : 'Save Profile Updates'}
            </button>
          </div>
        </section>
      </form>

      {/* Eligibility Verification & Free Enrollment */}
      {eligibility && (
        <section
          style={{
            padding: '1.65rem',
            borderRadius: '16px',
            background: 'var(--bg-card)',
            border: `1px solid ${
              eligibility.eligible
                ? 'rgba(16, 185, 129, 0.35)'
                : 'rgba(244, 63, 94, 0.35)'
            }`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              marginBottom: '1rem',
            }}
          >
            {eligibility.eligible ? (
              <ShieldCheck size={22} color="#10b981" />
            ) : (
              <XCircle size={22} color="#f43f5e" />
            )}
            <h2 style={{ fontSize: '1.12rem', fontWeight: 700 }}>
              Course Eligibility Verification:{' '}
              <span style={{ color: eligibility.eligible ? '#10b981' : '#f43f5e' }}>
                {eligibility.eligible ? 'Eligible' : 'Not Eligible'}
              </span>
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '0.75rem',
              marginBottom: '1.25rem',
            }}
          >
            {eligibility.checks.map((c) => (
              <div
                key={c.criterion}
                style={{
                  padding: '0.75rem 0.9rem',
                  borderRadius: '10px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.82rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontWeight: 600,
                    marginBottom: '0.2rem',
                  }}
                >
                  {c.passed ? (
                    <CheckCircle2 size={14} color="#10b981" />
                  ) : (
                    <XCircle size={14} color="#f43f5e" />
                  )}
                  <span>{c.criterion}</span>
                </div>
                <div style={{ color: 'var(--text-muted)' }}>{c.detail}</div>
              </div>
            ))}
          </div>

          {!eligibility.eligible && (
            <div style={{ color: '#f43f5e', fontSize: '0.9rem' }}>
              {eligibility.reasons.join(' ')}
            </div>
          )}

          {eligibility.eligible && (
            <div
              style={{
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                  Course Name: Carrer-Pluse Cybersecurity &amp; Ethical Hacking
                </div>
                <div
                  style={{
                    fontSize: '0.86rem',
                    color: 'var(--text-secondary)',
                    marginTop: '0.25rem',
                  }}
                >
                  Enrollment Fee: <strong style={{ color: '#10b981' }}>FREE</strong> •
                  Enrollment Type: <strong>Free Enrollment</strong>
                </div>
              </div>

              <button
                type="button"
                onClick={handleEnroll}
                disabled={enrolling}
                className="btn landing-cta-amber"
                style={{ padding: '0.85rem 1.6rem', borderRadius: '10px' }}
              >
                <Sparkles size={16} />
                {enrolling ? 'Enrolling...' : 'Enroll Now – Free'}
              </button>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
