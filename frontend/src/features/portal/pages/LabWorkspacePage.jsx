import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Zap, Play, PanelLeftClose, PanelRightClose } from 'lucide-react';
import toast from 'react-hot-toast';
import { getLabById } from '../../../labs/data/index.js';
import { evaluateLabChecks } from '../../../labs/engine/validationEngine.js';
import { useLabsStore } from '../../../store/labsStore.js';
import LeftPanel from '../../../labs/components/LeftPanel.jsx';
import BottomResultPanel from '../../../labs/components/BottomResultPanel.jsx';
import SimulatedTerminal from '../../../labs/components/SimulatedTerminal.jsx';
import LogViewer from '../../../labs/components/LogViewer.jsx';
import SimulatedBrowser from '../../../labs/components/SimulatedBrowser.jsx';
import ConfigEditor from '../../../labs/components/ConfigEditor.jsx';
import PcapViewer from '../../../labs/components/PcapViewer.jsx';

export default function LabWorkspacePage() {
  const { labId } = useParams();
  const lab = getLabById(labId);

  const {
    solvedLabs,
    unlockedHints,
    givenUpLabs,
    submissions,
    markAttempted,
    unlockHint,
    giveUpLab,
    recordSubmission,
  } = useLabsStore();

  const [activeTab, setActiveTab] = useState(lab?.workspaceTabs?.[0] || 'Terminal');
  const [events, setEvents] = useState([]);
  const [flagInput, setFlagInput] = useState('');
  const [result, setResult] = useState(null);
  const [statusLabel, setStatusLabel] = useState('Not Started');
  const [bottomCollapsed, setBottomCollapsed] = useState(false);
  const [leftWidth, setLeftWidth] = useState(42);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    if (!lab) return;
    markAttempted(lab.id);
    const timer = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [lab?.id]);

  if (!lab) {
    return (
      <div className="container" style={{ padding: '3rem 1.25rem' }}>
        <p>Lab not found.</p>
        <Link to="/course/labs" className="btn btn-secondary">
          Back to Practice Labs
        </Link>
      </div>
    );
  }

  const isSolved = solvedLabs.includes(lab.id);
  const hasGivenUp = givenUpLabs.includes(lab.id);
  const labHints = unlockedHints[lab.id] || [];
  const labSubs = submissions[lab.id] || [];

  const formatTime = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleEvent = (ev) => {
    setEvents((prev) => [...prev, { ...ev, timestamp: Date.now() }]);
    if (statusLabel === 'Not Started') setStatusLabel('In Progress');
  };

  const handleRun = () => {
    const res = evaluateLabChecks(lab, events, flagInput);
    setResult(res);
    setBottomCollapsed(false);
    toast(
      `Validation: ${res.passedCount}/${res.totalCount} checks passed.`,
      { icon: '🔍' }
    );
  };

  const handleSubmit = () => {
    const res = evaluateLabChecks(lab, events, flagInput);
    setResult(res);
    setBottomCollapsed(false);

    const status = res.allPassed ? 'Accepted' : 'Wrong Answer';
    setStatusLabel(status);

    const { awardedXp } = recordSubmission(
      lab.id,
      {
        status,
        timestamp: new Date().toLocaleTimeString(),
        timeTaken: formatTime(elapsedSec),
        hintsUsed: labHints.length,
      },
      lab.xp
    );

    if (res.allPassed) {
      toast.success(
        awardedXp > 0
          ? `Lab Accepted! +${awardedXp} XP awarded!`
          : 'Lab Accepted! (XP already claimed)'
      );
    } else {
      toast.error('Wrong Answer — check validation requirements below.');
    }
  };

  return (
    <div
      className="landing-root"
      style={{
        height: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-primary)',
        color: 'var(--text-primary)',
      }}
    >
      {/* Top Toolbar */}
      <div
        style={{
          padding: '0.6rem 1.15rem',
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <Link
            to="/course/labs"
            className="btn btn-secondary"
            style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem', borderRadius: '8px' }}
          >
            <ArrowLeft size={14} /> Labs
          </Link>
          <span style={{ fontWeight: 700, fontSize: '0.98rem' }}>{lab.title}</span>
          <span style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
            {lab.difficulty}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.82rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
            <Clock size={14} /> {formatTime(elapsedSec)}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.82rem', color: '#f59e0b', fontWeight: 700 }}>
            <Zap size={14} /> {lab.xp} XP
          </span>
          <button
            type="button"
            onClick={() => setLeftWidth((w) => (w === 0 ? 42 : 0))}
            title="Toggle Left Panel"
            className="btn btn-secondary"
            style={{ padding: '0.35rem 0.55rem', borderRadius: '7px' }}
          >
            <PanelLeftClose size={14} />
          </button>
          <button
            type="button"
            onClick={() => setLeftWidth((w) => (w === 100 ? 42 : 100))}
            title="Toggle Right Panel"
            className="btn btn-secondary"
            style={{ padding: '0.35rem 0.55rem', borderRadius: '7px' }}
          >
            <PanelRightClose size={14} />
          </button>
          <button
            type="button"
            onClick={handleRun}
            className="btn btn-secondary"
            style={{ padding: '0.42rem 0.9rem', fontSize: '0.82rem', borderRadius: '8px' }}
          >
            <Play size={13} /> Run
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0, overflow: 'hidden' }}>
        {leftWidth > 0 && (
          <div style={{ width: `${leftWidth}%`, minWidth: '280px', borderRight: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
            <LeftPanel
              lab={lab}
              unlockedHints={labHints}
              onUnlockHint={(idx) => unlockHint(lab.id, idx)}
              isSolved={isSolved}
              hasGivenUp={hasGivenUp}
              onGiveUp={() => giveUpLab(lab.id)}
              submissions={labSubs}
            />
          </div>
        )}

        {leftWidth < 100 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
            {/* Tool Tabs */}
            <div style={{ display: 'flex', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-subtle)', padding: '0 0.5rem' }}>
              {lab.workspaceTabs.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setActiveTab(t)}
                  style={{
                    padding: '0.55rem 0.95rem',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: `2px solid ${activeTab === t ? '#f59e0b' : 'transparent'}`,
                    color: activeTab === t ? 'var(--text-primary)' : 'var(--text-muted)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                  }}
                >
                  {t}
                </button>
              ))}
            </div>

            <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
              {activeTab === 'Terminal' && (
                <SimulatedTerminal seedData={lab.seedData} onEvent={handleEvent} />
              )}
              {activeTab === 'Logs' && (
                <LogViewer seedData={lab.seedData} onEvent={handleEvent} />
              )}
              {activeTab === 'Browser' && (
                <SimulatedBrowser seedData={lab.seedData} onEvent={handleEvent} />
              )}
              {activeTab === 'Editor' && (
                <ConfigEditor seedData={lab.seedData} onEvent={handleEvent} />
              )}
              {activeTab === 'PCAP' && (
                <PcapViewer seedData={lab.seedData} onEvent={handleEvent} />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Validation & Flag Panel */}
      <BottomResultPanel
        collapsed={bottomCollapsed}
        onToggleCollapse={() => setBottomCollapsed((c) => !c)}
        result={result}
        flagInput={flagInput}
        onFlagChange={setFlagInput}
        onSubmitFlag={handleSubmit}
        statusLabel={isSolved ? 'Accepted' : statusLabel}
      />
    </div>
  );
}
