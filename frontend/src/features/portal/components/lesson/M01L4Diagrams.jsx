import React from 'react';

function DiagramFigure({ title, caption, children }) {
  return (
    <figure className="l2-diagram-figure">
      <div className="l2-diagram-title">{title}</div>
      <div className="l2-diagram-svg-wrap">{children}</div>
      <figcaption className="l2-diagram-caption">{caption}</figcaption>
    </figure>
  );
}

export function KillChain7PhasesDiagram() {
  return (
    <DiagramFigure
      title="Figure 1: The 7-Phase Lockheed Martin Cyber Kill Chain"
      caption="The canonical 7 phases progress from Reconnaissance and Weaponization through Delivery, Exploitation, Installation (placing a malicious component), Command and Control, and Actions on Objectives."
    >
      <svg viewBox="0 0 660 115" role="img" aria-label="Seven phases of the Cyber Kill Chain">
        <rect x="8" y="32" width="82" height="50" rx="6" fill="#11192c" stroke="#22d3ee" />
        <text x="49" y="54" textAnchor="middle" fill="#67e8f9" fontSize="9" fontWeight="700">1. Recon</text>
        <text x="49" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">Target Intel</text>
        <rect x="98" y="32" width="84" height="50" rx="6" fill="#11192c" stroke="#22d3ee" />
        <text x="140" y="54" textAnchor="middle" fill="#67e8f9" fontSize="9" fontWeight="700">2. Weaponize</text>
        <text x="140" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">Exploit+Payload</text>
        <rect x="190" y="32" width="80" height="50" rx="6" fill="#11192c" stroke="#22d3ee" />
        <text x="230" y="54" textAnchor="middle" fill="#67e8f9" fontSize="9" fontWeight="700">3. Delivery</text>
        <text x="230" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">Transmit Lure</text>
        <rect x="278" y="32" width="82" height="50" rx="6" fill="#11192c" stroke="#f59e0b" />
        <text x="319" y="54" textAnchor="middle" fill="#fcd34d" fontSize="9" fontWeight="700">4. Exploit</text>
        <text x="319" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">Trigger Flaw</text>
        <rect x="368" y="32" width="84" height="50" rx="6" fill="#11192c" stroke="#10b981" />
        <text x="410" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="700">5. Install</text>
        <text x="410" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">Place Component</text>
        <rect x="460" y="32" width="90" height="50" rx="6" fill="#11192c" stroke="#fb7185" />
        <text x="505" y="54" textAnchor="middle" fill="#fda4af" fontSize="9" fontWeight="700">6. C2</text>
        <text x="505" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">Remote Channel</text>
        <rect x="558" y="32" width="94" height="50" rx="6" fill="#11192c" stroke="#fb7185" />
        <text x="605" y="54" textAnchor="middle" fill="#fda4af" fontSize="9" fontWeight="700">7. Actions</text>
        <text x="605" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">on Objectives</text>
      </svg>
    </DiagramFigure>
  );
}

export function UnifiedKillChainDiagram() {
  return (
    <DiagramFigure
      title="Figure 2: Unified Attack Lifecycle — Initial Foothold, Internal Pivot & Objectives"
      caption="Modern intrusions extend beyond initial perimeter compromise into internal reconnaissance, credential access, privilege escalation, and lateral movement."
    >
      <svg viewBox="0 0 660 120" role="img" aria-label="Unified attack lifecycle with internal pivot">
        <rect x="18" y="30" width="190" height="60" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="113" y="54" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">In (Perimeter Foothold)</text>
        <text x="113" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Recon, Delivery, Initial Access</text>
        <line x1="208" y1="60" x2="235" y2="60" stroke="#64748b" strokeWidth="2" />
        <rect x="235" y="30" width="195" height="60" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="332" y="54" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">Through (Internal Pivot)</text>
        <text x="332" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">PrivEsc, Creds, Lateral Movement</text>
        <line x1="430" y1="60" x2="457" y2="60" stroke="#64748b" strokeWidth="2" />
        <rect x="457" y="30" width="185" height="60" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="549" y="54" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700">Out (Impact / Objectives)</text>
        <text x="549" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Exfiltration, Ransomware, Disrupt</text>
      </svg>
    </DiagramFigure>
  );
}

export function IocVsIoaDiagram() {
  return (
    <DiagramFigure
      title="Figure 3: Static IoCs vs. Behavioral IoAs"
      caption="IoCs (hashes, IPs) can be observed both during an active intrusion and post-incident. IoAs (e.g., winword.exe spawning powershell.exe) flag behavior, though anomalies alone do not prove malicious intent."
    >
      <svg viewBox="0 0 660 140" role="img" aria-label="IoC vs IoA comparison">
        <rect x="20" y="20" width="295" height="100" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="167" y="45" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="700">IoC (Static Indicator)</text>
        <text x="167" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="10">SHA-256 hash, malicious IP, domain</text>
        <text x="167" y="88" textAnchor="middle" fill="#94a3b8" fontSize="9.5">Detected during active intrusion or post-incident</text>
        <rect x="345" y="20" width="295" height="100" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="492" y="45" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="700">IoA (Behavioral Indicator)</text>
        <text x="492" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="10">winword.exe spawning powershell.exe</text>
        <text x="492" y="88" textAnchor="middle" fill="#94a3b8" fontSize="9.5">Signals intent/behavior; requires context verification</text>
      </svg>
    </DiagramFigure>
  );
}

export function DefenseInDepthSummaryDiagram() {
  return (
    <DiagramFigure
      title="Figure 4: Four Defensive Groups Summarizing the 7 Kill Chain Phases"
      caption="These four defensive groups summarize capabilities across the seven Kill Chain phases rather than acting as seven separate phase-by-phase barriers."
    >
      <svg viewBox="0 0 660 130" role="img" aria-label="Four defensive groups summary">
        <rect x="16" y="25" width="146" height="80" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="89" y="52" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">1. Prevent</text>
        <text x="89" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Patching, MFA, WAF,</text>
        <text x="89" y="86" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">SPF/DKIM/DMARC</text>
        <rect x="176" y="25" width="146" height="80" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="249" y="52" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="700">2. Detect</text>
        <text x="249" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">EDR, SIEM, YARA,</text>
        <text x="249" y="86" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">SIGMA readiness</text>
        <rect x="336" y="25" width="146" height="80" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="409" y="52" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700">3. Contain</text>
        <text x="409" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Isolate host, revoke</text>
        <text x="409" y="86" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">tokens, block egress</text>
        <rect x="496" y="25" width="148" height="80" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="570" y="52" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="700">4. Recover</text>
        <text x="570" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Clean backups, key</text>
        <text x="570" y="86" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">rotation, lessons</text>
      </svg>
    </DiagramFigure>
  );
}

export function MitreAttackMappingDiagram() {
  return (
    <DiagramFigure
      title="Figure 5: MITRE ATT&CK Tactics & Techniques (Many-to-Many Mapping)"
      caption="ATT&CK techniques do not map 1:1 to Kill Chain phases. T1078 (Valid Accounts) can serve Initial Access, Persistence, Privilege Escalation, or Defense Evasion; T1059.001 (PowerShell) is execution behavior."
    >
      <svg viewBox="0 0 660 140" role="img" aria-label="MITRE ATT&CK many to many mapping">
        <rect x="20" y="24" width="190" height="90" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="115" y="52" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">T1078: Valid Accounts</text>
        <text x="115" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Initial Access · Persistence</text>
        <text x="115" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">PrivEsc · Defense Evasion</text>
        <rect x="235" y="24" width="190" height="90" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="330" y="52" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="700">T1059.001: PowerShell</text>
        <text x="330" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Execution behavior</text>
        <text x="330" y="90" textAnchor="middle" fill="#94a3b8" fontSize="9">(Not auto-classified Exploitation)</text>
        <rect x="450" y="24" width="190" height="90" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="545" y="52" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="700">T1190 / T1505.003</text>
        <text x="545" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Exploit Public App →</text>
        <text x="545" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Web Shell Persistence</text>
      </svg>
    </DiagramFigure>
  );
}

export function PhishingCredFlowDiagram() {
  return (
    <DiagramFigure
      title="Figure 6: SOC Scenario A — Phishing Delivery & Credential Abuse"
      caption="Distinguish phishing delivery (T1566.002) from credential abuse (T1078) and subsequent mailbox forwarding activity—do not blindly map phishing to software Exploitation."
    >
      <svg viewBox="0 0 660 115" role="img" aria-label="Phishing and credential abuse flow">
        <rect x="18" y="30" width="190" height="54" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="113" y="53" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="700">T1566.002 Spearphishing</text>
        <text x="113" y="69" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Delivery via Link</text>
        <line x1="208" y1="57" x2="235" y2="57" stroke="#64748b" strokeWidth="2" />
        <rect x="235" y="30" width="190" height="54" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="330" y="53" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontWeight="700">T1078 Valid Accounts</text>
        <text x="330" y="69" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Credential Abuse / Login</text>
        <line x1="425" y1="57" x2="452" y2="57" stroke="#64748b" strokeWidth="2" />
        <rect x="452" y="30" width="190" height="54" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="547" y="53" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700">Mailbox Activity</text>
        <text x="547" y="69" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Map by Evidence</text>
      </svg>
    </DiagramFigure>
  );
}

export function AppExploitWebShellDiagram() {
  return (
    <DiagramFigure
      title="Figure 7: SOC Scenario B — Public App Exploit & Potential C2"
      caption="Outbound DNS/HTTPS traffic alone does not establish confirmed C2; treat it as potential C2 requiring log and process correlation."
    >
      <svg viewBox="0 0 660 115" role="img" aria-label="Public app exploit and potential C2">
        <rect x="18" y="30" width="190" height="54" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="113" y="53" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700">T1190 Exploit Public App</text>
        <text x="113" y="69" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Initial Exploitation</text>
        <line x1="208" y1="57" x2="235" y2="57" stroke="#64748b" strokeWidth="2" />
        <rect x="235" y="30" width="190" height="54" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="330" y="53" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontWeight="700">T1505.003 Web Shell</text>
        <text x="330" y="69" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Malicious Component</text>
        <line x1="425" y1="57" x2="452" y2="57" stroke="#64748b" strokeWidth="2" />
        <rect x="452" y="30" width="190" height="54" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="547" y="53" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontWeight="700">Potential T1071 C2</text>
        <text x="547" y="69" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Requires Investigation</text>
      </svg>
    </DiagramFigure>
  );
}

export function LateralExfilDiagram() {
  return (
    <DiagramFigure
      title="Figure 8: SOC Scenario C — Lateral Movement & Evidence-Based Exfiltration"
      caption="T1041 (Exfiltration Over C2 Channel) applies only when evidence establishes transfer over a C2 channel; evaluate alternative exfiltration techniques if C2 is unconfirmed."
    >
      <svg viewBox="0 0 660 115" role="img" aria-label="Lateral movement and exfiltration">
        <rect x="18" y="30" width="190" height="54" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="113" y="53" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="700">T1021 Remote Services</text>
        <text x="113" y="69" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Lateral Movement</text>
        <line x1="208" y1="57" x2="235" y2="57" stroke="#64748b" strokeWidth="2" />
        <rect x="235" y="30" width="190" height="54" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="330" y="53" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontWeight="700">T1560 Archive Data</text>
        <text x="330" y="69" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Staging Collected Files</text>
        <line x1="425" y1="57" x2="452" y2="57" stroke="#64748b" strokeWidth="2" />
        <rect x="452" y="30" width="190" height="54" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="547" y="53" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700">T1041 (If C2 Confirmed)</text>
        <text x="547" y="69" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Verify Channel Evidence</text>
      </svg>
    </DiagramFigure>
  );
}

export function TargetBreachDiagram() {
  return (
    <DiagramFigure
      title="Figure 9: Case Study 1 — Target (2013) Third-Party Pivot to POS"
      caption="Compromised third-party vendor credentials enabled lateral movement into the Point-of-Sale environment, causing large-scale payment-card Confidentiality exposure."
    >
      <svg viewBox="0 0 660 110" role="img" aria-label="Target 2013 breach path">
        <rect x="20" y="28" width="190" height="54" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="115" y="51" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontWeight="700">3rd-Party Vendor Access</text>
        <text x="115" y="67" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Compromised Credentials</text>
        <line x1="210" y1="55" x2="238" y2="55" stroke="#64748b" strokeWidth="2" />
        <rect x="238" y="28" width="185" height="54" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="330" y="51" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="700">Lateral Movement</text>
        <text x="330" y="67" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Weak Segmentation</text>
        <line x1="423" y1="55" x2="451" y2="55" stroke="#64748b" strokeWidth="2" />
        <rect x="451" y="28" width="190" height="54" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="546" y="51" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700">POS Data Exposure</text>
        <text x="546" y="67" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Confidentiality Impact</text>
      </svg>
    </DiagramFigure>
  );
}

export function SolarWindsDiagram() {
  return (
    <DiagramFigure
      title="Figure 10: Case Study 2 — SolarWinds SUNBURST Supply-Chain Compromise"
      caption="Adversaries compromised the trusted Orion build/update pipeline to deliver SUNBURST, which communicated via stealthy DNS/HTTP channels."
    >
      <svg viewBox="0 0 660 110" role="img" aria-label="SolarWinds supply chain compromise">
        <rect x="20" y="28" width="190" height="54" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="115" y="51" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700">Build Pipeline Tampered</text>
        <text x="115" y="67" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">SUNBURST Injected</text>
        <line x1="210" y1="55" x2="238" y2="55" stroke="#64748b" strokeWidth="2" />
        <rect x="238" y="28" width="185" height="54" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="330" y="51" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontWeight="700">Trusted Signed Update</text>
        <text x="330" y="67" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Downstream Delivery</text>
        <line x1="423" y1="55" x2="451" y2="55" stroke="#64748b" strokeWidth="2" />
        <rect x="451" y="28" width="190" height="54" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="546" y="51" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="700">DNS / HTTP C2</text>
        <text x="546" y="67" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Behavioral Monitoring</text>
      </svg>
    </DiagramFigure>
  );
}

export function ColonialPipelineDiagram() {
  return (
    <DiagramFigure
      title="Figure 11: Case Study 3 — Colonial Pipeline (2021) IT Impact & Proactive OT Shutdown"
      caption="A legacy VPN account lacking MFA led to ransomware in corporate IT; operators proactively shut down pipeline operations due to IT/OT risk concerns (OT itself was not confirmed compromised)."
    >
      <svg viewBox="0 0 660 110" role="img" aria-label="Colonial Pipeline IT and OT continuity impact">
        <rect x="20" y="28" width="190" height="54" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="115" y="51" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontWeight="700">Legacy VPN (No MFA)</text>
        <text x="115" y="67" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Compromised Credentials</text>
        <line x1="210" y1="55" x2="238" y2="55" stroke="#64748b" strokeWidth="2" />
        <rect x="238" y="28" width="185" height="54" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="330" y="51" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700">Corporate IT Ransomware</text>
        <text x="330" y="67" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Billing / IT Impacted</text>
        <line x1="423" y1="55" x2="451" y2="55" stroke="#64748b" strokeWidth="2" />
        <rect x="451" y="28" width="190" height="54" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="546" y="51" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontWeight="700">Proactive OT Shutdown</text>
        <text x="546" y="67" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Availability &amp; Continuity</text>
      </svg>
    </DiagramFigure>
  );
}

export function ParallelContainmentDiagram() {
  return (
    <DiagramFigure
      title="Figure 12: Parallel Containment & Evidence Preservation in Incident Response"
      caption="Urgent containment (host isolation, account revocation, egress blocking) runs in parallel with log/volatile evidence preservation and chain-of-custody documentation."
    >
      <svg viewBox="0 0 660 135" role="img" aria-label="Parallel containment and evidence preservation">
        <rect x="20" y="20" width="295" height="95" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="167" y="46" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700">Track A: Urgent Containment</text>
        <text x="167" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="10">Isolate affected hosts</text>
        <text x="167" y="86" textAnchor="middle" fill="#cbd5e1" fontSize="10">Restrict accounts &amp; block egress</text>
        <rect x="345" y="20" width="295" height="95" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="492" y="46" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">Track B: Evidence &amp; Custody</text>
        <text x="492" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="10">Preserve logs &amp; volatile state</text>
        <text x="492" y="86" textAnchor="middle" fill="#cbd5e1" fontSize="10">Record timestamps &amp; chain of custody</text>
      </svg>
    </DiagramFigure>
  );
}
