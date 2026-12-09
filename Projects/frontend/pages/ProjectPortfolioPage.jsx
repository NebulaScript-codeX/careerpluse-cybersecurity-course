import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Briefcase, Award } from 'lucide-react';
import toast from 'react-hot-toast';
import PortalLayout from '../../../frontend/src/features/portal/components/PortalLayout.jsx';
import { projectsApi } from '../services/projectsApi.js';

export default function ProjectPortfolioPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadPortfolio = async () => {
    try {
      const data = await projectsApi.getMyPortfolio();
      setItems(data.portfolio || []);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to load portfolio');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPortfolio();
  }, []);

  const handleVisibility = async (projectId, visibility) => {
    try {
      await projectsApi.updateVisibility(projectId, visibility);
      toast.success(`Portfolio visibility set to ${visibility}`);
      loadPortfolio();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update visibility');
    }
  };

  return (
    <PortalLayout>
      <div style={{ marginBottom: '1.5rem' }}>
        <button type="button" onClick={() => navigate('/course/projects')} className="btn btn-secondary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
          <ArrowLeft size={14} /> Back to Project Hub
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Briefcase size={22} color="var(--accent-cyan)" />
          <h1 style={{ fontSize: '1.55rem', fontWeight: 700 }}>My Cybersecurity Portfolio</h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Submitted and approved projects ready to showcase.
        </p>
      </div>

      {loading ? (
        <div style={{ color: 'var(--text-secondary)' }}>Loading portfolio...</div>
      ) : items.length === 0 ? (
        <div style={{ padding: '2rem', borderRadius: '12px', background: 'var(--bg-card)', color: 'var(--text-secondary)' }}>
          No submitted or approved projects yet. Complete a project and submit its report to build your portfolio!
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          {items.map((item) => (
            <div key={item.projectId} style={{ padding: '1.25rem', borderRadius: '14px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem' }}>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>{item.category} • {item.difficulty}</span>
                <span style={{ color: item.status === 'approved' ? '#10b981' : '#f59e0b', fontWeight: 700, textTransform: 'uppercase' }}>
                  {item.status}
                </span>
              </div>
              <h2 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{item.title}</h2>
              {item.score !== null && (
                <div style={{ fontSize: '0.82rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Award size={14} /> Score: {item.score}/100
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.4rem' }}>
                <select
                  value={item.portfolioVisibility}
                  onChange={(e) => handleVisibility(item.projectId, e.target.value)}
                  style={{ padding: '0.35rem 0.6rem', borderRadius: '6px', background: '#0b1120', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.78rem' }}
                >
                  <option value="private">Private</option>
                  <option value="unlisted">Unlisted</option>
                  <option value="public">Public</option>
                </select>
                <button type="button" onClick={() => navigate(`/course/projects/${item.projectId}`)} className="btn btn-secondary" style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem' }}>
                  Open Project
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </PortalLayout>
  );
}
