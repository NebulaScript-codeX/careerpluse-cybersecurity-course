import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Award,
  Zap,
  Flame,
  Shield,
  Save,
  Lock,
  ExternalLink,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PortalLayout from '../../../frontend/src/features/portal/components/PortalLayout.jsx';
import { apiClient } from '../../../frontend/src/lib/api/client.js';

const INTEREST_OPTIONS = [
  'Networking',
  'Linux',
  'Web Security',
  'Ethical Hacking',
  'Cryptography',
  'Digital Forensics',
  'Cloud Security',
  'SOC Operations',
  'Incident Response',
  'DevSecOps',
];

export default function ProfilePage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  // Edit form
  const [form, setForm] = useState({
    fullName: '',
    bio: '',
    location: '',
    collegeUniversity: '',
    careerGoals: '',
    interests: [],
    profileVisibility: 'private',
    careerLinks: { portfolioUrl: '', githubUrl: '', linkedinUrl: '', websiteUrl: '' },
  });

  // Password form
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  const loadProfile = async () => {
    try {
      const { data: res } = await apiClient.get('/api/student/full');
      setData(res);
      const s = res.student || {};
      setForm({
        fullName: s.fullName || '',
        bio: s.bio || '',
        location: s.location || '',
        collegeUniversity: s.collegeUniversity || '',
        careerGoals: s.careerGoals || '',
        interests: s.interests || [],
        profileVisibility: s.profileVisibility || 'private',
        careerLinks: {
          portfolioUrl: s.careerLinks?.portfolioUrl || '',
          githubUrl: s.careerLinks?.githubUrl || '',
          linkedinUrl: s.careerLinks?.linkedinUrl || '',
          websiteUrl: s.careerLinks?.websiteUrl || '',
        },
      });
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await apiClient.put('/api/student/details', form);
      toast.success('Profile updated in database');
      loadProfile();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update profile');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      toast.error('New passwords do not match.');
      return;
    }
    try {
      await apiClient.post('/api/student/password', {
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      });
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      toast.success('Password changed successfully');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Password change failed');
    }
  };

  const toggleInterest = (item) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(item)
        ? prev.interests.filter((i) => i !== item)
        : [...prev.interests, item],
    }));
  };

  if (loading) {
    return (
      <PortalLayout>
        <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>Loading student profile...</div>
      </PortalLayout>
    );
  }

  const student = data?.student;
  const user = data?.user;
  const stats = data?.stats;
  const initials = (student?.fullName || 'SA')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <PortalLayout>
      {/* Profile Header */}
      <div
        style={{
          padding: '1.5rem',
          borderRadius: '16px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          marginBottom: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #38bdf8, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.25rem',
              fontWeight: 800,
              color: '#070b14',
            }}
          >
            {initials}
          </div>
          <div>
            <h1 style={{ fontSize: '1.45rem', fontWeight: 700 }}>{student?.fullName}</h1>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              @{user?.username} • {user?.email} • {student?.studentId}
            </div>
            {student?.bio && (
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{student.bio}</p>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <MiniBadge icon={<Zap size={14} color="#38bdf8" />} label={`Level ${stats?.currentLevel ?? 1}`} value={`${stats?.totalXp ?? 0} XP`} />
          <MiniBadge icon={<Flame size={14} color="#ef4444" />} label="Streak" value={`${stats?.currentStreak ?? 0}d (Best ${stats?.longestStreak ?? 0}d)`} />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        {[
          { id: 'overview', label: 'Overview & Stats', icon: User },
          { id: 'edit', label: 'Edit Profile & Career', icon: Shield },
          { id: 'security', label: 'Account & Security', icon: Lock },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className="btn btn-secondary"
              style={{
                padding: '0.48rem 0.9rem',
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

      {tab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.85rem' }}>
            <StatBox label="Lessons Completed" value={stats?.lessons_completed ?? 0} />
            <StatBox label="Investigations" value={stats?.investigations_completed ?? 0} />
            <StatBox label="CTF Solved" value={stats?.ctf_solved ?? 0} />
            <StatBox label="Projects Submitted" value={stats?.projects_submitted ?? 0} />
            <StatBox label="Tools Used" value={stats?.tools_used ?? 0} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1rem' }}>
            <div style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <h2 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Award size={16} color="#f59e0b" /> Recent Achievements
                </h2>
                <button type="button" onClick={() => navigate('/course/achievements')} className="btn btn-secondary" style={{ padding: '0.28rem 0.65rem', fontSize: '0.75rem' }}>
                  View All <ExternalLink size={12} />
                </button>
              </div>
              {(data?.achievements || []).length === 0 ? (
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>No achievements unlocked yet.</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {data.achievements.map((a) => (
                    <div key={a.code} style={{ padding: '0.55rem 0.75rem', borderRadius: '8px', background: '#0b1120', display: 'flex', justifyContent: 'space-between', fontSize: '0.83rem' }}>
                      <span>{a.title}</span>
                      <span style={{ color: '#f59e0b', fontWeight: 600 }}>+{a.xpReward} XP</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={cardStyle}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem' }}>Recent Activity</h2>
              {(data?.recentActivity || []).length === 0 ? (
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>No XP activity recorded yet.</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {data.recentActivity.map((act) => (
                    <div key={act.id} style={{ padding: '0.55rem 0.75rem', borderRadius: '8px', background: '#0b1120', display: 'flex', justifyContent: 'space-between', fontSize: '0.83rem' }}>
                      <span>{act.title}</span>
                      <span style={{ color: '#10b981', fontWeight: 600 }}>+{act.xp} XP</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'edit' && (
        <form onSubmit={handleSaveProfile} style={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Edit Personal &amp; Career Information</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
            <Field label="Full Name">
              <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required style={inputStyle} />
            </Field>
            <Field label="Location">
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="City, Country" style={inputStyle} />
            </Field>
            <Field label="College / University">
              <input value={form.collegeUniversity} onChange={(e) => setForm({ ...form, collegeUniversity: e.target.value })} style={inputStyle} />
            </Field>
            <Field label="Career Goal">
              <input value={form.careerGoals} onChange={(e) => setForm({ ...form, careerGoals: e.target.value })} style={inputStyle} />
            </Field>
          </div>

          <Field label="Bio / About Me">
            <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={2} style={inputStyle} />
          </Field>

          <Field label="Cybersecurity Interests">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {INTEREST_OPTIONS.map((item) => {
                const active = form.interests.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleInterest(item)}
                    className="btn btn-secondary"
                    style={{
                      padding: '0.32rem 0.7rem',
                      fontSize: '0.76rem',
                      borderColor: active ? '#38bdf8' : undefined,
                      color: active ? '#38bdf8' : undefined,
                    }}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </Field>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.85rem' }}>
            <Field label="GitHub URL">
              <input value={form.careerLinks.githubUrl} onChange={(e) => setForm({ ...form, careerLinks: { ...form.careerLinks, githubUrl: e.target.value } })} placeholder="https://github.com/..." style={inputStyle} />
            </Field>
            <Field label="LinkedIn URL">
              <input value={form.careerLinks.linkedinUrl} onChange={(e) => setForm({ ...form, careerLinks: { ...form.careerLinks, linkedinUrl: e.target.value } })} placeholder="https://linkedin.com/in/..." style={inputStyle} />
            </Field>
          </div>

          <Field label="Profile Visibility">
            <select value={form.profileVisibility} onChange={(e) => setForm({ ...form, profileVisibility: e.target.value })} style={{ ...inputStyle, maxWidth: '220px' }}>
              <option value="private">Private</option>
              <option value="public">Public</option>
            </select>
          </Field>

          <div>
            <button type="submit" className="btn landing-cta-amber" style={{ padding: '0.58rem 1.2rem', fontSize: '0.85rem' }}>
              <Save size={14} /> Save Changes
            </button>
          </div>
        </form>
      )}

      {tab === 'security' && (
        <form onSubmit={handleChangePassword} style={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: '0.85rem', maxWidth: '480px' }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Change Password</h2>
          <Field label="Current Password">
            <input type="password" value={pwForm.currentPassword} onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })} required style={inputStyle} />
          </Field>
          <Field label="New Password (min 6 chars)">
            <input type="password" value={pwForm.newPassword} onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })} required minLength={6} style={inputStyle} />
          </Field>
          <Field label="Confirm New Password">
            <input type="password" value={pwForm.confirmPassword} onChange={(e) => setPwForm({ ...pwForm, confirmPassword: e.target.value })} required minLength={6} style={inputStyle} />
          </Field>
          <div>
            <button type="submit" className="btn landing-cta-amber" style={{ padding: '0.58rem 1.2rem', fontSize: '0.85rem' }}>
              <Lock size={14} /> Update Password
            </button>
          </div>
        </form>
      )}
    </PortalLayout>
  );
}

const cardStyle = {
  padding: '1.25rem',
  borderRadius: '14px',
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

function Field({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
      <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</label>
      {children}
    </div>
  );
}

function MiniBadge({ icon, label, value }) {
  return (
    <div style={{ padding: '0.55rem 0.9rem', borderRadius: '10px', background: '#0b1120', border: '1px solid var(--border-subtle)', fontSize: '0.8rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-muted)', fontSize: '0.72rem' }}>
        {icon} {label}
      </div>
      <div style={{ fontWeight: 700 }}>{value}</div>
    </div>
  );
}

function StatBox({ label, value }) {
  return (
    <div style={{ padding: '0.9rem 1rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>{label}</div>
      <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{value}</div>
    </div>
  );
}
