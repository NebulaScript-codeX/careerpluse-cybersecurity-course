import React, { useState } from 'react';
import { Shield, Eye, Search, Zap, RotateCcw, Compass } from 'lucide-react';

const NIST_FUNCTIONS = [
  {
    id: 'govern',
    name: 'Govern (GV)',
    badge: 'Core Hub · CSF 2.0',
    accent: '#fbbf24',
    summary:
      'Establishes cybersecurity risk strategy, executive accountability, policies, and third-party/supply-chain governance across the entire organization.',
    controls: [
      'Board-level risk appetite & security policy ownership',
      'Third-party / vendor risk reviews (e.g., MFT & SaaS tools)',
      'Roles, responsibilities, and regulatory alignment (ISO 27001 / GDPR)',
    ],
  },
  {
    id: 'identify',
    name: 'Identify (ID)',
    badge: 'Asset & Risk Mapping',
    accent: '#38bdf8',
    summary:
      'Maintains visibility over all hardware, software, data flows, identities, and business-critical dependencies so defenders know what must be protected.',
    controls: [
      'Complete asset & software inventory (SBOMs, endpoints, cloud APIs)',
      'Data classification (PII, PHI, intellectual property)',
      'Threat intelligence & vulnerability prioritization',
    ],
  },
  {
    id: 'protect',
    name: 'Protect (PR)',
    badge: 'Preventive Controls',
    accent: '#60a5fa',
    summary:
      'Implements technical and administrative safeguards to reduce the likelihood and blast radius of an attack.',
    controls: [
      'Phishing-resistant MFA & least-privilege IAM',
      'Network segmentation (VLANs / Zero Trust boundaries)',
      'Patch management, encryption at rest/in transit, and WAF rules',
    ],
  },
  {
    id: 'detect',
    name: 'Detect (DE)',
    badge: 'Continuous Monitoring',
    accent: '#2dd4bf',
    summary:
      'Continuously analyzes telemetry from endpoints, networks, and cloud logs to spot anomalies and active intrusions quickly.',
    controls: [
      'Centralized SIEM / log aggregation (/var/log/auth.log, CloudTrail)',
      'EDR behavioral alerting & impossible-travel detection',
      'Automated threat-hunting rules for lateral movement',
    ],
  },
  {
    id: 'respond',
    name: 'Respond (RS)',
    badge: 'Containment & Triage',
    accent: '#fb923c',
    summary:
      'Executes incident playbooks to contain compromised hosts, revoke credentials, preserve forensic evidence, and coordinate stakeholders.',
    controls: [
      'Host isolation & immediate credential/token revocation',
      'Forensic triage & root-cause timeline reconstruction',
      'Legal, executive, and customer breach notifications',
    ],
  },
  {
    id: 'recover',
    name: 'Recover (RC)',
    badge: 'Resilience & Restore',
    accent: '#34d399',
    summary:
      'Restores impaired services safely from clean, immutable backups and feeds lessons learned back into Governance and Protection.',
    controls: [
      'Immutable, offline/air-gapped backup restoration',
      'Post-incident verification & re-hardening before cutover',
      'Blameless post-mortem & control updates',
    ],
  },
];

const ICON_MAP = {
  govern: Compass,
  identify: Search,
  protect: Shield,
  detect: Eye,
  respond: Zap,
  recover: RotateCcw,
};

export default function NistCsfDiagram() {
  const [selectedId, setSelectedId] = useState('govern');
  const active = NIST_FUNCTIONS.find((f) => f.id === selectedId) || NIST_FUNCTIONS[0];
  const ActiveIcon = ICON_MAP[active.id] || Shield;

  return (
    <div className="cp-card">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          marginBottom: '1rem',
        }}
      >
        <div>
          <p className="cp-eyebrow">Interactive Architecture Diagram</p>
          <h4 className="cp-h3" style={{ marginTop: 2 }}>
            NIST Cybersecurity Framework (CSF) 2.0 — 6 Core Functions
          </h4>
        </div>
        <span className="cp-badge">Click any function to inspect controls</span>
      </div>

      {/* Govern Hub Banner */}
      <button
        type="button"
        onClick={() => setSelectedId('govern')}
        style={{
          width: '100%',
          marginBottom: '0.85rem',
          borderRadius: 10,
          padding: '0.8rem 1rem',
          textAlign: 'left',
          border:
            selectedId === 'govern'
              ? '2px solid #fbbf24'
              : '1px solid rgba(251, 191, 36, 0.35)',
          background:
            selectedId === 'govern'
              ? 'rgba(251, 191, 36, 0.16)'
              : 'rgba(251, 191, 36, 0.08)',
          color: '#fde68a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 700, fontSize: '0.9rem' }}>
          <Compass size={18} color="#fbbf24" />
          <span>Govern (GV)</span>
        </div>
        <span
          style={{
            fontSize: '0.7rem',
            fontWeight: 600,
            padding: '0.2rem 0.55rem',
            borderRadius: 6,
            background: 'rgba(251, 191, 36, 0.2)',
          }}
        >
          Core Hub · CSF 2.0
        </span>
      </button>

      {/* Operational Lifecycle 5 Functions */}
      <div className="cp-grid-5">
        {NIST_FUNCTIONS.slice(1).map((fn, idx) => {
          const Icon = ICON_MAP[fn.id] || Shield;
          const isSelected = selectedId === fn.id;
          return (
            <button
              key={fn.id}
              type="button"
              onClick={() => setSelectedId(fn.id)}
              style={{
                borderRadius: 10,
                padding: '0.75rem',
                textAlign: 'left',
                border: isSelected
                  ? `2px solid ${fn.accent}`
                  : '1px solid rgba(148, 163, 184, 0.16)',
                background: isSelected ? 'rgba(30, 41, 59, 0.95)' : '#0b1120',
                color: 'var(--text-primary, #f1f5f9)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.45rem',
                }}
              >
                <Icon size={16} color={fn.accent} />
                <span style={{ fontSize: '0.68rem', fontFamily: 'monospace', color: '#64748b' }}>
                  0{idx + 2}
                </span>
              </div>
              <div style={{ fontSize: '0.84rem', fontWeight: 700 }}>{fn.name}</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: 2 }}>{fn.badge}</div>
            </button>
          );
        })}
      </div>

      {/* Selected Function Details */}
      <div className="cp-subcard" style={{ marginTop: '0.9rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.55rem' }}>
          <div
            style={{
              padding: '0.45rem',
              borderRadius: 8,
              border: `1px solid ${active.accent}`,
              background: 'rgba(15, 23, 42, 0.9)',
              color: active.accent,
              display: 'inline-flex',
            }}
          >
            <ActiveIcon size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff' }}>{active.name}</div>
            <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{active.badge}</div>
          </div>
        </div>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #cbd5e1)', lineHeight: 1.6, marginBottom: '0.7rem' }}>
          {active.summary}
        </p>
        <p className="cp-eyebrow" style={{ fontSize: '0.68rem', color: '#94a3b8', marginBottom: '0.35rem' }}>
          Key Engineering Controls
        </p>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          {active.controls.map((ctrl) => (
            <li
              key={ctrl}
              style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary, #cbd5e1)' }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: active.accent,
                  marginTop: 7,
                  flexShrink: 0,
                }}
              />
              <span>{ctrl}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
