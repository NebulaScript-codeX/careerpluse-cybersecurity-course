import React, { useState } from 'react';
import {
  ShieldAlert,
  Copy,
  Check,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Layers,
  Globe,
} from 'lucide-react';
import NistCsfDiagram from './NistCsfDiagram.jsx';
import ThreatVectorTriageLab from './ThreatVectorTriageLab.jsx';

const AUTH_LOG_SNIPPET = `# Inspecting suspicious SSH authentication activity on an edge Linux host
grep "Failed password\\|Accepted password" /var/log/auth.log | tail -n 6

Dec 04 02:14:01 prod-edge-01 sshd[4821]: Failed password for invalid user admin from 185.220.101.44 port 51922 ssh2
Dec 04 02:14:03 prod-edge-01 sshd[4825]: Failed password for invalid user deploy from 185.220.101.44 port 51930 ssh2
Dec 04 02:14:05 prod-edge-01 sshd[4829]: Failed password for root from 185.220.101.44 port 51941 ssh2
Dec 04 02:14:09 prod-edge-01 sshd[4833]: Accepted password for backup-svc from 185.220.101.44 port 51958 ssh2`;

const CORE_DOMAINS = [
  {
    domain: 'Network & Perimeter Security',
    scope: 'Firewalls, VLAN segmentation, DNS, VPN/Zero Trust Network Access (ZTNA), IDS/IPS',
    artifact: 'Packet captures (PCAP), firewall ACLs, NetFlow telemetry',
  },
  {
    domain: 'Application Security (AppSec)',
    scope: 'Secure SDLC, OWASP Top 10, API auth, SAST/DAST, dependency & container scanning',
    artifact: 'Source code PRs, CI/CD security gates, SBOMs',
  },
  {
    domain: 'Cloud Security',
    scope: 'AWS/Azure/GCP IAM least privilege, storage ACLs, KMS encryption, workload posture',
    artifact: 'CloudTrail logs, IAM policy JSON, Terraform/IaC plans',
  },
  {
    domain: 'Operational Technology (OT / ICS)',
    scope: 'PLCs, SCADA HMIs, power grids, water treatment, manufacturing safety systems',
    artifact: 'Modbus/DNP3 telemetry, air-gapped zone diagrams',
  },
  {
    domain: 'Governance, Risk & Compliance (GRC)',
    scope: 'Security policies, third-party vendor risk, ISO 27001, NIST CSF 2.0, GDPR/SOC 2',
    artifact: 'Risk registers, audit evidence, vendor questionnaires',
  },
  {
    domain: 'Incident Response & Forensics (DFIR)',
    scope: 'SOC triage, threat hunting, containment, memory/disk forensics, recovery',
    artifact: '/var/log/auth.log, EDR timelines, root-cause reports',
  },
];

const CAREER_CONNECTIONS = [
  {
    role: 'SOC Analyst (Tier 1 / Tier 2)',
    focus: 'Monitors SIEM alerts, triages /var/log/auth.log & EDR telemetry, and executes Detect/Respond playbooks.',
  },
  {
    role: 'Application Security Engineer',
    focus: 'Prevents flaws like SQL injection (the MOVEit root cause) before code ships to production.',
  },
  {
    role: 'Cloud Security Architect',
    focus: 'Designs Zero Trust IAM boundaries, segmented VPCs, and immutable backup architectures.',
  },
  {
    role: 'GRC & Third-Party Risk Lead',
    focus: 'Maps organizational risk to NIST CSF 2.0 Govern and vets critical software vendors.',
  },
];

const L1_LEARNING_OBJECTIVES = [
  'Define cybersecurity through the CIA Triad, Defense in Depth, and trust boundaries.',
  'Map defensive controls across the six NIST CSF 2.0 functions (Govern, Identify, Protect, Detect, Respond, Recover).',
  'Distinguish core security domains (Network, AppSec, Cloud, OT/ICS, GRC, DFIR) and their real-world telemetry.',
  'Analyze supply-chain cascades (MOVEit CVE-2023-34362) and triage SSH brute-force signals in /var/log/auth.log.',
];

const L1_TOC_ITEMS = [
  { id: 'l1-s21', label: '2.1 Defining Cybersecurity & NIST CSF 2.0' },
  { id: 'l1-s22', label: '2.2 Scope, Core Domains & /var/log/auth.log' },
  { id: 'l1-s23', label: '2.3 Threat Landscape & MOVEit Case Study' },
  { id: 'l1-lab', label: '3. Guided SOC Triage Lab (Tickets #101–#103)' },
  { id: 'l1-career', label: '4. CareerPlus Connections' },
  { id: 'l1-takeaways', label: '5. Key Takeaways' },
  { id: 'l1-refs', label: '8. Authoritative References' },
];

export default function M01L1Content() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(AUTH_LOG_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Lesson Overview Card */}
      <section className="cp-card" style={{ borderTop: '3px solid #22d3ee', padding: '1.25rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.75rem' }}>
          <span className="cp-badge cp-badge--blue">Module 01 · Lesson 01 of 05</span>
          <span className="cp-badge">Difficulty: Beginner</span>
          <span className="cp-badge">Estimated Time: ~20 min</span>
          <span className="cp-badge cp-badge--orange">+150 XP</span>
        </div>

        <div className="cp-subcard" style={{ padding: '0.9rem 1rem', marginBottom: '0.85rem' }}>
          <p className="cp-eyebrow" style={{ marginBottom: '0.45rem' }}>
            Learning Objectives
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: 'var(--text-primary, #e2e8f0)' }}>
            {L1_LEARNING_OBJECTIVES.map((obj) => (
              <li key={obj} style={{ marginBottom: '0.28rem' }}>
                {obj}
              </li>
            ))}
          </ul>
        </div>

        <div className="cp-subcard" style={{ padding: '0.9rem 1rem' }}>
          <p className="cp-eyebrow" style={{ marginBottom: '0.5rem' }}>
            Lesson Overview · Subtopics
          </p>
          <div className="l2-overview-grid">
            {L1_TOC_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="l2-toc-link">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2.1 Defining Cybersecurity */}
      <section id="l1-s21" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div className="cp-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Layers size={15} />
          <span>Section 2.1 · Foundations</span>
        </div>
        <h2 className="cp-h2">
          What is Cybersecurity? Risk, Trust Boundaries &amp; NIST CSF 2.0
        </h2>
        <p style={{ fontSize: '0.94rem', lineHeight: 1.7, color: 'var(--text-secondary, #cbd5e1)' }}>
          Cybersecurity is the engineering and governance discipline of protecting{' '}
          <strong style={{ color: '#fff' }}>Confidentiality, Integrity, and Availability (CIA)</strong>{' '}
          across digital systems, networks, and physical-cyber infrastructure so adversaries cannot
          steal, corrupt, or disrupt critical operations. Rather than relying on a single security
          product, modern defenders design layered controls—
          <strong style={{ color: '#fff' }}>Defense in Depth</strong>—around every trust boundary.
        </p>

        <div className="cp-grid-3">
          <div className="cp-card" style={{ padding: '1rem' }}>
            <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', color: '#60a5fa' }}>
              Confidentiality
            </div>
            <p style={{ marginTop: 6, fontSize: '0.78rem', color: 'var(--text-secondary, #cbd5e1)', lineHeight: 1.55 }}>
              Ensuring sensitive data (PII, credentials, trade secrets) is accessible only to
              authorized identities via encryption and least-privilege access.
            </p>
          </div>
          <div className="cp-card" style={{ padding: '1rem' }}>
            <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', color: '#2dd4bf' }}>
              Integrity
            </div>
            <p style={{ marginTop: 6, fontSize: '0.78rem', color: 'var(--text-secondary, #cbd5e1)', lineHeight: 1.55 }}>
              Guaranteeing code, firmware, logs, and financial records cannot be silently tampered
              with in transit or at rest.
            </p>
          </div>
          <div className="cp-card" style={{ padding: '1rem' }}>
            <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', color: '#fb923c' }}>
              Availability
            </div>
            <p style={{ marginTop: 6, fontSize: '0.78rem', color: 'var(--text-secondary, #cbd5e1)', lineHeight: 1.55 }}>
              Keeping systems resilient against ransomware, DDoS, and operational failures through
              redundancy and immutable backups.
            </p>
          </div>
        </div>

        <NistCsfDiagram />
      </section>

      {/* 2.2 Scope & Core Domains */}
      <section id="l1-s22" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div className="cp-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Globe size={15} />
          <span>Section 2.2 · Scope &amp; Core Domains</span>
        </div>
        <h2 className="cp-h2">Core Cybersecurity Domains &amp; Real-World Telemetry</h2>
        <p style={{ fontSize: '0.94rem', lineHeight: 1.7, color: 'var(--text-secondary, #cbd5e1)' }}>
          Cybersecurity spans enterprise IT, cloud-native APIs, and physical Operational Technology
          (OT/ICS). Each domain owns distinct attack surfaces and produces specific defensive
          telemetry.
        </p>

        <div className="cp-table-wrap">
          <table className="cp-table">
            <thead>
              <tr>
                <th>Domain</th>
                <th>Primary Scope</th>
                <th>Key Telemetry / Artifacts</th>
              </tr>
            </thead>
            <tbody>
              {CORE_DOMAINS.map((row) => (
                <tr key={row.domain}>
                  <td style={{ fontWeight: 700, color: 'var(--text-primary, #ffffff)' }}>{row.domain}</td>
                  <td>{row.scope}</td>
                  <td style={{ fontFamily: 'monospace', color: '#94a3b8', fontSize: '0.76rem' }}>
                    {row.artifact}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="cp-code-block">
          <div className="cp-code-header">
            <span>/var/log/auth.log · SSH Brute-Force &amp; Compromise Signal</span>
            <button type="button" onClick={handleCopy} className="cp-btn-secondary">
              {copied ? (
                <>
                  <Check size={14} color="#34d399" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="cp-code-pre">
            <code>{AUTH_LOG_SNIPPET}</code>
          </pre>
        </div>
      </section>

      {/* 2.3 Threat Landscape & MOVEit Case Study */}
      <section id="l1-s23" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div
          className="cp-eyebrow"
          style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#fb923c' }}
        >
          <ShieldAlert size={15} />
          <span>Section 2.3 · Threat Landscape &amp; Case Study</span>
        </div>
        <h2 className="cp-h2">Modern Threat Landscape &amp; The MOVEit Supply-Chain Cascade</h2>

        <div className="cp-callout-orange">
          <div className="cp-eyebrow" style={{ color: '#fdba74' }}>
            Real-World Case Study · CVE-2023-34362
          </div>
          <h3 className="cp-h3" style={{ marginTop: 4 }}>
            MOVEit Transfer Zero-Day &amp; Third-Party Risk
          </h3>
          <p style={{ marginTop: 8, fontSize: '0.86rem', color: 'var(--text-primary, #e2e8f0)', lineHeight: 1.65 }}>
            In May 2023, attackers exploited a critical zero-day SQL injection vulnerability (
            <code
              style={{
                background: '#1e293b',
                padding: '0.1rem 0.4rem',
                borderRadius: 5,
                fontSize: '0.78rem',
                color: '#fed7aa',
              }}
            >
              CVE-2023-34362
            </code>
            ) in Progress Software&apos;s MOVEit Managed File Transfer (MFT) application. Because
            thousands of banks, healthcare providers, and government agencies trusted MOVEit to
            exchange sensitive files, a single third-party software flaw cascaded into a massive
            global supply-chain breach affecting over 2,700 organizations and tens of millions of
            individuals.
          </p>
          <p style={{ marginTop: 8, fontSize: '0.78rem', color: '#94a3b8', lineHeight: 1.55 }}>
            <strong style={{ color: 'var(--text-primary, #e2e8f0)' }}>Defensive Takeaway:</strong> Even organizations with
            hardened endpoints remain exposed when third-party edge appliances lack strict WAF
            filtering, network egress restrictions, and continuous anomaly monitoring.
          </p>
        </div>

        <div className="cp-card">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
              marginBottom: '0.85rem',
            }}
          >
            <h3 className="cp-h3">Enterprise Breach Impact Benchmarks</h3>
            <span className="cp-badge">Illustrative / Reference Figures</span>
          </div>
          <div className="cp-grid-3">
            <div className="cp-subcard">
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fdba74' }}>~$4.9M</div>
              <div style={{ marginTop: 4, fontSize: '0.74rem', color: '#94a3b8' }}>
                Illustrative global average data breach cost benchmark (industry reports)
              </div>
            </div>
            <div className="cp-subcard">
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#93c5fd' }}>
                Top 3 Vectors
              </div>
              <div style={{ marginTop: 4, fontSize: '0.74rem', color: '#94a3b8' }}>
                Stolen credentials, phishing, and unpatched edge/third-party vulnerabilities
              </div>
            </div>
            <div className="cp-subcard">
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#5eead4' }}>
                3rd-Party Risk
              </div>
              <div style={{ marginTop: 4, fontSize: '0.74rem', color: '#94a3b8' }}>
                Supply-chain &amp; vendor compromises consistently multiply downstream blast radius
              </div>
            </div>
          </div>
        </div>

        <div className="cp-callout-rose">
          <div className="cp-eyebrow" style={{ color: '#fda4af' }}>
            Common Beginner Misconception · Avoid the &ldquo;Tool Collector&rdquo; Trap
          </div>
          <p style={{ marginTop: 6, fontSize: '0.85rem', color: 'var(--text-primary, #f1f5f9)', lineHeight: 1.6 }}>
            Buying an EDR agent or memorizing 50 scanner flags does <strong>not</strong> make a
            system secure. Tools change every few years; understanding trust boundaries,
            authentication logic, network segmentation, and log telemetry endures for decades.
          </p>
        </div>
      </section>

      {/* 3. Guided Hands-On Lab */}
      <div id="l1-lab">
        <ThreatVectorTriageLab />
      </div>

      {/* 4. CareerPlus Connections */}
      <section id="l1-career" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div className="cp-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Briefcase size={15} />
          <span>Section 4 · CareerPlus Connections</span>
        </div>
        <h2 className="cp-h2">How These Foundations Map to Real Roles</h2>
        <div className="cp-grid-2">
          {CAREER_CONNECTIONS.map((item) => (
            <div key={item.role} className="cp-card" style={{ padding: '1rem' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary, #ffffff)' }}>
                {item.role}
              </div>
              <p style={{ marginTop: 5, fontSize: '0.78rem', color: 'var(--text-secondary, #cbd5e1)', lineHeight: 1.55 }}>
                {item.focus}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Key Takeaways */}
      <section id="l1-takeaways" className="cp-callout-emerald">
        <div
          className="cp-eyebrow"
          style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#6ee7b7', marginBottom: '0.65rem' }}
        >
          <CheckCircle2 size={15} />
          <span>Section 5 · Key Takeaways</span>
        </div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--text-primary, #e2e8f0)' }}>
          <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399', marginTop: 8, flexShrink: 0 }} />
            <span>
              Cybersecurity balances <strong>Confidentiality, Integrity, and Availability</strong>{' '}
              through layered controls (Defense in Depth) rather than any single tool.
            </span>
          </li>
          <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399', marginTop: 8, flexShrink: 0 }} />
            <span>
              <strong>NIST CSF 2.0</strong> centers <strong>Govern</strong> alongside Identify,
              Protect, Detect, Respond, and Recover.
            </span>
          </li>
          <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399', marginTop: 8, flexShrink: 0 }} />
            <span>
              Enterprise IT, Cloud, and OT/ICS each carry distinct risks—and third-party supply-chain
              flaws (like MOVEit) require strong vendor governance and egress monitoring.
            </span>
          </li>
        </ul>
      </section>

      {/* 8. References */}
      <section id="l1-refs" className="cp-card">
        <div
          className="cp-eyebrow"
          style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#94a3b8', marginBottom: '0.65rem' }}
        >
          <BookOpen size={15} />
          <span>Section 8 · Authoritative References</span>
        </div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.8rem' }}>
          <li>
            <a
              href="https://www.nist.gov/cyberframework"
              target="_blank"
              rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#93c5fd' }}
            >
              <ExternalLink size={14} />
              NIST Cybersecurity Framework (CSF) 2.0
            </a>
          </li>
          <li>
            <a
              href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a"
              target="_blank"
              rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#93c5fd' }}
            >
              <ExternalLink size={14} />
              CISA Advisory AA23-158A: CL0P Ransomware &amp; MOVEit Transfer (CVE-2023-34362)
            </a>
          </li>
          <li>
            <a
              href="https://owasp.org/www-project-top-ten/"
              target="_blank"
              rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#93c5fd' }}
            >
              <ExternalLink size={14} />
              OWASP Top 10 Web Application Security Risks
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
