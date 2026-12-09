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

export function CiaTriadDiagram() {
  return (
    <DiagramFigure
      title="Figure 1: The CIA Triad — Core Security Objectives"
      caption="Confidentiality, Integrity, and Availability form an interdependent triangle. A control that over-indexes on one pillar (e.g., extreme access lockouts) can degrade another (Availability)."
    >
      <svg viewBox="0 0 640 230" role="img" aria-label="CIA Triad diagram">
        <line x1="320" y1="50" x2="145" y2="180" stroke="#93C5FD" strokeWidth="2.5" />
        <line x1="320" y1="50" x2="495" y2="180" stroke="#FDBA74" strokeWidth="2.5" />
        <line x1="145" y1="180" x2="495" y2="180" stroke="#5EEAD4" strokeWidth="2.5" />
        <rect x="210" y="14" width="220" height="56" rx="10" fill="#11192c" stroke="#22d3ee" strokeWidth="2" />
        <text x="320" y="38" textAnchor="middle" fill="#67e8f9" fontSize="13" fontWeight="700">Confidentiality</text>
        <text x="320" y="57" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Encryption · Access Control · MFA</text>
        <rect x="30" y="150" width="225" height="58" rx="10" fill="#11192c" stroke="#10b981" strokeWidth="2" />
        <text x="142" y="175" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">Integrity</text>
        <text x="142" y="194" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">SHA-256 · HMAC · Digital Signatures</text>
        <rect x="385" y="150" width="225" height="58" rx="10" fill="#11192c" stroke="#f59e0b" strokeWidth="2" />
        <text x="497" y="175" textAnchor="middle" fill="#fcd34d" fontSize="13" fontWeight="700">Availability</text>
        <text x="497" y="194" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Redundancy · Backups · DDoS Defense</text>
        <circle cx="320" cy="132" r="30" fill="#0d1322" stroke="#475569" strokeWidth="2" />
        <text x="320" y="136" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontWeight="800">RISK</text>
      </svg>
    </DiagramFigure>
  );
}

export function Fips199Diagram() {
  return (
    <DiagramFigure
      title="Figure 2: NIST FIPS 199 Security Categorization & High-Water Mark"
      caption="Each information type is rated Low, Moderate, or High across Confidentiality, Integrity, and Availability. The system's overall category equals the highest individual rating (the High-Water Mark)."
    >
      <svg viewBox="0 0 660 200" role="img" aria-label="FIPS 199 categorization flow">
        <rect x="20" y="24" width="165" height="44" rx="8" fill="#11192c" stroke="#2563EB" strokeWidth="1.8" />
        <text x="102" y="44" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">Confidentiality: HIGH</text>
        <text x="102" y="59" textAnchor="middle" fill="#cbd5e1" fontSize="10">PHI / PII Exposure</text>

        <rect x="20" y="78" width="165" height="44" rx="8" fill="#11192c" stroke="#14B8A6" strokeWidth="1.8" />
        <text x="102" y="98" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="700">Integrity: HIGH</text>
        <text x="102" y="113" textAnchor="middle" fill="#cbd5e1" fontSize="10">Dosage / Lab Accuracy</text>

        <rect x="20" y="132" width="165" height="44" rx="8" fill="#11192c" stroke="#F97316" strokeWidth="1.8" />
        <text x="102" y="152" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="700">Availability: MODERATE</text>
        <text x="102" y="167" textAnchor="middle" fill="#cbd5e1" fontSize="10">Clinic Portal Uptime</text>

        <line x1="185" y1="46" x2="275" y2="100" stroke="#64748B" strokeWidth="2" />
        <line x1="185" y1="100" x2="275" y2="100" stroke="#64748B" strokeWidth="2" />
        <line x1="185" y1="154" x2="275" y2="100" stroke="#64748B" strokeWidth="2" />

        <rect x="275" y="68" width="165" height="64" rx="10" fill="#f1f5f9" />
        <text x="357" y="95" textAnchor="middle" fill="#0d1322" fontSize="12" fontWeight="700">High-Water Mark</text>
        <text x="357" y="114" textAnchor="middle" fill="#93C5FD" fontSize="10.5">MAX(High, High, Mod)</text>

        <line x1="440" y1="100" x2="490" y2="100" stroke="#2563EB" strokeWidth="2.5" />
        <rect x="490" y="68" width="150" height="64" rx="10" fill="#11192c" stroke="#DC2626" strokeWidth="2" />
        <text x="565" y="95" textAnchor="middle" fill="#fda4af" fontSize="12.5" fontWeight="800">System = HIGH</text>
        <text x="565" y="114" textAnchor="middle" fill="#cbd5e1" fontSize="10">SP 800-53 High Baseline</text>
      </svg>
    </DiagramFigure>
  );
}

export function ConfidentialityArchDiagram() {
  return (
    <DiagramFigure
      title="Figure 3: Confidentiality Across the Three Data States"
      caption="Data must be protected at rest (storage), in transit (network), and in use (memory/runtime). Leaving any single state unencrypted creates an exploitable bypass."
    >
      <svg viewBox="0 0 660 165" role="img" aria-label="Three data states confidentiality diagram">
        <rect x="20" y="25" width="185" height="110" rx="10" fill="#11192c" stroke="#2563EB" strokeWidth="1.8" />
        <text x="112" y="50" textAnchor="middle" fill="#67e8f9" fontSize="12.5" fontWeight="700">1. Data at Rest</text>
        <text x="112" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Disks, DBs, S3, Backups</text>
        <text x="112" y="95" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="600">AES-256 + KMS Keys</text>
        <text x="112" y="114" textAnchor="middle" fill="#94a3b8" fontSize="10">Tokenization &amp; Masking</text>

        <line x1="205" y1="80" x2="238" y2="80" stroke="#64748B" strokeWidth="2" />

        <rect x="238" y="25" width="185" height="110" rx="10" fill="#11192c" stroke="#14B8A6" strokeWidth="1.8" />
        <text x="330" y="50" textAnchor="middle" fill="#6ee7b7" fontSize="12.5" fontWeight="700">2. Data in Transit</text>
        <text x="330" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">APIs, VPNs, Internal Mesh</text>
        <text x="330" y="95" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="600">TLS 1.3 / mTLS / SSH</text>
        <text x="330" y="114" textAnchor="middle" fill="#94a3b8" fontSize="10">Certificate Pinning</text>

        <line x1="423" y1="80" x2="455" y2="80" stroke="#64748B" strokeWidth="2" />

        <rect x="455" y="25" width="185" height="110" rx="10" fill="#11192c" stroke="#F97316" strokeWidth="1.8" />
        <text x="547" y="50" textAnchor="middle" fill="#fcd34d" fontSize="12.5" fontWeight="700">3. Data in Use</text>
        <text x="547" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">RAM, CPU Registers, App</text>
        <text x="547" y="95" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="600">RBAC / ABAC + Enclaves</text>
        <text x="547" y="114" textAnchor="middle" fill="#94a3b8" fontSize="10">Least Privilege &amp; Zeroize</text>
      </svg>
    </DiagramFigure>
  );
}

export function SymVsAsymDiagram() {
  return (
    <DiagramFigure
      title="Figure 4: Symmetric vs. Asymmetric Encryption"
      caption="Symmetric encryption (AES) uses one shared secret key for high-speed bulk data. Asymmetric encryption (RSA/ECDH) uses a public/private key pair to exchange keys and verify identities without pre-shared secrets."
    >
      <svg viewBox="0 0 660 190" role="img" aria-label="Symmetric vs Asymmetric encryption">
        <rect x="20" y="16" width="620" height="72" rx="10" fill="#11192c" stroke="#2563EB" strokeWidth="1.5" />
        <text x="36" y="38" fill="#67e8f9" fontSize="12" fontWeight="700">Symmetric (AES-256-GCM) — Fast Bulk Encryption</text>
        <rect x="36" y="48" width="110" height="28" rx="6" fill="#0d1322" stroke="#93C5FD" />
        <text x="91" y="66" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="600">Plaintext</text>
        <line x1="146" y1="62" x2="210" y2="62" stroke="#2563EB" strokeWidth="2" />
        <rect x="210" y="48" width="130" height="28" rx="6" fill="#2563EB" />
        <text x="275" y="66" textAnchor="middle" fill="#0d1322" fontSize="10.5" fontWeight="700">Shared Key (K)</text>
        <line x1="340" y1="62" x2="405" y2="62" stroke="#2563EB" strokeWidth="2" />
        <rect x="405" y="48" width="210" height="28" rx="6" fill="#0d1322" stroke="#93C5FD" />
        <text x="510" y="66" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="600">Ciphertext &rarr; Decrypt w/ Same (K)</text>

        <rect x="20" y="102" width="620" height="74" rx="10" fill="#11192c" stroke="#14B8A6" strokeWidth="1.5" />
        <text x="36" y="124" fill="#6ee7b7" fontSize="12" fontWeight="700">Asymmetric (RSA / X25519) — Key Exchange &amp; Signatures</text>
        <rect x="36" y="135" width="150" height="28" rx="6" fill="#0d1322" stroke="#5EEAD4" />
        <text x="111" y="153" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="600">Encrypt w/ Public Key</text>
        <line x1="186" y1="149" x2="245" y2="149" stroke="#14B8A6" strokeWidth="2" />
        <rect x="245" y="135" width="145" height="28" rx="6" fill="#6ee7b7" />
        <text x="317" y="153" textAnchor="middle" fill="#0d1322" fontSize="10.5" fontWeight="700">Ciphertext</text>
        <line x1="390" y1="149" x2="445" y2="149" stroke="#14B8A6" strokeWidth="2" />
        <rect x="445" y="135" width="170" height="28" rx="6" fill="#0d1322" stroke="#5EEAD4" />
        <text x="530" y="153" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="600">Decrypt w/ Private Key</text>
      </svg>
    </DiagramFigure>
  );
}

export function HashHmacSigDiagram() {
  return (
    <DiagramFigure
      title="Figure 5: Cryptographic Hash vs. HMAC vs. Digital Signature"
      caption="Unkeyed hashing proves only that bytes did not change accidentally. HMAC adds a shared secret for sender authenticity. Digital signatures use a private key to add non-repudiation."
    >
      <svg viewBox="0 0 660 185" role="img" aria-label="Hash vs HMAC vs Digital Signature comparison">
        <rect x="20" y="18" width="195" height="148" rx="10" fill="#11192c" stroke="#64748B" strokeWidth="1.8" />
        <text x="117" y="42" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontWeight="700">SHA-256 Hash</text>
        <text x="117" y="64" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Input: Message only</text>
        <text x="117" y="92" textAnchor="middle" fill="#16A34A" fontSize="10.5" fontWeight="600">&check; Integrity (unkeyed)</text>
        <text x="117" y="114" textAnchor="middle" fill="#DC2626" fontSize="10.5">&times; Authenticity</text>
        <text x="117" y="136" textAnchor="middle" fill="#DC2626" fontSize="10.5">&times; Non-repudiation</text>

        <rect x="232" y="18" width="195" height="148" rx="10" fill="#11192c" stroke="#2563EB" strokeWidth="1.8" />
        <text x="329" y="42" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="700">HMAC-SHA256</text>
        <text x="329" y="64" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Input: Msg + Shared Secret</text>
        <text x="329" y="92" textAnchor="middle" fill="#16A34A" fontSize="10.5" fontWeight="600">&check; Integrity</text>
        <text x="329" y="114" textAnchor="middle" fill="#16A34A" fontSize="10.5" fontWeight="600">&check; Authenticity (shared)</text>
        <text x="329" y="136" textAnchor="middle" fill="#DC2626" fontSize="10.5">&times; Non-repudiation</text>

        <rect x="444" y="18" width="195" height="148" rx="10" fill="#11192c" stroke="#14B8A6" strokeWidth="1.8" />
        <text x="541" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Digital Signature</text>
        <text x="541" y="64" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Input: Hash + Private Key</text>
        <text x="541" y="92" textAnchor="middle" fill="#16A34A" fontSize="10.5" fontWeight="600">&check; Integrity</text>
        <text x="541" y="114" textAnchor="middle" fill="#16A34A" fontSize="10.5" fontWeight="600">&check; Authenticity (public)</text>
        <text x="541" y="136" textAnchor="middle" fill="#16A34A" fontSize="10.5" fontWeight="600">&check; Non-repudiation</text>
      </svg>
    </DiagramFigure>
  );
}

export function SigVerifyDiagram() {
  return (
    <DiagramFigure
      title="Figure 6: Digital Signature Signing & Verification Workflow"
      caption="The sender hashes the document and signs the digest with their Private Key. The receiver independently hashes the received file and verifies the signature using the sender's Public Key."
    >
      <svg viewBox="0 0 660 170" role="img" aria-label="Digital signature verification workflow">
        <rect x="18" y="20" width="130" height="44" rx="8" fill="#11192c" stroke="#2563EB" />
        <text x="83" y="46" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">Document (M)</text>
        <line x1="148" y1="42" x2="185" y2="42" stroke="#64748B" strokeWidth="2" />
        <rect x="185" y="20" width="120" height="44" rx="8" fill="#0d1322" stroke="#94A3B8" />
        <text x="245" y="46" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="600">SHA-256(M)</text>
        <line x1="305" y1="42" x2="342" y2="42" stroke="#64748B" strokeWidth="2" />
        <rect x="342" y="20" width="150" height="44" rx="8" fill="#11192c" stroke="#F97316" />
        <text x="417" y="46" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">Sign w/ Private Key</text>
        <line x1="492" y1="42" x2="528" y2="42" stroke="#64748B" strokeWidth="2" />
        <rect x="528" y="20" width="114" height="44" rx="8" fill="#f1f5f9" />
        <text x="585" y="46" textAnchor="middle" fill="#0d1322" fontSize="11" fontWeight="700">Signature (S)</text>

        <rect x="18" y="102" width="180" height="44" rx="8" fill="#11192c" stroke="#14B8A6" />
        <text x="108" y="128" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Receiver: SHA-256(M&prime;)</text>
        <line x1="198" y1="124" x2="245" y2="124" stroke="#64748B" strokeWidth="2" />
        <rect x="245" y="102" width="195" height="44" rx="8" fill="#11192c" stroke="#2563EB" />
        <text x="342" y="128" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">Verify(S, Public Key)</text>
        <line x1="440" y1="124" x2="485" y2="124" stroke="#16A34A" strokeWidth="2" />
        <rect x="485" y="102" width="157" height="44" rx="8" fill="#11192c" stroke="#16A34A" strokeWidth="1.8" />
        <text x="563" y="128" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Digests Match = Valid</text>
      </svg>
    </DiagramFigure>
  );
}

export function AvailabilityRedundancyDiagram() {
  return (
    <DiagramFigure
      title="Figure 7: High-Availability Architecture & Redundancy"
      caption="Eliminating single points of failure requires redundant load balancers, multi-zone compute nodes, replicated databases, and immutable offline backups."
    >
      <svg viewBox="0 0 660 185" role="img" aria-label="High availability redundancy architecture">
        <rect x="20" y="65" width="105" height="50" rx="8" fill="#0d1322" stroke="#64748B" />
        <text x="72" y="94" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="700">User Traffic</text>
        <line x1="125" y1="90" x2="165" y2="90" stroke="#2563EB" strokeWidth="2" />

        <rect x="165" y="55" width="130" height="70" rx="10" fill="#11192c" stroke="#2563EB" strokeWidth="1.8" />
        <text x="230" y="85" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">Load Balancer</text>
        <text x="230" y="103" textAnchor="middle" fill="#cbd5e1" fontSize="10">+ DDoS / WAF</text>

        <line x1="295" y1="75" x2="350" y2="45" stroke="#14B8A6" strokeWidth="2" />
        <line x1="295" y1="105" x2="350" y2="135" stroke="#14B8A6" strokeWidth="2" />

        <rect x="350" y="20" width="135" height="50" rx="8" fill="#11192c" stroke="#14B8A6" />
        <text x="417" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">App Node (AZ-1)</text>
        <text x="417" y="58" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Active-Active</text>

        <rect x="350" y="110" width="135" height="50" rx="8" fill="#11192c" stroke="#14B8A6" />
        <text x="417" y="132" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">App Node (AZ-2)</text>
        <text x="417" y="148" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Auto-Failover</text>

        <line x1="485" y1="45" x2="525" y2="90" stroke="#F97316" strokeWidth="2" />
        <line x1="485" y1="135" x2="525" y2="90" stroke="#F97316" strokeWidth="2" />

        <rect x="525" y="48" width="118" height="84" rx="10" fill="#11192c" stroke="#F97316" strokeWidth="1.8" />
        <text x="584" y="76" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">Primary + Replica</text>
        <text x="584" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10">DB Cluster</text>
        <text x="584" y="114" textAnchor="middle" fill="#6ee7b7" fontSize="9.5">+ Immutable Backup</text>
      </svg>
    </DiagramFigure>
  );
}

export function RtoRpoTimelineDiagram() {
  return (
    <DiagramFigure
      title="Figure 8: RPO vs. RTO Disaster Recovery Timeline"
      caption="RPO looks backward from the outage to the last clean backup (maximum tolerable data loss). RTO looks forward from the outage to full service restoration (maximum tolerable downtime)."
    >
      <svg viewBox="0 0 660 150" role="img" aria-label="RTO and RPO timeline">
        <line x1="45" y1="86" x2="615" y2="86" stroke="#334155" strokeWidth="2.5" />
        <circle cx="130" cy="86" r="8" fill="#14B8A6" />
        <text x="130" y="115" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Last Clean Backup</text>

        <circle cx="330" cy="86" r="9" fill="#DC2626" />
        <text x="330" y="115" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">Incident / Outage</text>

        <circle cx="530" cy="86" r="8" fill="#2563EB" />
        <text x="530" y="115" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">Service Restored</text>

        <line x1="130" y1="45" x2="326" y2="45" stroke="#14B8A6" strokeWidth="3.5" />
        <text x="228" y="34" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="700">RPO (Max Data Loss Window)</text>

        <line x1="334" y1="45" x2="530" y2="45" stroke="#F97316" strokeWidth="3.5" />
        <text x="432" y="34" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="700">RTO (Max Downtime Window)</text>
      </svg>
    </DiagramFigure>
  );
}

export function CiaTradeoffsDiagram() {
  return (
    <DiagramFigure
      title="Figure 9: Balancing CIA Trade-offs Across Domains"
      caption="Different missions prioritize the triad differently: Healthcare trauma systems cannot stall Availability; Financial ledgers cannot tolerate Integrity drift; Intelligence vaults prioritize Confidentiality."
    >
      <svg viewBox="0 0 660 165" role="img" aria-label="CIA tradeoffs across domains">
        <rect x="20" y="20" width="195" height="125" rx="10" fill="#11192c" stroke="#F97316" strokeWidth="1.8" />
        <text x="117" y="46" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="700">Emergency Healthcare</text>
        <text x="117" y="72" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="600">1st: Availability &amp; Integrity</text>
        <text x="117" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10">Break-glass access +</text>
        <text x="117" y="112" textAnchor="middle" fill="#cbd5e1" fontSize="10">mandatory audit logs</text>

        <rect x="232" y="20" width="195" height="125" rx="10" fill="#11192c" stroke="#14B8A6" strokeWidth="1.8" />
        <text x="329" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Core Banking Ledger</text>
        <text x="329" y="72" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="600">1st: Integrity &amp; Confidentiality</text>
        <text x="329" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10">ACID transactions, MFA,</text>
        <text x="329" y="112" textAnchor="middle" fill="#cbd5e1" fontSize="10">dual-control approvals</text>

        <rect x="444" y="20" width="195" height="125" rx="10" fill="#11192c" stroke="#2563EB" strokeWidth="1.8" />
        <text x="541" y="46" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="700">Classified / IP Vault</text>
        <text x="541" y="72" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="600">1st: Confidentiality</text>
        <text x="541" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10">Air-gapped MAC labels,</text>
        <text x="541" y="112" textAnchor="middle" fill="#cbd5e1" fontSize="10">hardware tokens</text>
      </svg>
    </DiagramFigure>
  );
}

export function AaaWorkflowDiagram() {
  return (
    <DiagramFigure
      title="Figure 10: The AAA Access-Control Pipeline"
      caption="Every enterprise session progresses from Identification (claiming an identity) through Authentication (proving it), Authorization (enforcing policy), and Accounting (recording immutable audit logs)."
    >
      <svg viewBox="0 0 660 120" role="img" aria-label="AAA workflow pipeline">
        <rect x="15" y="30" width="135" height="58" rx="8" fill="#0d1322" stroke="#64748B" />
        <text x="82" y="55" textAnchor="middle" fill="#f1f5f9" fontSize="11.5" fontWeight="700">1. Identification</text>
        <text x="82" y="73" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Claim username/ID</text>
        <line x1="150" y1="59" x2="178" y2="59" stroke="#2563EB" strokeWidth="2" />

        <rect x="178" y="30" width="142" height="58" rx="8" fill="#11192c" stroke="#2563EB" strokeWidth="1.8" />
        <text x="249" y="55" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">2. Authentication</text>
        <text x="249" y="73" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Verify MFA / Key</text>
        <line x1="320" y1="59" x2="348" y2="59" stroke="#2563EB" strokeWidth="2" />

        <rect x="348" y="30" width="142" height="58" rx="8" fill="#11192c" stroke="#14B8A6" strokeWidth="1.8" />
        <text x="419" y="55" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="700">3. Authorization</text>
        <text x="419" y="73" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">RBAC / ABAC Policy</text>
        <line x1="490" y1="59" x2="518" y2="59" stroke="#2563EB" strokeWidth="2" />

        <rect x="518" y="30" width="128" height="58" rx="8" fill="#11192c" stroke="#F97316" strokeWidth="1.8" />
        <text x="582" y="55" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="700">4. Accounting</text>
        <text x="582" y="73" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">SIEM Audit Trail</text>
      </svg>
    </DiagramFigure>
  );
}

export function ParkerianHexadDiagram() {
  return (
    <DiagramFigure
      title="Figure 11: The Parkerian Hexad (Six Attributes)"
      caption="Donn Parker expanded the CIA Triad with Possession/Control, Authenticity, and Utility to model nuanced failures such as encrypted tape theft or unusable data formats."
    >
      <svg viewBox="0 0 660 175" role="img" aria-label="Parkerian Hexad six attributes">
        <rect x="20" y="18" width="195" height="64" rx="8" fill="#11192c" stroke="#2563EB" />
        <text x="117" y="44" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="700">Confidentiality</text>
        <text x="117" y="63" textAnchor="middle" fill="#cbd5e1" fontSize="10">Limit unauthorized reading</text>

        <rect x="232" y="18" width="195" height="64" rx="8" fill="#11192c" stroke="#14B8A6" />
        <text x="329" y="44" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Integrity</text>
        <text x="329" y="63" textAnchor="middle" fill="#cbd5e1" fontSize="10">Data correctness &amp; completeness</text>

        <rect x="444" y="18" width="195" height="64" rx="8" fill="#11192c" stroke="#F97316" />
        <text x="541" y="44" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="700">Availability</text>
        <text x="541" y="63" textAnchor="middle" fill="#cbd5e1" fontSize="10">Timely operational access</text>

        <rect x="20" y="96" width="195" height="64" rx="8" fill="#11192c" stroke="#0F172A" />
        <text x="117" y="122" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontWeight="700">Possession / Control</text>
        <text x="117" y="141" textAnchor="middle" fill="#cbd5e1" fontSize="10">Physical or logical custody</text>

        <rect x="232" y="96" width="195" height="64" rx="8" fill="#11192c" stroke="#0F172A" />
        <text x="329" y="122" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontWeight="700">Authenticity</text>
        <text x="329" y="141" textAnchor="middle" fill="#cbd5e1" fontSize="10">True origin &amp; attribution</text>

        <rect x="444" y="96" width="195" height="64" rx="8" fill="#11192c" stroke="#0F172A" />
        <text x="541" y="122" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontWeight="700">Utility</text>
        <text x="541" y="141" textAnchor="middle" fill="#cbd5e1" fontSize="10">Usefulness &amp; readable format</text>
      </svg>
    </DiagramFigure>
  );
}

export function StrideDiagram() {
  return (
    <DiagramFigure
      title="Figure 12: STRIDE Threat Categories Mapped to Violated Properties"
      caption="STRIDE classifies attacker techniques against the exact security property each threat undermines, bridging threat modeling directly back to CIA + AAA."
    >
      <svg viewBox="0 0 660 175" role="img" aria-label="STRIDE threat model mapping">
        <rect x="20" y="16" width="195" height="66" rx="8" fill="#11192c" stroke="#2563EB" />
        <text x="117" y="42" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">S — Spoofing</text>
        <text x="117" y="61" textAnchor="middle" fill="#cbd5e1" fontSize="10">Breaks Authentication</text>

        <rect x="232" y="16" width="195" height="66" rx="8" fill="#11192c" stroke="#14B8A6" />
        <text x="329" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="700">T — Tampering</text>
        <text x="329" y="61" textAnchor="middle" fill="#cbd5e1" fontSize="10">Breaks Integrity</text>

        <rect x="444" y="16" width="195" height="66" rx="8" fill="#11192c" stroke="#F97316" />
        <text x="541" y="42" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="700">R — Repudiation</text>
        <text x="541" y="61" textAnchor="middle" fill="#cbd5e1" fontSize="10">Breaks Non-repudiation</text>

        <rect x="20" y="96" width="195" height="66" rx="8" fill="#11192c" stroke="#2563EB" />
        <text x="117" y="122" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">I — Info Disclosure</text>
        <text x="117" y="141" textAnchor="middle" fill="#cbd5e1" fontSize="10">Breaks Confidentiality</text>

        <rect x="232" y="96" width="195" height="66" rx="8" fill="#11192c" stroke="#F97316" />
        <text x="329" y="122" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="700">D — Denial of Service</text>
        <text x="329" y="141" textAnchor="middle" fill="#cbd5e1" fontSize="10">Breaks Availability</text>

        <rect x="444" y="96" width="195" height="66" rx="8" fill="#11192c" stroke="#DC2626" />
        <text x="541" y="122" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700">E — Elev. of Privilege</text>
        <text x="541" y="141" textAnchor="middle" fill="#cbd5e1" fontSize="10">Breaks Authorization</text>
      </svg>
    </DiagramFigure>
  );
}

export function DesignPrinciplesDiagram() {
  return (
    <DiagramFigure
      title="Figure 13: Saltzer & Schroeder's Eight Design Principles (1975)"
      caption="These timeless architectural principles prevent entire classes of design flaws by keeping mechanisms simple, denying by default, checking every access, and minimizing shared trust."
    >
      <svg viewBox="0 0 660 190" role="img" aria-label="Saltzer and Schroeder 8 design principles">
        <rect x="18" y="16" width="150" height="72" rx="8" fill="#11192c" stroke="#2563EB" />
        <text x="93" y="42" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">1. Economy of</text>
        <text x="93" y="57" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">Mechanism</text>
        <text x="93" y="75" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Keep design simple</text>

        <rect x="178" y="16" width="150" height="72" rx="8" fill="#11192c" stroke="#2563EB" />
        <text x="253" y="42" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">2. Fail-Safe</text>
        <text x="253" y="57" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">Defaults</text>
        <text x="253" y="75" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Deny by default</text>

        <rect x="338" y="16" width="150" height="72" rx="8" fill="#11192c" stroke="#14B8A6" />
        <text x="413" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">3. Complete</text>
        <text x="413" y="57" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Mediation</text>
        <text x="413" y="75" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Check every access</text>

        <rect x="498" y="16" width="144" height="72" rx="8" fill="#11192c" stroke="#14B8A6" />
        <text x="570" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">4. Open</text>
        <text x="570" y="57" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Design</text>
        <text x="570" y="75" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">No obscurity</text>

        <rect x="18" y="102" width="150" height="72" rx="8" fill="#11192c" stroke="#F97316" />
        <text x="93" y="128" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">5. Separation</text>
        <text x="93" y="143" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">of Privilege</text>
        <text x="93" y="161" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Require 2+ keys</text>

        <rect x="178" y="102" width="150" height="72" rx="8" fill="#11192c" stroke="#F97316" />
        <text x="253" y="128" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">6. Least</text>
        <text x="253" y="143" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">Privilege</text>
        <text x="253" y="161" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Minimal authority</text>

        <rect x="338" y="102" width="150" height="72" rx="8" fill="#11192c" stroke="#64748B" />
        <text x="413" y="128" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="700">7. Least Common</text>
        <text x="413" y="143" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="700">Mechanism</text>
        <text x="413" y="161" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Isolate shared state</text>

        <rect x="498" y="102" width="144" height="72" rx="8" fill="#11192c" stroke="#64748B" />
        <text x="570" y="128" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="700">8. Psychological</text>
        <text x="570" y="143" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="700">Acceptability</text>
        <text x="570" y="161" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Usable controls</text>
      </svg>
    </DiagramFigure>
  );
}
