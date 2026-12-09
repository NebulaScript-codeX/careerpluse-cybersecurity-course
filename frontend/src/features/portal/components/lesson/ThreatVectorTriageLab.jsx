import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, Terminal, RotateCcw } from 'lucide-react';

const TRIAGE_TICKETS = [
  {
    id: 'ticket-101',
    code: 'Ticket #101',
    severity: 'HIGH',
    title: 'Unusual Outbound Transfers from Finance MFT Server',
    description:
      'SOC telemetry flags 4.2 GB of encrypted archive uploads at 03:12 UTC from the third-party Managed File Transfer (MFT) appliance to an unknown external IP following a newly disclosed SQLi CVE.',
    options: [
      {
        id: 'a',
        label: 'Supply-Chain / Third-Party Software Exploitation — Isolate MFT host, apply vendor patch/WAF rule, inspect logs for web shells (Protect & Respond)',
      },
      {
        id: 'b',
        label: 'Routine Marketing Backup — Whitelist the external IP and close the ticket',
      },
      {
        id: 'c',
        label: 'Physical Hardware Failure — Order a replacement SSD for the finance server',
      },
    ],
    correctId: 'a',
    feedback:
      'Spot on! Third-party MFT zero-day exploitation (like MOVEit) requires immediate host isolation, emergency patching/mitigation, and forensic log review.',
  },
  {
    id: 'ticket-102',
    code: 'Ticket #102',
    severity: 'CRITICAL',
    title: 'Legacy Contractor VPN Login Without MFA at 02:15 UTC',
    description:
      'A dormant contractor VPN account (password-only, no MFA) successfully authenticates from a Tor exit node and begins enumerating internal SMB shares.',
    options: [
      {
        id: 'a',
        label: 'Normal Remote Work — Send a welcome email to the contractor',
      },
      {
        id: 'b',
        label: 'Credential Stuffing / Stolen Credentials — Disable the stale account, terminate VPN session, enforce phishing-resistant MFA & network segmentation',
      },
      {
        id: 'c',
        label: 'Browser Cache Corruption — Ask the contractor to clear cookies',
      },
    ],
    correctId: 'b',
    feedback:
      'Correct! Stale accounts without MFA are a classic initial access vector. Disabling the account, killing the session, enforcing MFA, and segmenting internal SMB shares stops lateral movement.',
  },
  {
    id: 'ticket-103',
    code: 'Ticket #103',
    severity: 'MEDIUM',
    title: 'Public Cloud Storage Bucket Exposing Customer Invoices',
    description:
      'An automated cloud posture scan discovers an AWS S3 bucket named "prod-invoices-export" configured with public-read ACLs.',
    options: [
      {
        id: 'a',
        label: 'Cloud Misconfiguration (Cloud Security Domain) — Block public access immediately, audit access logs, and enforce least-privilege IAM',
      },
      {
        id: 'b',
        label: 'OT/ICS PLC Tampering — Reboot the factory floor SCADA controllers',
      },
      {
        id: 'c',
        label: 'DDoS Volumetric Flood — Increase DNS TTL to 7 days',
      },
    ],
    correctId: 'a',
    feedback:
      'Exactly right! Publicly exposed object storage is a Cloud Security misconfiguration. Blocking public ACLs and reviewing access logs contains exposure immediately.',
  },
];

export default function ThreatVectorTriageLab() {
  const [selections, setSelections] = useState({});
  const [checked, setChecked] = useState({});

  const completedCount = TRIAGE_TICKETS.filter(
    (t) => checked[t.id] && selections[t.id] === t.correctId
  ).length;

  const handleSelect = (ticketId, optionId) => {
    setSelections((prev) => ({ ...prev, [ticketId]: optionId }));
    setChecked((prev) => ({ ...prev, [ticketId]: true }));
  };

  const handleReset = () => {
    setSelections({});
    setChecked({});
  };

  return (
    <div className="cp-card">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          marginBottom: '1.1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              border: '1px solid rgba(20, 184, 166, 0.4)',
              background: 'rgba(20, 184, 166, 0.12)',
              color: '#2dd4bf',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Terminal size={18} />
          </div>
          <div>
            <p className="cp-eyebrow" style={{ color: '#2dd4bf' }}>
              Guided Hands-On Lab · Non-Graded Practice
            </p>
            <h4 className="cp-h3" style={{ marginTop: 2 }}>
              SOC Triage Simulator: Classify &amp; Contain Incoming Tickets
            </h4>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span className="cp-badge">
            Triaged: {completedCount} / {TRIAGE_TICKETS.length}
          </span>
          {Object.keys(selections).length > 0 && (
            <button type="button" onClick={handleReset} className="cp-btn-secondary">
              <RotateCcw size={13} />
              Reset
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        {TRIAGE_TICKETS.map((ticket) => {
          const selected = selections[ticket.id];
          const isChecked = Boolean(checked[ticket.id]);
          const isCorrect = selected === ticket.correctId;

          const sevColors =
            ticket.severity === 'CRITICAL'
              ? { bg: 'rgba(244, 63, 94, 0.18)', color: '#fda4af' }
              : ticket.severity === 'HIGH'
              ? { bg: 'rgba(249, 115, 22, 0.18)', color: '#fdba74' }
              : { bg: 'rgba(245, 158, 11, 0.18)', color: '#fcd34d' };

          return (
            <div key={ticket.id} className="cp-subcard">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.45rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'monospace',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '0.15rem 0.5rem',
                    borderRadius: 6,
                    background: '#1e293b',
                    color: 'var(--text-primary, #e2e8f0)',
                  }}
                >
                  {ticket.code}
                </span>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    padding: '0.15rem 0.5rem',
                    borderRadius: 6,
                    background: sevColors.bg,
                    color: sevColors.color,
                  }}
                >
                  {ticket.severity}
                </span>
                <h5 style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary, #ffffff)' }}>
                  {ticket.title}
                </h5>
              </div>

              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary, #cbd5e1)', lineHeight: 1.55, marginBottom: '0.75rem' }}>
                {ticket.description}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {ticket.options.map((opt) => {
                  const isChosen = selected === opt.id;
                  const showRight = isChecked && isChosen && isCorrect;
                  const showWrong = isChecked && isChosen && !isCorrect;
                  const stateClass = showRight
                    ? 'cp-option-btn--correct'
                    : showWrong
                    ? 'cp-option-btn--wrong'
                    : isChosen
                    ? 'cp-option-btn--selected'
                    : '';

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelect(ticket.id, opt.id)}
                      className={`cp-option-btn ${stateClass}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {isChecked && (
                <div
                  style={{
                    marginTop: '0.7rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                    padding: '0.65rem 0.8rem',
                    borderRadius: 8,
                    fontSize: '0.76rem',
                    border: isCorrect
                      ? '1px solid rgba(16, 185, 129, 0.4)'
                      : '1px solid rgba(245, 158, 11, 0.4)',
                    background: isCorrect
                      ? 'rgba(16, 185, 129, 0.1)'
                      : 'rgba(245, 158, 11, 0.1)',
                    color: isCorrect ? '#a7f3d0' : '#fde68a',
                  }}
                >
                  {isCorrect ? (
                    <CheckCircle2 size={15} color="#34d399" style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <AlertTriangle size={15} color="#fbbf24" style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span>
                    {isCorrect
                      ? ticket.feedback
                      : 'Not quite — look closely at the threat vector and select the most accurate classification and containment step.'}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
