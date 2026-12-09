import { useState } from 'react';
import {
  Play,
  RotateCcw,
  Copy,
  Download,
  Sparkles,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import toast from 'react-hot-toast';
import {
  analyzeIpAddress,
  calculateSubnet,
  analyzePort,
  analyzeHttpHeaders,
  analyzeUrl,
  decodeJwt,
  analyzeCookie,
  analyzeCors,
  generateHashes,
  identifyHash,
  encodeDecode,
  analyzePasswordStrength,
  generateSecurePassword,
  analyzeLogsLocal,
  analyzeEmailHeadersLocal,
  analyzeSecureCodeLocal,
} from '../utils/localProcessors.js';
import { securityToolsApi } from '../services/securityToolsApi.js';

export default function UniversalToolWorkspace({
  tool,
  onBack,
  completedExercises = [],
  onExerciseCompleted,
}) {
  const [input, setInput] = useState('');
  const [secondary, setSecondary] = useState(tool.secondaryDefault || '');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [running, setRunning] = useState(false);

  const handleLoadExample = () => {
    setInput(tool.sampleInput || '');
    if (tool.secondaryDefault) setSecondary(tool.secondaryDefault);
    setError('');
  };

  const handleReset = () => {
    setInput('');
    setResult(null);
    setError('');
  };

  const handleExecute = async () => {
    setError('');
    setRunning(true);
    try {
      let out;
      switch (tool.id) {
        case 'ip-analyzer':
          out = analyzeIpAddress(input);
          break;
        case 'subnet-calc':
          out = calculateSubnet(input, secondary);
          break;
        case 'dns-lookup': {
          const dnsRes = await securityToolsApi.dnsLookup(input, secondary || 'A');
          out = {
            summary: `Resolved ${dnsRes.type} records for ${dnsRes.domain}`,
            severity: 'Info',
            parsed: dnsRes,
            recommendations: ['Verify DNS records match expected authoritative infrastructure.'],
          };
          break;
        }
        case 'port-analyzer':
          out = analyzePort(input);
          break;
        case 'http-headers':
          out = analyzeHttpHeaders(input);
          break;
        case 'url-analyzer':
          out = analyzeUrl(input);
          break;
        case 'jwt-decoder':
          out = decodeJwt(input);
          break;
        case 'cookie-analyzer':
          out = analyzeCookie(input);
          break;
        case 'cors-analyzer':
          out = analyzeCors(input);
          break;
        case 'hash-generator':
          out = await generateHashes(input);
          break;
        case 'hash-identifier':
          out = identifyHash(input);
          break;
        case 'encode-decode':
          out = encodeDecode(secondary || 'base64_decode', input);
          break;
        case 'password-strength':
          out = analyzePasswordStrength(input);
          break;
        case 'password-generator':
          out = generateSecurePassword(input || 16);
          break;
        case 'log-analyzer':
          out = analyzeLogsLocal(input);
          break;
        case 'email-header-analyzer':
          out = analyzeEmailHeadersLocal(input);
          break;
        case 'secure-code-analyzer':
          out = analyzeSecureCodeLocal(input);
          break;
        default:
          throw new Error('Tool processor not found.');
      }

      setResult(out);
      securityToolsApi.recordUsage(tool.id, tool.name).catch(() => {});

      if (tool.exercise && !completedExercises.includes(tool.exercise.id)) {
        const textBlob = JSON.stringify(out).toLowerCase();
        if (textBlob.includes(tool.exercise.expectedKeyword.toLowerCase())) {
          await securityToolsApi.completeExercise(tool.exercise.id);
          toast.success(`Practical Exercise "${tool.exercise.title}" completed!`);
          onExerciseCompleted?.();
        }
      }
    } catch (err) {
      const msg = err.response?.data?.error || err.message || 'Execution failed.';
      setError(msg);
      toast.error(msg);
    } finally {
      setRunning(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    toast.success('Results copied');
  };

  const handleExport = () => {
    if (!result) return;
    const md = [
      `# ${tool.name} Report`,
      `**Summary:** ${result.summary}`,
      `**Severity:** ${result.severity}`,
      '',
      '## Parsed Output',
      '```json',
      JSON.stringify(result.parsed, null, 2),
      '```',
      '',
      '## Recommendations',
      ...(result.recommendations || []).map((r) => `- ${r}`),
    ].join('\n');
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${tool.id}-report.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <button type="button" onClick={onBack} className="btn btn-secondary" style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}>
          <ArrowLeft size={14} /> All Security Tools
        </button>
        <span style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>{tool.category}</span>
      </div>

      {/* Tool Header */}
      <div style={{ padding: '1.25rem', borderRadius: '14px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.3rem' }}>{tool.name}</h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>{tool.purpose}</p>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <strong>When to use:</strong> {tool.whenToUse}
        </div>

        {tool.exercise && (
          <div style={{ marginTop: '0.85rem', padding: '0.75rem', borderRadius: '10px', background: 'rgba(56, 189, 248, 0.08)', border: '1px solid rgba(56, 189, 248, 0.25)', fontSize: '0.82rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, color: '#38bdf8' }}>
              {completedExercises.includes(tool.exercise.id) && <CheckCircle2 size={14} color="#10b981" />}
              Guided Exercise: {tool.exercise.title}
            </div>
            <div style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{tool.exercise.objective}</div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div style={{ padding: '1.25rem', borderRadius: '14px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>{tool.inputLabel}</label>
          {tool.sampleInput && (
            <button type="button" onClick={handleLoadExample} className="btn btn-secondary" style={{ padding: '0.32rem 0.7rem', fontSize: '0.76rem' }}>
              <Sparkles size={13} /> Load Example
            </button>
          )}
        </div>

        {tool.multiline ? (
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={5}
            placeholder={tool.placeholder}
            style={fieldStyle}
          />
        ) : (
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={tool.placeholder}
            style={fieldStyle}
          />
        )}

        {tool.secondaryLabel && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxWidth: '280px' }}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{tool.secondaryLabel}</label>
            {tool.secondaryOptions ? (
              <select value={secondary} onChange={(e) => setSecondary(e.target.value)} style={fieldStyle}>
                {tool.secondaryOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={secondary}
                onChange={(e) => setSecondary(e.target.value)}
                style={fieldStyle}
              />
            )}
          </div>
        )}

        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button type="button" disabled={running} onClick={handleExecute} className="btn landing-cta-amber" style={{ padding: '0.55rem 1.15rem', fontSize: '0.85rem' }}>
            <Play size={14} /> {running ? 'Analyzing...' : 'Execute / Analyze'}
          </button>
          <button type="button" onClick={handleReset} className="btn btn-secondary" style={{ padding: '0.55rem 0.95rem', fontSize: '0.84rem' }}>
            <RotateCcw size={14} /> Clear
          </button>
        </div>

        {error && (
          <div style={{ padding: '0.75rem', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', color: '#ef4444', fontSize: '0.84rem' }}>
            {error}
          </div>
        )}
      </div>

      {/* Output Area */}
      {result && (
        <div style={{ padding: '1.25rem', borderRadius: '14px', background: 'var(--bg-card)', border: '1px solid rgba(56, 189, 248, 0.35)', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#38bdf8', fontWeight: 700 }}>ANALYSIS RESULT • {result.severity}</div>
              <div style={{ fontSize: '1rem', fontWeight: 700 }}>{result.summary}</div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="button" onClick={handleCopy} className="btn btn-secondary" style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem' }}>
                <Copy size={13} /> Copy
              </button>
              <button type="button" onClick={handleExport} className="btn btn-secondary" style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem' }}>
                <Download size={13} /> Export (.md)
              </button>
            </div>
          </div>

          <pre style={{ margin: 0, padding: '0.85rem', borderRadius: '8px', background: '#0b1120', fontSize: '0.8rem', overflowX: 'auto', color: '#e2e8f0' }}>
            {JSON.stringify(result.parsed, null, 2)}
          </pre>

          {result.recommendations?.length > 0 && (
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>Recommendations</div>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                {result.recommendations.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const fieldStyle = {
  width: '100%',
  padding: '0.58rem 0.75rem',
  borderRadius: '8px',
  background: '#0b1120',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)',
  fontSize: '0.85rem',
  fontFamily: 'monospace',
};
