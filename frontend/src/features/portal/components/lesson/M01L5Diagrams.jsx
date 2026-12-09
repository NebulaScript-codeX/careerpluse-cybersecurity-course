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

export function DefenseInDepthDiagram() {
  return (
    <DiagramFigure
      title="Figure 1: Defense-in-Depth vs. Perimeter-Only Exposure"
      caption="Complementary layered controls reduce risk when a single safeguard fails, whereas a firewall-only perimeter leaves internal resources exposed to lateral movement."
    >
      <svg viewBox="0 0 660 120" role="img" aria-label="Defense in depth complementary layers">
        <rect x="12" y="30" width="115" height="58" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="69" y="54" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700">Threat Event</text>
        <text x="69" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Phish / Exploit</text>
        <line x1="127" y1="59" x2="147" y2="59" stroke="#64748b" strokeWidth="2" />
        <rect x="147" y="30" width="115" height="58" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="204" y="54" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="700">Perimeter / App</text>
        <text x="204" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">NGFW · WAF · Patch</text>
        <line x1="262" y1="59" x2="282" y2="59" stroke="#64748b" strokeWidth="2" />
        <rect x="282" y="30" width="115" height="58" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="339" y="54" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontWeight="700">Identity / Host</text>
        <text x="339" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">MFA · JIT · EDR</text>
        <line x1="397" y1="59" x2="417" y2="59" stroke="#64748b" strokeWidth="2" />
        <rect x="417" y="30" width="115" height="58" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="474" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontWeight="700">Segment / Data</text>
        <text x="474" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">ACLs · Encrypt</text>
        <line x1="532" y1="59" x2="552" y2="59" stroke="#64748b" strokeWidth="2" />
        <rect x="552" y="30" width="96" height="58" rx="8" fill="#0d1322" stroke="#22d3ee" />
        <text x="600" y="54" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="700">SIEM / SOC</text>
        <text x="600" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9">Detect &amp; Respond</text>
      </svg>
    </DiagramFigure>
  );
}

export function SevenLayersDiagram() {
  return (
    <DiagramFigure
      title="Figure 2: Seven-Layer Instructional Security Model"
      caption="All seven layers shown individually: Physical, Network, Endpoint, Application, IAM, Data, and Monitoring/Detection/Response. Note: this is an instructional model, not a universally mandated taxonomy."
    >
      <svg viewBox="0 0 660 115" role="img" aria-label="Seven-layer instructional security model">
        <rect x="8" y="34" width="82" height="46" rx="6" fill="#11192c" stroke="#94a3b8" />
        <text x="49" y="54" textAnchor="middle" fill="#f1f5f9" fontSize="9" fontWeight="700">1. Physical</text>
        <text x="49" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">Badges/Locks</text>
        <rect x="98" y="34" width="82" height="46" rx="6" fill="#11192c" stroke="#22d3ee" />
        <text x="139" y="54" textAnchor="middle" fill="#67e8f9" fontSize="9" fontWeight="700">2. Network</text>
        <text x="139" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">NGFW/ACLs</text>
        <rect x="188" y="34" width="84" height="46" rx="6" fill="#11192c" stroke="#f59e0b" />
        <text x="230" y="54" textAnchor="middle" fill="#fcd34d" fontSize="9" fontWeight="700">3. Endpoint</text>
        <text x="230" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">EDR/Hardening</text>
        <rect x="280" y="34" width="86" height="46" rx="6" fill="#11192c" stroke="#22d3ee" />
        <text x="323" y="54" textAnchor="middle" fill="#67e8f9" fontSize="9" fontWeight="700">4. Application</text>
        <text x="323" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">Code/WAF</text>
        <rect x="374" y="34" width="80" height="46" rx="6" fill="#11192c" stroke="#10b981" />
        <text x="414" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="700">5. IAM</text>
        <text x="414" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">MFA/RBAC</text>
        <rect x="462" y="34" width="82" height="46" rx="6" fill="#11192c" stroke="#10b981" />
        <text x="503" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="700">6. Data</text>
        <text x="503" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">AES/TLS/DLP</text>
        <rect x="552" y="34" width="100" height="46" rx="6" fill="#11192c" stroke="#fb7185" />
        <text x="602" y="54" textAnchor="middle" fill="#fda4af" fontSize="8.5" fontWeight="700">7. Mon/Detect</text>
        <text x="602" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="8">SIEM/SOC/SOAR</text>
      </svg>
    </DiagramFigure>
  );
}

export function ZeroTrustNistDiagram() {
  return (
    <DiagramFigure
      title="Figure 3: NIST SP 800-207 Zero Trust Architecture (PE / PA / PEP)"
      caption="Subject/Device requests access → Policy Engine (PE) evaluates → Policy Administrator (PA) follows PE’s decision and configures the Policy Enforcement Point (PEP) → PEP enables, monitors, and terminates access to the Protected Resource."
    >
      <svg viewBox="0 0 660 120" role="img" aria-label="NIST SP 800-207 Zero Trust PE PA PEP flow">
        <rect x="10" y="32" width="112" height="54" rx="8" fill="#11192c" stroke="#94a3b8" />
        <text x="66" y="55" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="700">Subject / Device</text>
        <text x="66" y="71" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Access Request</text>
        <line x1="122" y1="59" x2="140" y2="59" stroke="#22d3ee" strokeWidth="2" />
        <rect x="140" y="32" width="118" height="54" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="199" y="55" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700">Policy Engine (PE)</text>
        <text x="199" y="71" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Evaluates Request</text>
        <line x1="258" y1="59" x2="276" y2="59" stroke="#22d3ee" strokeWidth="2" />
        <rect x="276" y="32" width="122" height="54" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="337" y="55" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">Policy Admin (PA)</text>
        <text x="337" y="71" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Follows PE Decision</text>
        <line x1="398" y1="59" x2="416" y2="59" stroke="#22d3ee" strokeWidth="2" />
        <rect x="416" y="32" width="112" height="54" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="472" y="55" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">PEP Gateway</text>
        <text x="472" y="71" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Enable/Monitor/Cut</text>
        <line x1="528" y1="59" x2="546" y2="59" stroke="#10b981" strokeWidth="2" />
        <rect x="546" y="32" width="104" height="54" rx="8" fill="#0d1322" stroke="#10b981" />
        <text x="598" y="55" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Protected</text>
        <text x="598" y="71" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Resource</text>
      </svg>
    </DiagramFigure>
  );
}

export function ThreeTierSegmentationDiagram() {
  return (
    <DiagramFigure
      title="Figure 4: Three-Tier Segmentation + Dedicated Admin & Backup Zone"
      caption="Separating Web Tier, Application Tier, and Database Tier with inter-segment firewalls/ACLs—and isolating administration and dedicated backup-agent flows—prevents flat-network lateral movement."
    >
      <svg viewBox="0 0 660 165" role="img" aria-label="Three tier segmentation with admin and backup zones">
        <rect x="18" y="20" width="135" height="65" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="85" y="46" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">Web Tier (DMZ)</text>
        <text x="85" y="64" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">HTTPS / WAF</text>
        <line x1="153" y1="52" x2="180" y2="52" stroke="#64748b" strokeWidth="2" />
        <rect x="180" y="20" width="145" height="65" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="252" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Application Tier</text>
        <text x="252" y="64" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">API / Business Logic</text>
        <line x1="325" y1="52" x2="352" y2="52" stroke="#64748b" strokeWidth="2" />
        <rect x="352" y="20" width="145" height="65" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="424" y="46" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">Database Tier</text>
        <text x="424" y="64" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">No Direct Internet</text>
        <rect x="518" y="20" width="124" height="125" rx="8" fill="#0d1322" stroke="#fb7185" />
        <text x="580" y="54" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700">Admin &amp;</text>
        <text x="580" y="70" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700">Backup Zone</text>
        <text x="580" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="9">JIT + Dedicated</text>
        <text x="580" y="106" textAnchor="middle" fill="#cbd5e1" fontSize="9">Backup-Agent Flow</text>
        <rect x="18" y="102" width="479" height="42" rx="8" fill="#0d1322" stroke="#334155" />
        <text x="257" y="127" textAnchor="middle" fill="#cbd5e1" fontSize="10">Inter-Segment Enforcement: Firewalls · ACLs · Security Groups (East-West &amp; North-South)</text>
      </svg>
    </DiagramFigure>
  );
}

export function ItOtDmzDiagram() {
  return (
    <DiagramFigure
      title="Figure 5: IT / OT Segmentation with Industrial DMZ (IDMZ) & Controlled Conduits"
      caption="IT and OT/ICS zones are separated by an Industrial DMZ and controlled conduits—no direct corporate IT-to-PLC path—respecting physical safety and uptime."
    >
      <svg viewBox="0 0 660 115" role="img" aria-label="IT OT segmentation with Industrial DMZ">
        <rect x="20" y="30" width="165" height="54" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="102" y="53" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">Enterprise IT Zone</text>
        <text x="102" y="69" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Corporate Users &amp; ERP</text>
        <line x1="185" y1="57" x2="230" y2="57" stroke="#f59e0b" strokeWidth="2.5" />
        <rect x="230" y="24" width="200" height="66" rx="8" fill="#0d1322" stroke="#f59e0b" strokeWidth="1.8" />
        <text x="330" y="51" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="700">Industrial DMZ (IDMZ)</text>
        <text x="330" y="69" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Controlled Conduits &amp; Jump Hosts</text>
        <line x1="430" y1="57" x2="475" y2="57" stroke="#10b981" strokeWidth="2.5" />
        <rect x="475" y="30" width="165" height="54" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="557" y="53" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">OT / ICS Zone</text>
        <text x="557" y="69" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">SCADA · PLCs (Safety/Uptime)</text>
      </svg>
    </DiagramFigure>
  );
}

export function TelemetryPipelineDiagram() {
  return (
    <DiagramFigure
      title="Figure 6: Enterprise Security Telemetry & SOC Response Pipeline"
      caption="Network, Endpoint, Cloud, and Identity telemetry feed SIEM correlation, human SOC Investigation, and SOAR-supported Response (neither SIEM nor SOAR guarantees automatic containment)."
    >
      <svg viewBox="0 0 660 120" role="img" aria-label="Telemetry to SIEM to SOC to SOAR pipeline">
        <rect x="12" y="28" width="155" height="64" rx="8" fill="#11192c" stroke="#22d3ee" />
        <text x="89" y="52" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="700">Telemetry Sources</text>
        <text x="89" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="9">Network · Endpoint</text>
        <text x="89" y="83" textAnchor="middle" fill="#cbd5e1" fontSize="9">Cloud · Identity</text>
        <line x1="167" y1="60" x2="192" y2="60" stroke="#64748b" strokeWidth="2" />
        <rect x="192" y="28" width="125" height="64" rx="8" fill="#11192c" stroke="#f59e0b" />
        <text x="254" y="55" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">SIEM</text>
        <text x="254" y="73" textAnchor="middle" fill="#cbd5e1" fontSize="9">Collect &amp; Correlate</text>
        <line x1="317" y1="60" x2="342" y2="60" stroke="#64748b" strokeWidth="2" />
        <rect x="342" y="28" width="142" height="64" rx="8" fill="#11192c" stroke="#10b981" />
        <text x="413" y="55" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontWeight="700">SOC Investigation</text>
        <text x="413" y="73" textAnchor="middle" fill="#cbd5e1" fontSize="9">Analyst Verification</text>
        <line x1="484" y1="60" x2="509" y2="60" stroke="#64748b" strokeWidth="2" />
        <rect x="509" y="28" width="139" height="64" rx="8" fill="#11192c" stroke="#fb7185" />
        <text x="578" y="55" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700">SOAR-Supported</text>
        <text x="578" y="73" textAnchor="middle" fill="#cbd5e1" fontSize="9">Orchestrated Response</text>
      </svg>
    </DiagramFigure>
  );
}

export function NovaTechSequenceDiagram() {
  return (
    <DiagramFigure
      title="Figure 7: Illustrative Control-Gap Analysis Teaching Sequence"
      caption="Asset → Threat → Vulnerability → Risk → Control → Residual Risk is an illustrative teaching sequence (not a rigid universal process); risk assessment weighs likelihood, impact, existing safeguards, and uncertainty."
    >
      <svg viewBox="0 0 660 110" role="img" aria-label="Illustrative control gap analysis sequence">
        <rect x="10" y="32" width="96" height="46" rx="6" fill="#11192c" stroke="#22d3ee" />
        <text x="58" y="59" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700">Asset</text>
        <rect x="118" y="32" width="96" height="46" rx="6" fill="#11192c" stroke="#fb7185" />
        <text x="166" y="59" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">Threat</text>
        <rect x="226" y="32" width="96" height="46" rx="6" fill="#11192c" stroke="#f59e0b" />
        <text x="274" y="59" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">Vulnerability</text>
        <rect x="334" y="32" width="96" height="46" rx="6" fill="#11192c" stroke="#fb7185" />
        <text x="382" y="59" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">Risk</text>
        <rect x="442" y="32" width="96" height="46" rx="6" fill="#11192c" stroke="#10b981" />
        <text x="490" y="59" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Control</text>
        <rect x="550" y="32" width="100" height="46" rx="6" fill="#0d1322" stroke="#22d3ee" />
        <text x="600" y="59" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontWeight="700">Residual Risk</text>
      </svg>
    </DiagramFigure>
  );
}
