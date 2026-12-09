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

export function ThreatToRiskDiagram() {
  return (
    <DiagramFigure
      title="Figure 1: Conceptual Threat-to-Risk Relationship"
      caption="A conceptual model showing how a Threat acting on a Vulnerability can lead to an Exploitation/Event, Impact, and Risk. Note: accidental or environmental events can cause impact without a software exploit."
    >
      <svg viewBox="0 0 660 115" role="img" aria-label="Threat to risk chain">
        <rect x="12" y="30" width="108" height="54" rx="8" fill="#11192c" stroke="#fb7185" strokeWidth="1.6" />
        <text x="66" y="54" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700">Threat</text>
        <text x="66" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Actor / Event</text>
        <line x1="120" y1="57" x2="140" y2="57" stroke="#64748b" strokeWidth="2" />
        <rect x="140" y="30" width="116" height="54" rx="8" fill="#11192c" stroke="#f59e0b" strokeWidth="1.6" />
        <text x="198" y="54" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">Vulnerability</text>
        <text x="198" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Flaw / Exposure</text>
        <line x1="256" y1="57" x2="276" y2="57" stroke="#64748b" strokeWidth="2" />
        <rect x="276" y="30" width="124" height="54" rx="8" fill="#11192c" stroke="#22d3ee" strokeWidth="1.6" />
        <text x="338" y="54" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="700">Exploit / Event</text>
        <text x="338" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Triggering Flaw</text>
        <line x1="400" y1="57" x2="420" y2="57" stroke="#64748b" strokeWidth="2" />
        <rect x="420" y="30" width="106" height="54" rx="8" fill="#11192c" stroke="#10b981" strokeWidth="1.6" />
        <text x="473" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Impact</text>
        <text x="473" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">CIA Harm</text>
        <line x1="526" y1="57" x2="546" y2="57" stroke="#64748b" strokeWidth="2" />
        <rect x="546" y="30" width="102" height="54" rx="8" fill="#0d1322" stroke="#f59e0b" strokeWidth="2" />
        <text x="597" y="54" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="800">Risk</text>
        <text x="597" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Likelihood × Imp</text>
      </svg>
    </DiagramFigure>
  );
}

export function ThreatActorDiagram() {
  return (
    <DiagramFigure
      title="Figure 2: Threat Actor Classification by Motivation, Capability & Origin"
      caption="Defenders classify threat actors by motivation, capability, and opportunity—and evaluate origin/trust relationships rather than assuming internal traffic is safe."
    >
      <svg viewBox="0 0 660 175" role="img" aria-label="Threat actor classification">
        <rect x="18" y="16" width="195" height="66" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="115" y="40" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700">Nation-State (APTs)</text>
        <text x="115" y="58" textAnchor="middle" fill="#cbd5e1" fontSize="10">High capability · Espionage</text>
        <rect x="232" y="16" width="195" height="66" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="329" y="40" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="700">Cybercriminals</text>
        <text x="329" y="58" textAnchor="middle" fill="#cbd5e1" fontSize="10">Financial · Ransomware</text>
        <rect x="446" y="16" width="195" height="66" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="543" y="40" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">Hacktivists</text>
        <text x="543" y="58" textAnchor="middle" fill="#cbd5e1" fontSize="10">Ideological / Political</text>
        <rect x="18" y="96" width="195" height="66" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="115" y="120" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="700">Insiders (Malicious/Negligent)</text>
        <text x="115" y="138" textAnchor="middle" fill="#cbd5e1" fontSize="10">Trusted access misuse/error</text>
        <rect x="232" y="96" width="195" height="66" rx="8" fill="#11192c" stroke="#94a3b8" />
        <text x="329" y="120" textAnchor="middle" fill="#f1f5f9" fontSize="11.5" fontWeight="700">Opportunistic Attackers</text>
        <text x="329" y="138" textAnchor="middle" fill="#cbd5e1" fontSize="10">Mass automated scanning</text>
        <rect x="446" y="96" width="195" height="66" rx="8" fill="#11192c" stroke="#94a3b8" />
        <text x="543" y="120" textAnchor="middle" fill="#f1f5f9" fontSize="11.5" fontWeight="700">Competitors</text>
        <text x="543" y="138" textAnchor="middle" fill="#cbd5e1" fontSize="10">Industrial espionage / IP</text>
      </svg>
    </DiagramFigure>
  );
}

export function AttackSurfaceDiagram() {
  return (
    <DiagramFigure
      title="Figure 3: External & Internal Attack Surface Map"
      caption="An organization's attack surface spans Network, Application, Identity, and Cloud layers across both external internet-facing assets and internal trust zones."
    >
      <svg viewBox="0 0 660 175" role="img" aria-label="Attack surface map">
        <rect x="20" y="20" width="145" height="135" rx="10" fill="#11192c" stroke="#22d3ee" />
        <text x="92" y="48" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">Network Surface</text>
        <text x="92" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Open ports, VPNs,</text>
        <text x="92" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Edge routers, SMB</text>
        <rect x="178" y="20" width="145" height="135" rx="10" fill="#11192c" stroke="#10b981" />
        <text x="250" y="48" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="700">Application Surface</text>
        <text x="250" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Web forms, APIs,</text>
        <text x="250" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">3rd-party dependencies</text>
        <rect x="336" y="20" width="145" height="135" rx="10" fill="#11192c" stroke="#f59e0b" />
        <text x="408" y="48" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="700">Identity Surface</text>
        <text x="408" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">SSO, stale accounts,</text>
        <text x="408" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">API keys, phishing</text>
        <rect x="494" y="20" width="145" height="135" rx="10" fill="#11192c" stroke="#fb7185" />
        <text x="566" y="48" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700">Cloud Surface</text>
        <text x="566" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Storage ACLs, IAM,</text>
        <text x="566" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Serverless, metadata</text>
      </svg>
    </DiagramFigure>
  );
}

export function VulnLifecycleDiagram() {
  return (
    <DiagramFigure
      title="Figure 4: Vulnerability Management Lifecycle"
      caption="Vulnerability management is a continuous loop: Asset Discovery → Vulnerability Identification → Risk Assessment & Prioritization → Remediation → Verification → Continuous Monitoring."
    >
      <svg viewBox="0 0 660 115" role="img" aria-label="Vulnerability management lifecycle">
        <rect x="12" y="34" width="95" height="46" rx="6" fill="#11192c" stroke="#22d3ee" />
        <text x="59" y="54" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontWeight="700">1. Asset</text>
        <text x="59" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Discovery</text>
        <line x1="107" y1="57" x2="122" y2="57" stroke="#64748b" strokeWidth="1.8" />
        <rect x="122" y="34" width="98" height="46" rx="6" fill="#11192c" stroke="#22d3ee" />
        <text x="171" y="54" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontWeight="700">2. Vuln</text>
        <text x="171" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Identification</text>
        <line x1="220" y1="57" x2="235" y2="57" stroke="#64748b" strokeWidth="1.8" />
        <rect x="235" y="34" width="95" height="46" rx="6" fill="#11192c" stroke="#f59e0b" />
        <text x="282" y="54" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">3. Risk &amp;</text>
        <text x="282" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Prioritize</text>
        <line x1="330" y1="57" x2="345" y2="57" stroke="#64748b" strokeWidth="1.8" />
        <rect x="345" y="34" width="95" height="46" rx="6" fill="#11192c" stroke="#10b981" />
        <text x="392" y="61" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">4. Remediation</text>
        <line x1="440" y1="57" x2="455" y2="57" stroke="#64748b" strokeWidth="1.8" />
        <rect x="455" y="34" width="95" height="46" rx="6" fill="#11192c" stroke="#f59e0b" />
        <text x="502" y="61" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">5. Verification</text>
        <line x1="550" y1="57" x2="565" y2="57" stroke="#64748b" strokeWidth="1.8" />
        <rect x="565" y="34" width="83" height="46" rx="6" fill="#11192c" stroke="#22d3ee" />
        <text x="606" y="54" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontWeight="700">6. Contin.</text>
        <text x="606" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Monitoring</text>
      </svg>
    </DiagramFigure>
  );
}

export function ExploitLifecycleDiagram() {
  return (
    <DiagramFigure
      title="Figure 5: Simplified Conceptual Exploit Lifecycle"
      caption="A simplified conceptual model: Reconnaissance → Delivery → Exploitation → Payload Execution. Real-world attacks may skip, repeat, or combine stages."
    >
      <svg viewBox="0 0 660 115" role="img" aria-label="Simplified exploit lifecycle">
        <rect x="20" y="32" width="135" height="50" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="87" y="61" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">1. Reconnaissance</text>
        <line x1="155" y1="57" x2="180" y2="57" stroke="#64748b" strokeWidth="2" />
        <rect x="180" y="32" width="135" height="50" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="247" y="61" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">2. Delivery</text>
        <line x1="315" y1="57" x2="340" y2="57" stroke="#64748b" strokeWidth="2" />
        <rect x="340" y="32" width="135" height="50" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="407" y="61" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700">3. Exploitation</text>
        <line x1="475" y1="57" x2="500" y2="57" stroke="#64748b" strokeWidth="2" />
        <rect x="500" y="32" width="140" height="50" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="570" y="61" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">4. Payload Exec</text>
      </svg>
    </DiagramFigure>
  );
}

export function RiskMatrixDiagram() {
  return (
    <DiagramFigure
      title="Figure 6: Illustrative 5×5 Qualitative Risk Matrix (Likelihood × Impact)"
      caption="Illustrative qualitative matrix (1–4 Low, 5–9 Medium, 10–14 High, 15–25 Critical). Organizations calibrate thresholds to their own risk appetite."
    >
      <svg viewBox="0 0 660 155" role="img" aria-label="Illustrative risk matrix">
        <rect x="25" y="25" width="145" height="105" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="97" y="65" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="800">LOW (1–4)</text>
        <text x="97" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="10">Monitor / Accept</text>
        <rect x="182" y="25" width="145" height="105" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="254" y="65" textAnchor="middle" fill="#67e8f9" fontSize="13" fontWeight="800">MEDIUM (5–9)</text>
        <text x="254" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="10">Scheduled Fix</text>
        <rect x="339" y="25" width="145" height="105" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="411" y="65" textAnchor="middle" fill="#fcd34d" fontSize="13" fontWeight="800">HIGH (10–14)</text>
        <text x="411" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="10">Priority Remediation</text>
        <rect x="496" y="25" width="145" height="105" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="568" y="65" textAnchor="middle" fill="#fda4af" fontSize="13" fontWeight="800">CRITICAL (15–25)</text>
        <text x="568" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="10">Immediate Action</text>
      </svg>
    </DiagramFigure>
  );
}

export function InherentResidualDiagram() {
  return (
    <DiagramFigure
      title="Figure 7: Inherent Risk vs. Residual Risk After Controls"
      caption="Controls such as MFA and network segmentation reduce Likelihood (e.g., 4×4 = 16 Critical down to 1×4 = 4 Low), while Impact stays 4 because data sensitivity has not changed."
    >
      <svg viewBox="0 0 660 135" role="img" aria-label="Inherent vs residual risk">
        <rect x="25" y="28" width="180" height="78" rx="8" fill="#11192c" stroke="#fb7185" strokeWidth="1.8" />
        <text x="115" y="56" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700">Inherent Risk: 16</text>
        <text x="115" y="76" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">L=4 × I=4 (Critical)</text>
        <line x1="205" y1="67" x2="255" y2="67" stroke="#22d3ee" strokeWidth="2.5" />
        <rect x="255" y="28" width="160" height="78" rx="8" fill="#0d1322" stroke="#22d3ee" />
        <text x="335" y="56" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">Controls Applied</text>
        <text x="335" y="76" textAnchor="middle" fill="#cbd5e1" fontSize="10">MFA + Network ACLs</text>
        <line x1="415" y1="67" x2="465" y2="67" stroke="#10b981" strokeWidth="2.5" />
        <rect x="465" y="28" width="170" height="78" rx="8" fill="#11192c" stroke="#10b981" strokeWidth="1.8" />
        <text x="550" y="56" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Residual Risk: 4</text>
        <text x="550" y="76" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">L=1 × I=4 (Low)</text>
      </svg>
    </DiagramFigure>
  );
}

export function CvssV4Diagram() {
  return (
    <DiagramFigure
      title="Figure 8: CVSS v4.0 Metric Structure"
      caption="CVSS v4.0 organizes metrics into Base (Exploitability: AV, AC, AT, PR, UI; Vulnerable System: VC, VI, VA; Subsequent System: SC, SI, SA), Threat, Environmental, and Supplemental groups."
    >
      <svg viewBox="0 0 660 165" role="img" aria-label="CVSS v4.0 metric structure">
        <rect x="18" y="18" width="205" height="130" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="120" y="42" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">Base: Exploitability</text>
        <text x="120" y="64" textAnchor="middle" fill="#cbd5e1" fontSize="10">Attack Vector (AV)</text>
        <text x="120" y="82" textAnchor="middle" fill="#cbd5e1" fontSize="10">Attack Complexity (AC)</text>
        <text x="120" y="100" textAnchor="middle" fill="#cbd5e1" fontSize="10">Attack Requirements (AT)</text>
        <text x="120" y="118" textAnchor="middle" fill="#cbd5e1" fontSize="10">Privileges Required (PR)</text>
        <text x="120" y="136" textAnchor="middle" fill="#cbd5e1" fontSize="10">User Interaction (UI)</text>
        <rect x="235" y="18" width="205" height="130" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="337" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="700">Base: System Impact</text>
        <text x="337" y="70" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="600">Vulnerable System:</text>
        <text x="337" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="10">VC / VI / VA</text>
        <text x="337" y="114" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="600">Subsequent System:</text>
        <text x="337" y="132" textAnchor="middle" fill="#cbd5e1" fontSize="10">SC / SI / SA</text>
        <rect x="452" y="18" width="190" height="130" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="547" y="42" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="700">Context Groups</text>
        <text x="547" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Threat Metrics</text>
        <text x="547" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Environmental Metrics</text>
        <text x="547" y="120" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Supplemental Metrics</text>
      </svg>
    </DiagramFigure>
  );
}

export function CvssVsEpssDiagram() {
  return (
    <DiagramFigure
      title="Figure 9: CVSS vs. EPSS Comparison"
      caption="CVSS measures technical severity (0–10); EPSS estimates the probability (0–1, updated daily) that a vulnerability will be exploited in the wild within the next 30 days."
    >
      <svg viewBox="0 0 660 140" role="img" aria-label="CVSS vs EPSS">
        <rect x="20" y="22" width="295" height="96" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="167" y="48" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="700">CVSS (Technical Severity)</text>
        <text x="167" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="10">Scale: 0.0 – 10.0</text>
        <text x="167" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="10">Measures intrinsic exploitability &amp; impact</text>
        <rect x="345" y="22" width="295" height="96" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="492" y="48" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="700">EPSS (Exploitation Probability)</text>
        <text x="492" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="10">Range: 0.0 – 1.0 (30-day window)</text>
        <text x="492" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="10">Updated daily from threat telemetry</text>
      </svg>
    </DiagramFigure>
  );
}

export function CveCweCpeDiagram() {
  return (
    <DiagramFigure
      title="Figure 10: CVE, CWE, CPE & CISA KEV Relationship"
      caption="CVE identifies the specific vulnerability; CWE classifies the weakness pattern; CPE identifies the affected product/version; CISA KEV tracks confirmed in-the-wild exploitation."
    >
      <svg viewBox="0 0 660 135" role="img" aria-label="CVE CWE CPE KEV relationship">
        <rect x="16" y="26" width="146" height="82" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="89" y="54" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="700">CVE</text>
        <text x="89" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Specific Vulnerability ID</text>
        <rect x="176" y="26" width="146" height="82" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="249" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">CWE</text>
        <text x="249" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Weakness Classification</text>
        <rect x="336" y="26" width="146" height="82" rx="8" fill="#11192c" stroke="#94a3b8" />
        <text x="409" y="54" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontWeight="700">CPE</text>
        <text x="409" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Product/Platform Name</text>
        <rect x="496" y="26" width="148" height="82" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="570" y="54" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700">CISA KEV</text>
        <text x="570" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Wild Exploitation Catalog</text>
      </svg>
    </DiagramFigure>
  );
}

export function PrioritizationWorkflowDiagram() {
  return (
    <DiagramFigure
      title="Figure 11: Risk-Based Vulnerability Prioritization Workflow"
      caption="Combining CISA KEV status, EPSS probability, internet exposure, and CVSS severity ensures teams patch actively exploited edge flaws first."
    >
      <svg viewBox="0 0 660 120" role="img" aria-label="Vulnerability prioritization workflow">
        <rect x="16" y="32" width="140" height="54" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="86" y="56" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700">1. In CISA KEV?</text>
        <text x="86" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Immediate Priority</text>
        <line x1="156" y1="59" x2="178" y2="59" stroke="#64748b" strokeWidth="2" />
        <rect x="178" y="32" width="145" height="54" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="250" y="56" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontWeight="700">2. High EPSS?</text>
        <text x="250" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Likely Exploitation</text>
        <line x1="323" y1="59" x2="345" y2="59" stroke="#64748b" strokeWidth="2" />
        <rect x="345" y="32" width="145" height="54" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="417" y="56" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="700">3. Exposed Asset?</text>
        <text x="417" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Internet / Critical</text>
        <line x1="490" y1="59" x2="512" y2="59" stroke="#64748b" strokeWidth="2" />
        <rect x="512" y="32" width="132" height="54" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="578" y="56" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontWeight="700">4. Patch / Control</text>
        <text x="578" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">&amp; Verify Fix</text>
      </svg>
    </DiagramFigure>
  );
}

export function SocInvestigationDiagram() {
  return (
    <DiagramFigure
      title="Figure 12: SOC Investigation & Triage Workflow"
      caption="Structured SOC response moves from Initial Alert and Asset/Dependency Verification to Threat & Vulnerability Correlation, Evidence Collection, Containment, Remediation, and Lessons Learned."
    >
      <svg viewBox="0 0 660 120" role="img" aria-label="SOC investigation workflow">
        <rect x="12" y="32" width="115" height="54" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="69" y="56" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700">Alert &amp; Asset</text>
        <text x="69" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Verify Inventory</text>
        <line x1="127" y1="59" x2="145" y2="59" stroke="#64748b" strokeWidth="1.8" />
        <rect x="145" y="32" width="120" height="54" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="205" y="56" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">Correlate</text>
        <text x="205" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Threat &amp; Vuln</text>
        <line x1="265" y1="59" x2="283" y2="59" stroke="#64748b" strokeWidth="1.8" />
        <rect x="283" y="32" width="115" height="54" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="340" y="56" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">Evidence &amp;</text>
        <text x="340" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Contain</text>
        <line x1="398" y1="59" x2="416" y2="59" stroke="#64748b" strokeWidth="1.8" />
        <rect x="416" y="32" width="115" height="54" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="473" y="56" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Remediate</text>
        <text x="473" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">&amp; Verify</text>
        <line x1="531" y1="59" x2="549" y2="59" stroke="#64748b" strokeWidth="1.8" />
        <rect x="549" y="32" width="99" height="54" rx="8" fill="#11192c" stroke="#94a3b8" />
        <text x="598" y="56" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="700">Document</text>
        <text x="598" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">&amp; Learn</text>
      </svg>
    </DiagramFigure>
  );
}
