import { useEffect, useMemo, useState } from 'react';
import { Wrench, Search, Star, Clock, ArrowRight } from 'lucide-react';
import PortalLayout from '../../../frontend/src/features/portal/components/PortalLayout.jsx';
import { TOOLS_CATALOG, TOOL_CATEGORIES } from '../../../seed-data/security-tools/toolsCatalog.js';
import { securityToolsApi } from '../services/securityToolsApi.js';
import UniversalToolWorkspace from '../components/UniversalToolWorkspace.jsx';

export default function SecurityToolsDashboardPage() {
  const [selectedTool, setSelectedTool] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('ALL');
  const [favorites, setFavorites] = useState([]);
  const [recentTools, setRecentTools] = useState([]);
  const [completedExercises, setCompletedExercises] = useState([]);

  const loadActivity = async () => {
    try {
      const data = await securityToolsApi.getActivity();
      setFavorites(data.favorites || []);
      setRecentTools(data.recentTools || []);
      setCompletedExercises(data.completedExercises || []);
    } catch {
      // Non-blocking if offline
    }
  };

  useEffect(() => {
    loadActivity();
  }, []);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOOLS_CATALOG.filter((t) => {
      const matchesCat = category === 'ALL' || t.category === category;
      const matchesQ =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.purpose.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [searchQuery, category]);

  const handleToggleFav = async (e, toolId) => {
    e.stopPropagation();
    try {
      const data = await securityToolsApi.toggleFavorite(toolId);
      setFavorites(data.favorites || []);
    } catch {
      // ignore
    }
  };

  return (
    <PortalLayout>
      {selectedTool ? (
        <UniversalToolWorkspace
          tool={selectedTool}
          onBack={() => {
            setSelectedTool(null);
            loadActivity();
          }}
          completedExercises={completedExercises}
          onExerciseCompleted={loadActivity}
        />
      ) : (
        <>
          <div style={{ marginBottom: '1.5rem' }}>
            <h1 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '0.35rem' }}>
              Security Analyst Toolkit
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
              Interactive, hands-on cybersecurity utilities for network, web, cryptography, log analysis, and OSINT.
            </p>
          </div>

          {/* Recently Used */}
          {recentTools.length > 0 && (
            <div style={{ marginBottom: '1.25rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <Clock size={13} /> Recent:
              </span>
              {recentTools.slice(0, 5).map((r) => {
                const found = TOOLS_CATALOG.find((t) => t.id === r.toolId);
                if (!found) return null;
                return (
                  <button
                    key={r.toolId}
                    type="button"
                    onClick={() => setSelectedTool(found)}
                    className="btn btn-secondary"
                    style={{ padding: '0.28rem 0.65rem', fontSize: '0.76rem' }}
                  >
                    {found.name}
                  </button>
                );
              })}
            </div>
          )}

          {/* Search */}
          <div style={{ position: 'relative', marginBottom: '1rem', maxWidth: '420px' }}>
            <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools by name or functionality..."
              style={{
                width: '100%',
                padding: '0.55rem 0.75rem 0.55rem 2.2rem',
                borderRadius: '8px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.86rem',
              }}
            />
          </div>

          {/* Category Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.35rem' }}>
            {TOOL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className="btn btn-secondary"
                style={{
                  padding: '0.38rem 0.75rem',
                  fontSize: '0.78rem',
                  borderColor: category === cat ? 'var(--accent-cyan)' : undefined,
                  color: category === cat ? 'var(--accent-cyan)' : undefined,
                }}
              >
                {cat === 'ALL' ? `All Tools (${TOOLS_CATALOG.length})` : cat}
              </button>
            ))}
          </div>

          {/* Tools Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1rem' }}>
            {filteredTools.map((tool) => {
              const isFav = favorites.includes(tool.id);
              return (
                <div
                  key={tool.id}
                  onClick={() => setSelectedTool(tool)}
                  style={{
                    padding: '1.25rem',
                    borderRadius: '14px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.74rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>
                        <Wrench size={12} /> {tool.category}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleToggleFav(e, tool.id)}
                        style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: isFav ? '#f59e0b' : 'var(--text-muted)' }}
                      >
                        <Star size={15} fill={isFav ? '#f59e0b' : 'none'} />
                      </button>
                    </div>
                    <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.3rem' }}>{tool.name}</h2>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{tool.purpose}</p>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: '#38bdf8', fontWeight: 600 }}>
                    <span>Open Tool</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </PortalLayout>
  );
}
