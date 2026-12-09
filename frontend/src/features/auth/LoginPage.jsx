import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import BrandLogo from '../../components/layout/BrandLogo.jsx';
import { useAuthStore } from '../../store/authStore.js';

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!username.trim()) next.username = 'Username is required.';
    if (!password) next.password = 'Password is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await login(username.trim(), password, rememberMe);
      toast.success('Login successful! Redirecting to enrollment...');
      navigate('/enrollment', { replace: true });
    } catch (err) {
      const msg = !err?.response
        ? 'Cannot connect to backend server. Make sure backend is running on port 5000.'
        : err.response.data?.error || 'Invalid credentials. Please try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2.5rem 1.25rem',
        background: 'var(--bg-primary)',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '430px',
          padding: '2.25rem 2rem',
          borderRadius: '18px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          boxShadow: '0 20px 50px rgba(2, 6, 23, 0.35)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{ display: 'inline-block', marginBottom: '1rem' }}>
            <BrandLogo />
          </div>
          <h1
            style={{
              fontSize: '1.45rem',
              fontWeight: 700,
              marginBottom: '0.35rem',
            }}
          >
            Student Portal Login
          </h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Sign in to verify your eligibility and enroll in the Cybersecurity
            program.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Username */}
          <div style={{ marginBottom: '1.1rem' }}>
            <label
              htmlFor="login-username"
              style={{
                display: 'block',
                fontSize: '0.84rem',
                fontWeight: 600,
                marginBottom: '0.4rem',
                color: 'var(--text-primary)',
              }}
            >
              Username
            </label>
            <div style={{ position: 'relative' }}>
              <User
                size={16}
                color="var(--text-muted)"
                style={{
                  position: 'absolute',
                  left: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                }}
              />
              <input
                id="login-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                autoComplete="username"
                style={{
                  width: '100%',
                  padding: '0.7rem 0.9rem 0.7rem 2.45rem',
                  borderRadius: '10px',
                  background: 'var(--bg-secondary)',
                  border: `1px solid ${
                    errors.username ? 'var(--accent-rose)' : 'var(--border-subtle)'
                  }`,
                  color: 'var(--text-primary)',
                  fontSize: '0.92rem',
                  outline: 'none',
                }}
              />
            </div>
            {errors.username && (
              <div
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--accent-rose)',
                  marginTop: '0.3rem',
                }}
              >
                {errors.username}
              </div>
            )}
          </div>

          {/* Password */}
          <div style={{ marginBottom: '1rem' }}>
            <label
              htmlFor="login-password"
              style={{
                display: 'block',
                fontSize: '0.84rem',
                fontWeight: 600,
                marginBottom: '0.4rem',
                color: 'var(--text-primary)',
              }}
            >
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={16}
                color="var(--text-muted)"
                style={{
                  position: 'absolute',
                  left: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                }}
              />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                style={{
                  width: '100%',
                  padding: '0.7rem 2.6rem 0.7rem 2.45rem',
                  borderRadius: '10px',
                  background: 'var(--bg-secondary)',
                  border: `1px solid ${
                    errors.password ? 'var(--accent-rose)' : 'var(--border-subtle)'
                  }`,
                  color: 'var(--text-primary)',
                  fontSize: '0.92rem',
                  outline: 'none',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  right: '0.75rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && (
              <div
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--accent-rose)',
                  marginTop: '0.3rem',
                }}
              >
                {errors.password}
              </div>
            )}
          </div>

          {/* Remember Me */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.5rem',
            }}
          >
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>

            <Link
              to="/"
              style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}
            >
              Back to Home
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn landing-cta-amber"
            style={{
              width: '100%',
              padding: '0.78rem 1.25rem',
              borderRadius: '10px',
              fontSize: '0.95rem',
            }}
          >
            {loading ? (
              <>
                <Loader2 size={16} className="spin" />
                Signing in...
              </>
            ) : (
              <>
                Sign In &amp; Continue
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>
      </div>
    </main>
  );
}
