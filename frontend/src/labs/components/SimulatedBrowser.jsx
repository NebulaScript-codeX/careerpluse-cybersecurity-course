import { useState } from 'react';
import { Globe } from 'lucide-react';

export default function SimulatedBrowser({ seedData, onEvent }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [output, setOutput] = useState(null);

  const isSqli = seedData?.browserType === 'sqli-login';

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.includes("' OR '1'='1") || username.includes("' OR 1=1")) {
      onEvent({ type: 'triggeredBrowserScenario', value: 'sqli-bypass', source: 'Browser' });
      setOutput({
        ok: true,
        title: 'Admin Dashboard (Simulated Bypass)',
        body: `Query executed: SELECT * FROM users WHERE username = '${username}' AND password = '...'\nFlag: ${seedData.flag}`,
      });
    } else {
      setOutput({
        ok: false,
        title: '401 Unauthorized',
        body: 'Invalid username or password.',
      });
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.toLowerCase().includes('<script>')) {
      onEvent({ type: 'triggeredBrowserScenario', value: 'xss-detected', source: 'Browser' });
      setOutput({
        ok: true,
        title: 'Simulated Reflected XSS Triggered (Safely Contained)',
        body: `Unencoded input detected: ${searchQuery}\nFlag: ${seedData.flag}`,
      });
    } else {
      setOutput({
        ok: false,
        title: 'Search Results',
        body: `No results found for "${searchQuery}".`,
      });
    }
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '1rem', gap: '1rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.5rem 0.85rem',
          borderRadius: '8px',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)',
          fontSize: '0.82rem',
          fontFamily: 'monospace',
        }}
      >
        <Globe size={14} color="var(--accent-cyan)" />
        <span>{seedData?.url || 'https://lab.local'}</span>
      </div>

      <div style={{ flex: 1, padding: '1.5rem', borderRadius: '12px', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}>
        {isSqli ? (
          <form onSubmit={handleLogin} style={{ maxWidth: '360px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Legacy Admin Portal</h3>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              style={{ padding: '0.6rem 0.8rem', borderRadius: '8px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              style={{ padding: '0.6rem 0.8rem', borderRadius: '8px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
            />
            <button type="submit" className="btn landing-cta-amber" style={{ borderRadius: '8px' }}>
              Sign In
            </button>
          </form>
        ) : (
          <form onSubmit={handleSearch} style={{ maxWidth: '420px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Internal Knowledge Search</h3>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                style={{ flex: 1, padding: '0.6rem 0.8rem', borderRadius: '8px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
              />
              <button type="submit" className="btn landing-cta-amber" style={{ borderRadius: '8px' }}>
                Search
              </button>
            </div>
          </form>
        )}

        {output && (
          <div
            style={{
              marginTop: '1.25rem',
              padding: '1rem',
              borderRadius: '10px',
              background: 'var(--bg-primary)',
              border: `1px solid ${output.ok ? '#10b981' : 'var(--border-subtle)'}`,
              fontSize: '0.84rem',
              whiteSpace: 'pre-wrap',
            }}
          >
            <div style={{ fontWeight: 700, color: output.ok ? '#10b981' : 'var(--text-primary)', marginBottom: '0.3rem' }}>
              {output.title}
            </div>
            <div style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{output.body}</div>
          </div>
        )}
      </div>
    </div>
  );
}
