import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  Terminal,
  BookOpen,
  ExternalLink,
  Briefcase,
} from 'lucide-react';
import {
  ThreatToRiskDiagram,
  ThreatActorDiagram,
  AttackSurfaceDiagram,
  VulnLifecycleDiagram,
  ExploitLifecycleDiagram,
  RiskMatrixDiagram,
  InherentResidualDiagram,
  CvssV4Diagram,
  CvssVsEpssDiagram,
  CveCweCpeDiagram,
  PrioritizationWorkflowDiagram,
  SocInvestigationDiagram,
} from './M01L3Diagrams.jsx';

export const M01_L3_LEARNING_OBJECTIVES = [
  'Identify different threat sources and threat actors (motivation, capability, opportunity).',
  'Differentiate threats, vulnerabilities, exploits, payloads, and attack vectors.',
  'Understand attack surfaces and vulnerability categories (software, hardware, network, identity, cloud, human).',
  'Calculate qualitative and quantitative cybersecurity risk, including SLE and ALE.',
  'Understand CVSS v4.0 and EPSS, their differences, and how to combine them.',
  'Interpret CVE, CWE, and CPE identifiers and understand CISA KEV prioritization.',
  'Apply risk and threat concepts to SOC investigations and analyze Heartbleed, Log4Shell, and WannaCry.',
];

const TOC_ITEMS = [
  { id: 't1', label: 'T1. Threats & Threat Actors' },
  { id: 't2', label: 'T2. Vulnerabilities & Attack Surfaces' },
  { id: 't3', label: 'T3. Exploits, Payloads & Attack Vectors' },
  { id: 't4', label: 'T4. Cybersecurity Risk (SLE / ALE)' },
  { id: 't5', label: 'T5. CVSS v4.0 & EPSS' },
  { id: 't6', label: 'T6. CVE, CWE, CPE & NVD' },
  { id: 't7', label: 'T7. CISA Known Exploited Vulnerabilities' },
  { id: 't8', label: 'T8. Applying Concepts in a SOC' },
  { id: 't9', label: 'T9. Real-World Case Studies' },
  { id: 'python-examples', label: 'Python Calculators & Analysis (6 Examples)' },
  { id: 'hands-on-lab', label: 'Safe Guided Lab (Linux / WSL)' },
  { id: 'careerplus-connections', label: 'CareerPlus Course Connections' },
  { id: 'revision-support', label: 'Summary, Exercises, Glossary & References' },
];

function CodeExample({ title, objective, language = 'python', code, lineByLine, expectedOutput, explanation }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div style={{ margin: '1.1rem 0' }}>
      {objective && (
        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #cbd5e1)', marginBottom: 6 }}>
          <strong style={{ color: '#67e8f9' }}>Objective:</strong> {objective}
        </p>
      )}
      <div className="l2-code-wrap" style={{ margin: 0 }}>
        <div className="l2-code-header">
          <span>{language} · {title}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="cp-btn-secondary"
            style={{ padding: '0.22rem 0.55rem', fontSize: '0.72rem' }}
          >
            {copied ? <Check size={13} color="#34d399" /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
        <pre className="l2-code-pre">
          <code>{code}</code>
        </pre>
      </div>
      {expectedOutput && (
        <div
          style={{
            marginTop: '0.45rem',
            padding: '0.7rem 0.85rem',
            borderRadius: 8,
            border: '1px solid rgba(56, 189, 248, 0.16)',
            background: '#0d1322',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
            fontSize: '0.75rem',
            color: 'var(--text-primary, #e2e8f0)',
            whiteSpace: 'pre-wrap',
          }}
        >
          <strong style={{ display: 'block', marginBottom: 4, color: '#22d3ee', fontFamily: 'Inter, sans-serif' }}>
            Expected Output:
          </strong>
          {expectedOutput}
        </div>
      )}
      {(lineByLine || explanation) && (
        <div
          style={{
            marginTop: '0.45rem',
            padding: '0.75rem 0.9rem',
            borderRadius: 8,
            border: '1px solid rgba(56, 189, 248, 0.14)',
            background: '#11192c',
            fontSize: '0.82rem',
            color: 'var(--text-secondary, #cbd5e1)',
          }}
        >
          {lineByLine && (
            <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: 3 }}>
              {lineByLine.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {explanation && (
            <p style={{ marginTop: lineByLine ? 8 : 0, color: '#94a3b8' }}>
              <strong style={{ color: 'var(--text-primary, #f1f5f9)' }}>Result:</strong> {explanation}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

const PY_QUAL_RISK = `# Educational demonstration — illustrative 1–5 qualitative scale (not a universal standard)
def classify_risk(likelihood: int, impact: int) -> tuple[int, str]:
    score = likelihood * impact
    if score >= 15:
        band = "Critical"
    elif score >= 10:
        band = "High"
    elif score >= 5:
        band = "Medium"
    else:
        band = "Low"
    return score, band

print("Inherent (4x4):", classify_risk(4, 4))
print("Residual (1x4):", classify_risk(1, 4))`;

const PY_SLE_ALE = `def calculate_sle_ale(asset_value: float, exposure_factor: float, aro: float) -> tuple[float, float]:
    sle = asset_value * exposure_factor
    ale = sle * aro
    return sle, ale

sle, ale = calculate_sle_ale(asset_value=600_000, exposure_factor=0.25, aro=2.0)
print(f"SLE: \${sle:,.2f}")
print(f"ALE: \${ale:,.2f} per year")`;

const PY_CVSS_EPSS = `# Educational prioritization demo (not an official CVSS or EPSS calculator)
findings = [
    {"cve": "CVE-DEMO-1001", "cvss": 9.4, "epss": 0.01, "kev": False, "exposed": True},
    {"cve": "CVE-DEMO-2002", "cvss": 7.8, "epss": 0.89, "kev": True,  "exposed": True},
    {"cve": "CVE-DEMO-3003", "cvss": 8.1, "epss": 0.42, "kev": False, "exposed": False},
]

def priority_key(item):
    # Higher tuple sorts first when reverse=True: KEV > Exposed > EPSS > CVSS
    return (item["kev"], item["exposed"], item["epss"], item["cvss"])

for rank, item in enumerate(sorted(findings, key=priority_key, reverse=True), start=1):
    print(f"#{rank} {item['cve']} | KEV={item['kev']} | EPSS={item['epss']} | CVSS={item['cvss']}")`;

const PY_INVENTORY = `inventory = [
    {"host": "web-01", "stack": "python/django", "packages": ["django==5.0", "log4j-core-2.14.1-sidecar"]},
    {"host": "api-02", "stack": "python/fastapi", "packages": ["fastapi==0.110", "uvicorn==0.27"]},
]

for host in inventory:
    java_hits = [p for p in host["packages"] if "log4j" in p.lower()]
    status = f"INVESTIGATE ({java_hits})" if java_hits else "No Log4j package found"
    print(f"{host['host']} ({host['stack']}): {status}")`;

const PY_RISK_REGISTER = `risk_register = [
    {"id": "R-01", "asset": "HR Portal", "inherent": 16, "residual": 4, "treatment": "Mitigate"},
    {"id": "R-02", "asset": "Legacy TLS 1.0 Host", "inherent": 12, "residual": 0, "treatment": "Avoid"},
    {"id": "R-03", "asset": "Marketing Blog", "inherent": 3, "residual": 3, "treatment": "Accept"},
]

for row in sorted(risk_register, key=lambda r: r["residual"], reverse=True):
    print(f"{row['id']} | {row['asset']} | Inherent={row['inherent']} -> Residual={row['residual']} ({row['treatment']})")`;

const PY_REMEDIATION_PRIORITY = `# Educational weighted priority score (simplified demonstration)
vulns = [
    {"id": "V-1", "cvss": 9.4, "epss": 0.01, "kev": False},
    {"id": "V-2", "cvss": 7.8, "epss": 0.89, "kev": True},
    {"id": "V-3", "cvss": 8.5, "epss": 0.35, "kev": False},
]

def remediation_score(v):
    return round((v["cvss"] * 4) + (v["epss"] * 40) + (30 if v["kev"] else 0), 2)

ranked = sorted(vulns, key=remediation_score, reverse=True)
for v in ranked:
    print(f"{v['id']}: priority_score={remediation_score(v)} (CVSS={v['cvss']}, EPSS={v['epss']}, KEV={v['kev']})")`;

const LAB_SCRIPT = `# Local-only Linux/WSL lab using simulated asset & vulnerability records
mkdir -p ~/m01-l3-risk-lab && cd ~/m01-l3-risk-lab

cat << 'EOF' > assets.json
[
  {"asset": "edge-vpn-01", "value": 600000, "ef": 0.25, "aro": 2.0, "cvss": 7.8, "epss": 0.89, "kev": true},
  {"asset": "internal-wiki", "value": 80000, "ef": 0.15, "aro": 0.5, "cvss": 9.1, "epss": 0.02, "kev": false}
]
EOF

python3 - << 'PYEOF'
import json
with open("assets.json") as f:
    records = json.load(f)

ranked = sorted(records, key=lambda r: (r["kev"], r["epss"], r["cvss"]), reverse=True)
print("=== Illustrative Risk Register ===")
for i, r in enumerate(ranked, 1):
    sle = r["value"] * r["ef"]
    ale = sle * r["aro"]
    action = "Immediate compensating controls + patch" if r["kev"] else "Standard patch cycle"
    print(f"{i}. {r['asset']} | KEV={r['kev']} | EPSS={r['epss']} | SLE=\${sle:,.0f} | ALE=\${ale:,.0f} | {action}")
PYEOF

# Cleanup local lab directory
cd ~ && rm -rf ~/m01-l3-risk-lab`;

export default function M01L3Content() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Lesson Overview Card */}
      <section className="cp-card" style={{ borderTop: '3px solid #22d3ee', padding: '1.25rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.75rem' }}>
          <span className="cp-badge cp-badge--blue">Module 01 · Lesson 03 of 05</span>
          <span className="cp-badge">Difficulty: Beginner to Intermediate</span>
          <span className="cp-badge">Estimated Time: 90–120 min</span>
          <span className="cp-badge cp-badge--orange">+150 XP</span>
        </div>

        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #cbd5e1)', marginBottom: '0.85rem' }}>
          <strong style={{ color: 'var(--text-primary, #f1f5f9)' }}>Prerequisites:</strong> M01 L1 – What is
          Cybersecurity? Scope, Domains &amp; Threat Landscape · M01 L2 – The CIA Triad &amp; Core
          Security Principles.
        </p>

        <div className="cp-subcard" style={{ padding: '0.9rem 1rem', marginBottom: '0.85rem' }}>
          <p className="cp-eyebrow" style={{ marginBottom: '0.45rem' }}>
            Learning Objectives
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: 'var(--text-primary, #e2e8f0)' }}>
            {M01_L3_LEARNING_OBJECTIVES.map((obj) => (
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
            {TOC_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="l2-toc-link">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Topic 1 */}
      <section id="t1" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Topic 1</span>
        <h2 className="cp-h2">Threats and Threat Actors</h2>
        <p style={{ marginTop: 10 }}>
          A <strong>cybersecurity threat</strong> is any circumstance or event with the potential to
          adversely impact organizational operations, assets, or individuals through unauthorized
          access, destruction, disclosure, or modification of information. A <strong>threat source</strong>{' '}
          is the origin of that danger (human, environmental, or technological), while a{' '}
          <strong>threat event</strong> is the actual occurrence (such as a phishing campaign,
          misconfigured deployment, or data-center power loss).
        </p>
        <p style={{ marginTop: 8 }}>
          <strong>Conceptual Relationship:</strong>{' '}
          <code>Threat → Vulnerability → Exploitation/Event → Impact → Risk</code>. Importantly,
          this is a conceptual model rather than a universal sequence: accidental human errors and
          environmental events (floods, hardware failures) can cause severe CIA impact without any
          software exploit. Similarly, classifying a threat as <strong>internal</strong> or{' '}
          <strong>external</strong> depends on origin, access, and trust relationships—never assume
          internal network traffic is automatically trustworthy.
        </p>
        <ThreatToRiskDiagram />
        <ThreatActorDiagram />
        <div className="cp-table-wrap" style={{ marginTop: '0.85rem' }}>
          <table className="cp-table">
            <thead>
              <tr>
                <th>Actor Category</th>
                <th>Primary Motivation</th>
                <th>Targeting Style</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Cybercriminals</strong></td><td>Financial gain (ransomware, fraud, data extortion)</td><td>Both opportunistic &amp; targeted</td></tr>
              <tr><td><strong>Nation-State (APTs)</strong></td><td>Geopolitical espionage, disruption, IP theft</td><td>Highly targeted, stealthy</td></tr>
              <tr><td><strong>Hacktivists</strong></td><td>Ideological, political, or social protest</td><td>Targeted or opportunistic</td></tr>
              <tr><td><strong>Insiders</strong></td><td>Malicious grievance/profit or accidental negligence</td><td>Internal trusted access</td></tr>
              <tr><td><strong>Opportunistic Attackers</strong></td><td>Quick monetization (cryptomining, botnets)</td><td>Mass automated scanning</td></tr>
              <tr><td><strong>Competitors</strong></td><td>Industrial espionage &amp; trade-secret theft</td><td>Targeted</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Topic 2 */}
      <section id="t2" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Topic 2</span>
        <h2 className="cp-h2">Vulnerabilities and Attack Surfaces</h2>
        <p style={{ marginTop: 10 }}>
          A <strong>vulnerability</strong> is a weakness in an information system, security
          procedure, internal control, or implementation that could be exploited or triggered by a
          threat source. <strong>CWE</strong> generally describes abstract weakness categories (e.g.,
          missing bounds checking), whereas a vulnerability is a specific flaw in a product, system,
          or configuration. Note that not every vulnerability receives a CVE identifier, and
          disclosure/CVE assignment sequences vary across vendors and coordinators.
        </p>
        <AttackSurfaceDiagram />
        <VulnLifecycleDiagram />
        <ul style={{ marginTop: 10, paddingLeft: '1.3rem', fontSize: '0.86rem' }}>
          <li><strong>Attack Surface vs. Attack Vector:</strong> The attack surface is the sum of exposed network, application, identity, and cloud entry points (external and internal); the attack vector is the specific path used to reach a point on that surface.</li>
          <li><strong>Categories:</strong> Software flaws, hardware flaws, network/protocol weaknesses, identity &amp; access weaknesses, cloud misconfigurations, and human/process weaknesses.</li>
        </ul>
      </section>

      {/* Topic 3 */}
      <section id="t3" className="l2-topic-card">
        <span className="cp-badge cp-badge--orange" style={{ marginBottom: 8 }}>Topic 3</span>
        <h2 className="cp-h2">Exploits, Payloads and Attack Vectors</h2>
        <p style={{ marginTop: 10 }}>
          An <strong>exploit</strong> is the technique or code that takes advantage of a
          vulnerability, whereas a <strong>payload</strong> is the action executed after exploitation
          succeeds (e.g., opening a reverse shell or deploying ransomware). A{' '}
          <strong>zero-day exploit</strong> refers to exploitation occurring before a vendor fix is
          available—not simply a flaw unknown to everyone.
        </p>
        <ExploitLifecycleDiagram />
        <div className="cp-callout-emerald" style={{ marginTop: '0.85rem' }}>
          <strong>Primary SQL Injection Defense:</strong> Always use{' '}
          <strong>parameterized queries (prepared statements)</strong> so user input is treated
          strictly as data, never executable SQL. Input validation alone is not a reliable
          substitute.
        </div>
      </section>

      {/* Topic 4 */}
      <section id="t4" className="l2-topic-card">
        <span className="cp-badge cp-badge--emerald" style={{ marginBottom: 8 }}>Topic 4</span>
        <h2 className="cp-h2">Cybersecurity Risk (Qualitative, SLE &amp; ALE)</h2>
        <p style={{ marginTop: 10 }}>
          Risk combines <strong>Likelihood</strong> and <strong>Impact</strong>.{' '}
          <strong>Inherent risk</strong> is the exposure before controls;{' '}
          <strong>residual risk</strong> is what remains after controls are applied. Organizations
          track these in a <strong>Risk Register</strong> against their <strong>Risk Appetite</strong>{' '}
          and <strong>Risk Tolerance</strong>, choosing to <strong>Avoid</strong>,{' '}
          <strong>Mitigate</strong>, <strong>Transfer</strong>, or <strong>Accept</strong> risk.
        </p>
        <RiskMatrixDiagram />
        <InherentResidualDiagram />
        <div className="cp-callout-blue" style={{ marginTop: '0.85rem' }}>
          <strong>Worked Quantitative Example:</strong> Asset Value = <code>$600,000</code>, Exposure
          Factor (EF) = <code>0.25</code>, Annual Rate of Occurrence (ARO) = <code>2.0</code>.
          <br />
          <code>SLE = Asset Value × EF = $600,000 × 0.25 = $150,000</code>
          <br />
          <code>ALE = SLE × ARO = $150,000 × 2.0 = $300,000/year</code>
        </div>
      </section>

      {/* Topic 5 */}
      <section id="t5" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Topic 5</span>
        <h2 className="cp-h2">CVSS v4.0 and EPSS</h2>
        <p style={{ marginTop: 10 }}>
          <strong>CVSS v4.0</strong> measures technical severity across four groups: Base, Threat,
          Environmental, and Supplemental. Base Exploitability includes{' '}
          <strong>Attack Vector (AV)</strong>, <strong>Attack Complexity (AC)</strong> (inherent
          conditions/complexity of the vulnerable component),{' '}
          <strong>Attack Requirements (AT)</strong> (prerequisite deployment/execution conditions),{' '}
          <strong>Privileges Required (PR)</strong>, and <strong>User Interaction (UI)</strong>.
          Impact is split into <strong>Vulnerable System (VC, VI, VA)</strong> and{' '}
          <strong>Subsequent System (SC, SI, SA)</strong>—replacing CVSS v3.1&rsquo;s Scope metric.
        </p>
        <CvssV4Diagram />
        <CvssVsEpssDiagram />
        <p style={{ marginTop: 8, fontSize: '0.86rem', color: '#94a3b8' }}>
          <strong>EPSS</strong> outputs a 0–1 probability estimating the likelihood of exploitation
          in the wild over the next 30 days (updated daily). CVSS Base Score alone does not capture
          exploitation probability or organizational asset context.
        </p>
      </section>

      {/* Topic 6 */}
      <section id="t6" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Topic 6</span>
        <h2 className="cp-h2">CVE, CWE, CPE and NVD</h2>
        <CveCweCpeDiagram />
        <ul style={{ marginTop: 8, paddingLeft: '1.3rem', fontSize: '0.86rem' }}>
          <li><strong>CVE:</strong> Specific vulnerability identifier (e.g., <code>CVE-2021-44228</code>).</li>
          <li><strong>CWE:</strong> Weakness classification catalog (e.g., <code>CWE-917</code>, <code>CWE-502</code>).</li>
          <li><strong>CPE:</strong> Machine-readable product/platform naming format for software inventory matching in NVD.</li>
          <li><strong>CISA KEV:</strong> Catalog of vulnerabilities with confirmed evidence of exploitation in the wild (not an identifier system).</li>
        </ul>
      </section>

      {/* Topic 7 */}
      <section id="t7" className="l2-topic-card">
        <span className="cp-badge cp-badge--orange" style={{ marginBottom: 8 }}>Topic 7</span>
        <h2 className="cp-h2">CISA Known Exploited Vulnerabilities (KEV)</h2>
        <p style={{ marginTop: 10 }}>
          Inclusion in CISA KEV indicates confirmed evidence of exploitation in the wild—though it
          does not mean every environment is currently under active attack. Binding Operational
          Directive <strong>BOD 22-01</strong> mandates remediation timelines for relevant U.S.
          federal civilian agencies (illustrative 48-hour, 7-day, or 30-day SLAs in private
          organizations are policy choices, not universal mandates). When patches require testing,
          apply compensating controls (restrict management interfaces, enforce MFA, monitor logs)
          and verify patches after deployment.
        </p>
        <PrioritizationWorkflowDiagram />
      </section>

      {/* Topic 8 */}
      <section id="t8" className="l2-topic-card">
        <span className="cp-badge cp-badge--emerald" style={{ marginBottom: 8 }}>Topic 8</span>
        <h2 className="cp-h2">Applying Concepts in a SOC (Three Scenarios)</h2>
        <SocInvestigationDiagram />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.85rem' }}>
          <div className="cp-subcard">
            <strong>Scenario 1 — Internet-Facing Server + High CVSS &amp; High EPSS:</strong>{' '}
            Verify asset ownership and exposure → correlate CVE/EPSS/KEV → assess likelihood &amp;
            impact → collect access/EDR logs → apply WAF/ACL containment → patch &amp; verify →
            document &amp; update SLA policy.
          </div>
          <div className="cp-subcard">
            <strong>Scenario 2 — Phishing + Compromised Credentials &amp; Suspicious Login:</strong>{' '}
            Inspect email/identity alert → verify user role &amp; MFA status → correlate anomalous
            IP/geo → preserve sign-in &amp; inbox-rule logs → revoke sessions &amp; reset
            credentials → enforce phishing-resistant MFA → document lessons learned.
          </div>
          <div className="cp-subcard">
            <strong>Scenario 3 — WAF Detects Log4Shell Payloads Against Python/Django Host:</strong>{' '}
            Do <strong>not</strong> assume immunity. Verify the full dependency and infrastructure
            inventory (reverse proxies, sidecars, shared Java components), check whether the WAF
            blocked or merely alerted, inspect application/WAF/network logs, and never conclude no
            compromise occurred solely because outbound callbacks are absent.
          </div>
        </div>
      </section>

      {/* Topic 9 */}
      <section id="t9" className="l2-topic-card">
        <span className="cp-badge cp-badge--rose" style={{ marginBottom: 8 }}>Topic 9</span>
        <h2 className="cp-h2">Real-World Case Studies</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.85rem' }}>
          <div className="cp-callout-rose">
            <strong>1. Heartbleed (CVE-2014-0160):</strong> Missing bounds check in OpenSSL&rsquo;s
            TLS heartbeat extension allowed a peer to receive up to <strong>64 KB</strong> of
            additional process memory per request (Confidentiality failure). Remediation required
            patching OpenSSL and rotating TLS certificates and private keys.
          </div>
          <div className="cp-callout-orange">
            <strong>2. Log4Shell (CVE-2021-44228):</strong> Apache Log4j Core JNDI lookup flaw
            enabling remote code execution. Keep CWEs distinct: <code>CWE-917</code> is Improper
            Neutralization of Special Elements in an Expression Language Statement;{' '}
            <code>CWE-502</code> is Deserialization of Untrusted Data (not the definition of JNDI
            injection). Follow official Apache advisories for supported patched versions.
          </div>
          <div className="cp-callout-blue">
            <strong>3. WannaCry (May 2017):</strong> Exploited Windows SMBv1 vulnerability{' '}
            <code>CVE-2017-0144</code> (Microsoft bulletin <code>MS17-010</code>) via the{' '}
            <code>EternalBlue</code> exploit for worm-like network propagation without user
            interaction—causing severe Availability and Integrity impacts. Defenses: timely
            patching, SMBv1 deprecation, network segmentation, and offline/immutable backups.
          </div>
        </div>
      </section>

      {/* 6 Python Examples */}
      <section id="python-examples" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Python Standard Library</span>
        <h2 className="cp-h2">Practical Python Examples (Educational Demonstrations)</h2>
        <CodeExample
          title="1_qualitative_risk.py"
          objective="Calculate qualitative risk score (Likelihood × Impact) and map to an illustrative band."
          code={PY_QUAL_RISK}
          expectedOutput={`Inherent (4x4): (16, 'Critical')\nResidual (1x4): (4, 'Low')`}
          lineByLine={['Multiplies likelihood by impact and classifies against illustrative 1–25 thresholds.']}
          explanation="Demonstrates how MFA reduces inherent risk (16 Critical) to residual risk (4 Low)."
        />
        <CodeExample
          title="2_sle_ale_calculator.py"
          objective="Compute Single Loss Expectancy (SLE) and Annualized Loss Expectancy (ALE)."
          code={PY_SLE_ALE}
          expectedOutput={`SLE: $150,000.00\nALE: $300,000.00 per year`}
          lineByLine={['Computes SLE = asset_value * exposure_factor and ALE = sle * aro.']}
          explanation="Quantifies expected annual loss to justify control budgets."
        />
        <CodeExample
          title="3_cvss_epss_prioritization.py"
          objective="Sort sample findings by KEV status, exposure, EPSS probability, and CVSS."
          code={PY_CVSS_EPSS}
          expectedOutput={`#1 CVE-DEMO-2002 | KEV=True | EPSS=0.89 | CVSS=7.8\n#2 CVE-DEMO-1001 | KEV=False | EPSS=0.01 | CVSS=9.4\n#3 CVE-DEMO-3003 | KEV=False | EPSS=0.42 | CVSS=8.1`}
          lineByLine={['Sorts descending by (kev, exposed, epss, cvss) so actively exploited exposed flaws rank #1.']}
          explanation="Output order strictly matches the tuple priority ranking."
        />
        <CodeExample
          title="4_software_inventory_check.py"
          objective="Inspect host dependency inventories for unexpected Log4j components on Python stacks."
          code={PY_INVENTORY}
          expectedOutput={`web-01 (python/django): INVESTIGATE (['log4j-core-2.14.1-sidecar'])\napi-02 (python/fastapi): No Log4j package found`}
          lineByLine={['Scans each host package list regardless of primary application language.']}
          explanation="Prevents false confidence when Java sidecars exist on Python hosts."
        />
        <CodeExample
          title="5_risk_register_eval.py"
          objective="Evaluate and sort a sample risk register by residual risk."
          code={PY_RISK_REGISTER}
          expectedOutput={`R-01 | HR Portal | Inherent=16 -> Residual=4 (Mitigate)\nR-03 | Marketing Blog | Inherent=3 -> Residual=3 (Accept)\nR-02 | Legacy TLS 1.0 Host | Inherent=12 -> Residual=0 (Avoid)`}
          lineByLine={['Sorts risk register entries descending by residual risk score.']}
          explanation="Highlights remaining exposure after Avoid, Mitigate, and Accept decisions."
        />
        <CodeExample
          title="6_remediation_priority.py"
          objective="Compute an illustrative weighted remediation priority score."
          code={PY_REMEDIATION_PRIORITY}
          expectedOutput={`V-2: priority_score=96.8 (CVSS=7.8, EPSS=0.89, KEV=True)\nV-3: priority_score=48.0 (CVSS=8.5, EPSS=0.35, KEV=False)\nV-1: priority_score=38.0 (CVSS=9.4, EPSS=0.01, KEV=False)`}
          lineByLine={['Weights CVSS, EPSS, and KEV status into a sortable priority score (educational demo only).']}
          explanation="V-2 ranks first due to KEV + high EPSS despite lower CVSS than V-1."
        />
      </section>

      {/* Safe Local Lab */}
      <section id="hands-on-lab" className="l2-topic-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: 6 }}>
          <Terminal size={17} color="#22d3ee" />
          <span className="cp-eyebrow">Safe Guided Lab · Local Linux / WSL Only</span>
        </div>
        <h2 className="cp-h2">Simulated Asset Inventory, SLE/ALE &amp; Risk Register Lab</h2>
        <p style={{ marginTop: 8, fontSize: '0.86rem' }}>
          <strong>Prerequisites:</strong> Local Linux VM or WSL with <code>python3</code>. All
          records and values below are illustrative. Never scan external targets.
        </p>
        <CodeExample
          title="m01_l3_local_lab.sh"
          language="bash"
          code={LAB_SCRIPT}
          expectedOutput={`=== Illustrative Risk Register ===\n1. edge-vpn-01 | KEV=True | EPSS=0.89 | SLE=$150,000 | ALE=$300,000 | Immediate compensating controls + patch\n2. internal-wiki | KEV=False | EPSS=0.02 | SLE=$12,000 | ALE=$6,000 | Standard patch cycle`}
          lineByLine={['Creates ~/m01-l3-risk-lab, writes simulated assets.json, computes SLE/ALE and KEV priority, and cleans up ~/m01-l3-risk-lab.']}
          explanation="Produces a prioritized risk register recommending immediate compensating controls for the KEV-listed edge VPN."
        />
      </section>

      {/* CareerPlus Connections */}
      <section id="careerplus-connections" className="l2-topic-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: 6 }}>
          <Briefcase size={17} color="#22d3ee" />
          <span className="cp-eyebrow">CareerPlus Course Connections</span>
        </div>
        <h2 className="cp-h2">Apply Risk &amp; Threat Analysis Across CareerPlus</h2>
        <div className="cp-grid-3" style={{ marginTop: '0.85rem' }}>
          {[
            { name: 'Practice Labs', desc: 'Practice safe local vulnerability triage and configuration hardening.' },
            { name: 'Investigations', desc: 'Correlate alerts, asset inventories, and threat vectors in SOC cases.' },
            { name: 'Security Tools', desc: 'Use inventory, hash, and risk-analysis utilities in daily workflows.' },
            { name: 'CTF Arena', desc: 'Identify misconfigurations, injection flaws, and privilege paths.' },
            { name: 'Projects', desc: 'Build risk registers and remediation plans for realistic architectures.' },
            { name: 'Career Kit', desc: 'Explain CVSS vs EPSS, KEV, and SLE/ALE in technical interviews.' },
          ].map((item) => (
            <div key={item.name} className="cp-subcard" style={{ padding: '0.85rem' }}>
              <div style={{ fontWeight: 700, color: 'var(--text-primary, #f1f5f9)', fontSize: '0.88rem' }}>{item.name}</div>
              <p style={{ marginTop: 4, fontSize: '0.78rem', color: '#94a3b8' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Revision, Exercises, Glossary, References */}
      <section id="revision-support" className="l2-topic-card">
        <h2 className="cp-h2">Summary, Practice Exercises, Glossary &amp; References</h2>
        <div className="cp-callout-emerald" style={{ marginTop: '0.85rem' }}>
          <strong>Quick Revision:</strong>
          <ul style={{ marginTop: 6, paddingLeft: '1.2rem', fontSize: '0.84rem' }}>
            <li>CVE = specific vuln; CWE = weakness class; CPE = product name; KEV = wild exploitation catalog.</li>
            <li>SLE = Asset Value × EF; ALE = SLE × ARO; Inherent Risk = before controls; Residual Risk = after controls.</li>
            <li>CVSS v4.0 Exploitability: AV, AC, AT, PR, UI; Impact: VC/VI/VA + SC/SI/SA (no Scope metric).</li>
          </ul>
        </div>
        <div className="cp-subcard" style={{ marginTop: '0.85rem' }}>
          <strong>5 Practice Exercises:</strong>
          <ol style={{ marginTop: 6, paddingLeft: '1.25rem', fontSize: '0.82rem', color: 'var(--text-secondary, #cbd5e1)' }}>
            <li>Classify an unpatched VPN flaw vs. an automated scanner sweeping for it.</li>
            <li>Compute SLE &amp; ALE for a $250,000 server with EF = 0.40 and ARO = 0.5.</li>
            <li>Rank two CVEs using CVSS, EPSS, KEV, and internet exposure.</li>
            <li>Identify CWE-917 vs. CWE-502 in a Java dependency review.</li>
            <li>Draft compensating controls for a KEV-listed appliance awaiting a 48h patch window.</li>
          </ol>
        </div>
        <div style={{ marginTop: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: 6 }}>
            <BookOpen size={16} color="#22d3ee" />
            <span className="cp-eyebrow">Authoritative References</span>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.8rem' }}>
            {[
              { label: 'FIRST CVSS v4.0 Specification', url: 'https://www.first.org/cvss/v4.0/specification-document' },
              { label: 'FIRST EPSS (Exploit Prediction Scoring System)', url: 'https://www.first.org/epss/' },
              { label: 'CISA Known Exploited Vulnerabilities (KEV) Catalog', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
              { label: 'NIST NVD & CVE.org', url: 'https://nvd.nist.gov/' },
              { label: 'Apache Log4j Security Advisories (CVE-2021-44228)', url: 'https://logging.apache.org/log4j/2.x/security.html' },
              { label: 'Microsoft Security Bulletin MS17-010 (CVE-2017-0144)', url: 'https://learn.microsoft.com/en-us/security-updates/securitybulletins/2017/ms17-010' },
            ].map((ref) => (
              <li key={ref.url}>
                <a href={ref.url} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#67e8f9' }}>
                  <ExternalLink size={13} />
                  <span>{ref.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
