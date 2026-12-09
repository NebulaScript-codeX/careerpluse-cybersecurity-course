import { useState, useRef, useEffect } from 'react';

const KNOWN_COMMANDS = [
  'help', 'ls', 'cd', 'pwd', 'cat', 'grep', 'head', 'tail', 'history',
  'clear', 'whoami', 'id', 'nmap', 'ss', 'netstat', 'curl', 'whois',
  'hydra', 'john', 'sqlmap', 'tcpdump', 'chmod', 'ufw', 'ps',
];

export default function SimulatedTerminal({ seedData, onEvent }) {
  const [lines, setLines] = useState([
    'CareerPluse Simulated Security Shell (Isolated Sandbox)',
    'Type `help` to list available commands.',
  ]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const files = seedData?.files || {};
  const customCommands = seedData?.commands || {};

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistIdx(-1);

    const parts = trimmed.split(/\s+/);
    const base = parts[0];
    const arg = parts.slice(1).join(' ');

    if (base === 'clear') {
      setLines([]);
      return;
    }

    let output = '';
    if (customCommands[trimmed]) {
      output = customCommands[trimmed];
    } else if (base === 'help') {
      output = `Available commands: ${KNOWN_COMMANDS.join(', ')}`;
    } else if (base === 'ls') {
      output = Object.keys(files).join('  ') || '(empty)';
    } else if (base === 'pwd') {
      output = '/home/student/lab';
    } else if (base === 'whoami') {
      output = 'student';
    } else if (base === 'id') {
      output = 'uid=1000(student) gid=1000(student) groups=1000(student)';
    } else if (base === 'history') {
      output = cmdHistory.slice().reverse().map((c, i) => `${i + 1}  ${c}`).join('\n');
    } else if (base === 'cat') {
      if (!arg) {
        output = 'cat: missing file operand';
      } else if (files[arg]) {
        output = files[arg];
        onEvent({ type: 'readFile', value: arg, source: 'Terminal' });
      } else {
        output = `cat: ${arg}: No such file or directory`;
      }
    } else if (base === 'grep') {
      output = arg ? `grep: searched for "${arg}" in lab files` : 'Usage: grep <pattern> <file>';
    } else if (KNOWN_COMMANDS.includes(base)) {
      output = `${base}: simulated usage — check lab hints for exact target parameters.`;
    } else {
      output = `${base}: command not found`;
    }

    onEvent({ type: 'ranCommand', value: trimmed, source: 'Terminal' });
    setLines((prev) => [...prev, `student@lab:~$ ${trimmed}`, output]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIdx = Math.min(cmdHistory.length - 1, histIdx + 1);
      if (cmdHistory[nextIdx] !== undefined) {
        setHistIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = histIdx - 1;
      if (nextIdx < 0) {
        setHistIdx(-1);
        setInput('');
      } else if (cmdHistory[nextIdx] !== undefined) {
        setHistIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(input.trim()));
      if (match) setInput(match + ' ');
    }
  };

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: '#060a14',
        color: '#e2e8f0',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        fontSize: '0.84rem',
        padding: '1rem',
      }}
    >
      <div style={{ flex: 1, overflowY: 'auto', whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
        {lines.map((line, i) => (
          <div
            key={i}
            style={{
              color: line.startsWith('student@lab') ? '#f59e0b' : '#cbd5e1',
              marginBottom: '0.2rem',
            }}
          >
            {line}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingTop: '0.6rem', borderTop: '1px solid rgba(148,163,184,0.16)' }}>
        <span style={{ color: '#10b981', fontWeight: 700 }}>student@lab:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type command (e.g. help, ls, nmap...)"
          autoFocus
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#f8fafc',
            fontFamily: 'inherit',
            fontSize: 'inherit',
          }}
        />
      </div>
    </div>
  );
}
