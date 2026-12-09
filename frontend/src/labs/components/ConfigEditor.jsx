import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { RotateCcw, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ConfigEditor({ seedData, onEvent }) {
  const [code, setCode] = useState(seedData?.initialContent || '');
  const [validationMsg, setValidationMsg] = useState(null);

  const handleValidate = () => {
    const rules = seedData?.requiredRules || [];
    const missing = rules.filter((r) => !code.includes(r));
    if (missing.length === 0) {
      onEvent({ type: 'modifiedConfig', value: 'valid', source: 'Editor' });
      setValidationMsg({ ok: true, text: `Configuration hardened! Flag: ${seedData.flag}` });
      toast.success('Configuration validated!');
    } else {
      setValidationMsg({ ok: false, text: `Missing required settings: ${missing.join(', ')}` });
      toast.error('Configuration still has insecure settings.');
    }
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          padding: '0.6rem 1rem',
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.82rem',
        }}
      >
        <span style={{ fontFamily: 'monospace', fontWeight: 600 }}>{seedData?.filename}</span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={() => {
              setCode(seedData?.initialContent || '');
              setValidationMsg(null);
            }}
            className="btn btn-secondary"
            style={{ padding: '0.35rem 0.7rem', fontSize: '0.76rem', borderRadius: '7px' }}
          >
            <RotateCcw size={13} /> Reset
          </button>
          <button
            type="button"
            onClick={handleValidate}
            className="btn landing-cta-amber"
            style={{ padding: '0.35rem 0.85rem', fontSize: '0.76rem', borderRadius: '7px' }}
          >
            <CheckCircle2 size={13} /> Validate Config
          </button>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: '260px' }}>
        <Editor
          height="100%"
          language={seedData?.language || 'ini'}
          theme="vs-dark"
          value={code}
          onChange={(val) => setCode(val || '')}
          options={{ minimap: { enabled: false }, fontSize: 13 }}
        />
      </div>

      {validationMsg && (
        <div
          style={{
            padding: '0.75rem 1rem',
            background: validationMsg.ok ? 'rgba(16, 185, 129, 0.12)' : 'rgba(244, 63, 94, 0.12)',
            borderTop: '1px solid var(--border-subtle)',
            fontSize: '0.84rem',
            fontFamily: 'monospace',
            color: validationMsg.ok ? '#10b981' : '#f43f5e',
          }}
        >
          {validationMsg.text}
        </div>
      )}
    </div>
  );
}
