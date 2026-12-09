import React, { useState } from 'react';
import {
  Copy,
  Check,
  Terminal,
  BookOpen,
  ExternalLink,
  Briefcase,
} from 'lucide-react';
import {
  DefenseInDepthDiagram,
  SevenLayersDiagram,
  ZeroTrustNistDiagram,
  ThreeTierSegmentationDiagram,
  ItOtDmzDiagram,
  TelemetryPipelineDiagram,
  NovaTechSequenceDiagram,
} from './M01L5Diagrams.jsx';

export const M01_L5_LEARNING_OBJECTIVES = [
  'Design complementary Defense-in-Depth controls and explain why perimeter-only firewalls leave internal assets exposed.',
  'Apply the seven-layer instructional defense model and NIST SP 800-207 Zero Trust (PE, PA, PEP) terminology accurately.',
  'Evaluate MFA (including FIDO2/passkeys), SSO, RBAC, ABAC, JIT, JEA, and PAM capabilities and limitations.',
  'Architect North-South and East-West segmentation across Web/App/DB tiers, dedicated admin/backup zones, and IT/OT Industrial DMZs.',
  'Classify Preventive, Detective, Deterrent, Corrective, Compensating, and Recovery controls, and analyze NovaTech plus Target, Colonial Pipeline, SolarWinds, and Midnight Blizzard.',
];

const TOC_ITEMS = [
  { id: 't1', label: 'T1. Understanding Defense-in-Depth' },
  { id: 't2', label: 'T2. Seven Layers of Cybersecurity Defense' },
  { id: 't3', label: 'T3. Zero Trust Security Model (NIST SP 800-207)' },
  { id: 't4', label: 'T4. Identity & Access Management (IAM)' },
  { id: 't5', label: 'T5. Network Security, Segmentation & IT/OT' },
  { id: 't6', label: 'T6. Security Control Classification' },
  { id: 't7', label: 'T7. Enterprise Security Technologies' },
  { id: 't8', label: 'T8. NovaTech Architecture & Control Gap Analysis' },
  { id: 't9', label: 'T9. Real-World Case Studies (4 Incidents)' },
  { id: 'code-examples', label: 'Code & Firewall Examples (6 Examples)' },
  { id: 'hands-on-lab', label: 'Guided Local Lab (Linux / WSL)' },
  { id: 'careerplus-connections', label: 'CareerPlus Section Connections' },
  { id: 'revision-support', label: 'Revision, Exercises, Glossary & References' },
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

const PY_VALIDATED_RISK = `# Illustrative risk threshold validation (not a universal standard)
def evaluate_request_risk(ctx: dict) -> str:
    required = {"device_managed", "risk_score"}
    if not isinstance(ctx, dict) or not required.issubset(ctx.keys()):
        raise ValueError("Missing required context fields")
    score = ctx["risk_score"]
    if not isinstance(score, (int, float)) or not (0 <= score <= 100):
        raise ValueError("risk_score must be numeric between 0 and 100")
    if score >= 80:
        return "DENY"
    if score >= 40 or not ctx["device_managed"]:
        return "STEP_UP_MFA"
    return "ALLOW"

print(evaluate_request_risk({"device_managed": True, "risk_score": 15}))
print(evaluate_request_risk({"device_managed": False, "risk_score": 45}))`;

const PY_VERIFIED_CLAIMS = `# Production authorization must use claims from a server-verified token, NOT untrusted client input
def authorize_admin_action(verified_jwt_claims: dict, action: str) -> str:
    role = verified_jwt_claims.get("role")
    acr = verified_jwt_claims.get("acr")  # Authentication Context Class Reference
    if role != "sec_admin":
        return "DENY: insufficient role"
    if action == "rotate_keys" and acr != "phishing_resistant_mfa":
        return "STEP_UP_REQUIRED: FIDO2 re-authentication needed"
    return "ALLOW"

print(authorize_admin_action({"role": "sec_admin", "acr": "password_only"}, "rotate_keys"))
print(authorize_admin_action({"role": "sec_admin", "acr": "phishing_resistant_mfa"}, "rotate_keys"))`;

const BASH_FIREWALL_INSPECT = `# Read-only local firewall inspection commands for different Linux firewall implementations:
# 1. Legacy iptables / iptables-nft view:
sudo iptables -L -n -v

# 2. Modern nftables ruleset view:
sudo nft list ruleset`;

const SEG_BACKUP_RULE = `# Illustrative segmentation policy: isolate backup traffic to a dedicated backup-agent flow
rules = [
    {"src": "web_tier",    "dst": "db_tier",     "port": 5432, "action": "DENY"},
    {"src": "app_tier",    "dst": "db_tier",     "port": 5432, "action": "ALLOW"},
    {"src": "backup_zone", "dst": "db_tier",     "port": 9102, "proto": "backup-agent-tls", "action": "ALLOW"},
    {"src": "db_tier",     "dst": "backup_zone", "port": 22,   "action": "DENY"},
]
for r in rules:
    print(f"{r['src']} -> {r['dst']}:{r['port']} => {r['action']}")`;

const PY_CONTROL_GAP = `gaps = [
    {"gap": "Weak remote authentication (password-only VPN)", "criticality": 5, "likelihood": 5},
    {"gap": "Flat internal network",                            "criticality": 5, "likelihood": 4},
    {"gap": "Missing centralized SIEM/EDR monitoring",        "criticality": 4, "likelihood": 4},
]

for g in sorted(gaps, key=lambda x: x["criticality"] * x["likelihood"], reverse=True):
    score = g["criticality"] * g["likelihood"]
    print(f"Priority Score={score} | {g['gap']}")`;

const PY_ZT_POLICY_ENGINE = `def policy_engine(subject_verified: bool, device_compliant: bool, risk_score: int) -> str:
    if not isinstance(risk_score, int) or not (0 <= risk_score <= 100):
        raise ValueError("Invalid risk_score")
    if not subject_verified or risk_score >= 85:
        return "PE_DECISION: DENY"
    if not device_compliant or risk_score >= 45:
        return "PE_DECISION: STEP_UP_AUTH"
    return "PE_DECISION: PERMIT_VIA_PA_PEP"

print(policy_engine(True, True, 10))
print(policy_engine(True, False, 30))`;

const LAB_SCRIPT = `mkdir -p ~/careerplus_m01_l05_lab && cd ~/careerplus_m01_l05_lab

cat << 'EOF' > assets.json
[
  {"id": "AST-01", "name": "edge-ztna-gw", "zone": "DMZ", "criticality": "High"},
  {"id": "AST-02", "name": "core-db-01",   "zone": "Database-Tier", "criticality": "Critical"},
  {"id": "AST-03", "name": "backup-vault", "zone": "Admin-Backup-Zone", "criticality": "Critical"}
]
EOF

python3 - << 'PYEOF'
import json
with open("assets.json") as f:
    assets = json.load(f)

for a in assets:
    asset_id = a["id"]
    name = a["name"]
    zone = a["zone"]
    criticality = a["criticality"]
    print(
        f"Asset {asset_id}: {name} | "
        f"Zone={zone} | Criticality={criticality}"
    )
PYEOF

# Safety check: verify current directory and exact lab folder before cleanup
pwd
ls -ld ~/careerplus_m01_l05_lab
cd ~ && rm -rf ~/careerplus_m01_l05_lab`;

export default function M01L5Content() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Lesson Overview Card */}
      <section className="cp-card" style={{ borderTop: '3px solid #22d3ee', padding: '1.25rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.75rem' }}>
          <span className="cp-badge cp-badge--blue">Module 01 · Lesson 05 of 05</span>
          <span className="cp-badge">Difficulty: Beginner to Intermediate</span>
          <span className="cp-badge">Estimated Time: 90–120 min</span>
          <span className="cp-badge cp-badge--orange">+150 XP</span>
        </div>

        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #cbd5e1)', marginBottom: '0.85rem' }}>
          <strong style={{ color: 'var(--text-primary, #f1f5f9)' }}>Prerequisites:</strong> M01 L1, M01 L2, M01 L3, and M01 L4.
        </p>

        <div className="cp-subcard" style={{ padding: '0.9rem 1rem', marginBottom: '0.85rem' }}>
          <p className="cp-eyebrow" style={{ marginBottom: '0.45rem' }}>
            Learning Objectives
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: 'var(--text-primary, #e2e8f0)' }}>
            {M01_L5_LEARNING_OBJECTIVES.map((obj) => (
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
        <h2 className="cp-h2">Understanding Defense-in-Depth</h2>
        <p style={{ marginTop: 10 }}>
          Defense-in-Depth places complementary security controls across multiple boundaries so that
          when one safeguard fails, others detect, slow down, or block the adversary. Layered
          controls should be complementary, though they do not have to be completely independent. A
          firewall-only perimeter exposes internal resources to greater risk when internal access
          controls and segmentation are absent or inadequate. While Defense-in-Depth reduces risk,
          it does not guarantee a smaller blast radius in every situation.
        </p>
        <DefenseInDepthDiagram />
      </section>

      {/* Topic 2 */}
      <section id="t2" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Topic 2</span>
        <h2 className="cp-h2">Seven Layers of Cybersecurity Defense</h2>
        <p style={{ marginTop: 10 }}>
          The seven-layer sequence below is an <strong>instructional model</strong> (not a
          universally mandated cybersecurity taxonomy): (1) <strong>Physical Security</strong>{' '}
          (anomalies may be handled by physical security teams or integrated monitoring, not
          necessarily a cyber SOC), (2) <strong>Network Security</strong> (IDS detects; inline,
          configured IPS can block), (3) <strong>Endpoint Security</strong> (EDR does not
          automatically prevent persistence; effectiveness depends on visibility, rules, config,
          and response policies), (4) <strong>Application Security</strong> (WAF does not replace
          secure coding, authorization checks, or patching), (5) <strong>IAM</strong>{' '}
          (impossible-travel alerts are suspicious indicators, not proof of compromise), (6){' '}
          <strong>Data Security</strong> (encryption at rest and in transit does not automatically
          protect data during processing), and (7) <strong>Monitoring, Detection &amp; Response</strong>{' '}
          (SIEM correlates and SOAR orchestrates, neither guarantees detection or containment).
        </p>
        <SevenLayersDiagram />
      </section>

      {/* Topic 3 */}
      <section id="t3" className="l2-topic-card">
        <span className="cp-badge cp-badge--emerald" style={{ marginBottom: 8 }}>Topic 3</span>
        <h2 className="cp-h2">Zero Trust Security Model (NIST SP 800-207)</h2>
        <p style={{ marginTop: 10 }}>
          Zero Trust is an architectural approach—not a single product. While &ldquo;never trust,
          always verify&rdquo; is a common guiding phrase (not an exact formal NIST quotation),{' '}
          <strong>NIST SP 800-207</strong> defines a precise logical pipeline:{' '}
          <strong>Subject/Device → Policy Engine (PE) → Policy Administrator (PA) → Policy
          Enforcement Point (PEP) → Protected Resource</strong>. The PE evaluates the access request;
          the PA follows the PE decision (never making independent access decisions) and configures
          the PEP; the PEP enables, monitors, and terminates connections. Note that an IP change
          alone does not prove compromise, short-lived tokens/binding/revocation are
          implementation-dependent, the Trust Algorithm has no single universal numerical formula,
          and micro-segmentation is an implementation technique—not a synonym for Zero Trust.
        </p>
        <ZeroTrustNistDiagram />
      </section>

      {/* Topic 4 */}
      <section id="t4" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Topic 4</span>
        <h2 className="cp-h2">Identity &amp; Access Management (IAM)</h2>
        <p style={{ marginTop: 10 }}>
          Strong IAM combines MFA factor categories (knowledge, possession, inherence) with
          phishing-resistant <strong>FIDO2/passkeys</strong>—while recognizing remaining account
          recovery, device, and session-token theft risks. <strong>SSO</strong> centralizes
          authentication, not application authorization. <strong>RBAC</strong> (which can include
          constraints) and <strong>ABAC</strong> (evaluating subject, resource, action, and
          environmental attributes) are distinct authorization models; neither is universally
          superior. <strong>JEA</strong> limits permitted administrative operations,{' '}
          <strong>JIT</strong> limits when elevated privileges are active, and{' '}
          <strong>PAM</strong> capabilities vary by product.
        </p>
      </section>

      {/* Topic 5 */}
      <section id="t5" className="l2-topic-card">
        <span className="cp-badge cp-badge--orange" style={{ marginBottom: 8 }}>Topic 5</span>
        <h2 className="cp-h2">Network Security, Segmentation &amp; IT/OT Architecture</h2>
        <p style={{ marginTop: 10 }}>
          Defenders control both <strong>North-South</strong> (perimeter) and{' '}
          <strong>East-West</strong> (internal) traffic, remembering that lateral movement also
          occurs via compromised identities and cloud control planes. VLAN/subnet separation alone
          is not a strong boundary—enforce inter-segment policies via firewalls, ACLs, or security
          groups across separate <strong>Web</strong>, <strong>Application</strong>, and{' '}
          <strong>Database</strong> tiers. Microsegmentation implementations vary and are not
          always identity-aware; ZTNA provides app-specific access without universally replacing
          every VPN; secure DNS and egress filtering reduce risk without guaranteeing prevention of
          all C2 or exfiltration. IT/OT boundaries require an <strong>Industrial DMZ</strong> and
          controlled conduits accounting for physical safety and uptime.
        </p>
        <ThreeTierSegmentationDiagram />
        <ItOtDmzDiagram />
      </section>

      {/* Topic 6 */}
      <section id="t6" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Topic 6</span>
        <h2 className="cp-h2">Security Control Classification</h2>
        <div className="cp-table-wrap" style={{ marginTop: '0.85rem' }}>
          <table className="cp-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Purpose &amp; Context Nuances</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Preventive</strong></td><td>Stops/reduces initial occurrence (firewalls are primarily preventive; patching can be preventive or corrective depending on timing/context).</td></tr>
              <tr><td><strong>Detective</strong></td><td>Identifies/alerts on activity (SIEM/EDR telemetry &amp; firewall logs support detection; telemetry does not directly protect every CIA pillar).</td></tr>
              <tr><td><strong>Deterrent</strong></td><td>Discourages unauthorized attempts (warning banners, visible cameras).</td></tr>
              <tr><td><strong>Corrective</strong></td><td>Fixes weaknesses or removes threats (remediation patching, malware eradication).</td></tr>
              <tr><td><strong>Compensating</strong></td><td>Offsets an unpatched or constrained control (e.g., temporary strict firewall rule).</td></tr>
              <tr><td><strong>Recovery</strong></td><td>Restores systems, data, or operations (immutable and offline are separate backup properties).</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Topic 7 */}
      <section id="t7" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Topic 7</span>
        <h2 className="cp-h2">Enterprise Security Technologies</h2>
        <p style={{ marginTop: 10 }}>
          Enterprise stacks integrate <strong>NGFW</strong>, <strong>IDS/IPS</strong>,{' '}
          <strong>WAF</strong> (overlapping in places, not interchangeable), <strong>EDR</strong>,{' '}
          <strong>XDR</strong> (vendor-dependent), <strong>SIEM</strong>, <strong>SOAR</strong>{' '}
          (poorly configured playbooks can disrupt operations), <strong>DLP</strong>,{' '}
          <strong>IAM/PAM</strong>, <strong>CSPM</strong>, <strong>Email Security</strong>, and{' '}
          <strong>Backup &amp; Recovery</strong>.
        </p>
        <TelemetryPipelineDiagram />
      </section>

      {/* Topic 8 */}
      <section id="t8" className="l2-topic-card">
        <span className="cp-badge cp-badge--emerald" style={{ marginBottom: 8 }}>Topic 8</span>
        <h2 className="cp-h2">NovaTech Architecture Design &amp; Control Gap Analysis</h2>
        <p style={{ marginTop: 10 }}>
          In the fictional <strong>NovaTech</strong> environment (weak password-only remote VPN,
          flat network, missing centralized monitoring), remediation requires a dedicated
          administrative zone, restricted backup access with dedicated backup credentials, asset
          inventory &amp; vulnerability management, application authorization controls, database
          access restrictions, and verification of control effectiveness. Note that{' '}
          <code>Asset → Threat → Vulnerability → Risk → Control → Residual Risk</code> is an
          illustrative teaching sequence, and risk assessment must weigh likelihood, impact,
          existing safeguards, and uncertainty.
        </p>
        <NovaTechSequenceDiagram />
      </section>

      {/* Topic 9 */}
      <section id="t9" className="l2-topic-card">
        <span className="cp-badge cp-badge--rose" style={{ marginBottom: 8 }}>Topic 9</span>
        <h2 className="cp-h2">Real-World Security Incident Case Studies</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.85rem' }}>
          <div className="cp-callout-rose">
            <strong>1. Target (2013):</strong> Compromised third-party vendor credentials and
            inadequate isolation between vendor access and POS systems led to payment-card
            exposure. No single control guarantees prevention; layered segmentation and vendor IAM
            controls reduce risk.
          </div>
          <div className="cp-callout-blue">
            <strong>2. Colonial Pipeline (2021):</strong> Compromised legacy VPN account lacking MFA
            enabled IT ransomware, prompting a precautionary operational shutdown of pipeline
            operations (do not claim OT systems were directly compromised without evidence).
          </div>
          <div className="cp-callout-orange">
            <strong>3. SolarWinds SUNBURST (2020):</strong> Compromised software build process
            produced trojanized, validly signed Orion updates—proving a digital signature does not
            guarantee supply-chain integrity. Requires post-update behavioral monitoring, DNS/HTTP
            egress visibility, and identity monitoring.
          </div>
          <div className="cp-callout-rose">
            <strong>4. Microsoft Midnight Blizzard (January 2024):</strong> Password spraying
            against a legacy non-production test-tenant account without MFA led to abuse of OAuth
            applications with elevated permissions to access corporate email.
          </div>
        </div>
      </section>

      {/* 6 Code Examples */}
      <section id="code-examples" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Code &amp; Firewall Examples</span>
        <h2 className="cp-h2">Verified Python &amp; Linux Firewall Examples (6 Examples)</h2>
        <CodeExample
          title="1_validated_risk_eval.py"
          objective="Validate input types, required keys, and risk score ranges (illustrative thresholds)."
          code={PY_VALIDATED_RISK}
          expectedOutput={`ALLOW\nSTEP_UP_MFA`}
          lineByLine={['Validates dict keys and numeric 0–100 bounds, returning STEP_UP_MFA rather than outright denial when appropriate.']}
        />
        <CodeExample
          title="2_verified_token_authz.py"
          objective="Enforce authorization using verified token claims and step-up MFA."
          code={PY_VERIFIED_CLAIMS}
          expectedOutput={`STEP_UP_REQUIRED: FIDO2 re-authentication needed\nALLOW`}
          lineByLine={['Uses verified JWT claims rather than untrusted client dictionaries and distinguishes step-up authentication from denial.']}
        />
        <CodeExample
          title="3_firewall_readonly_inspect.sh"
          language="bash"
          objective="Inspect active firewall rules read-only across iptables and nftables implementations."
          code={BASH_FIREWALL_INSPECT}
          expectedOutput="Prints active chains/tables and packet/byte counters without modifying rules."
          lineByLine={['iptables -L -n -v and nft list ruleset are read-only inspection commands for different Linux firewall backends.']}
        />
        <CodeExample
          title="4_backup_segmentation_policy.py"
          objective="Define explicit three-tier and dedicated backup-agent segmentation flows."
          code={SEG_BACKUP_RULE}
          expectedOutput={`web_tier -> db_tier:5432 => DENY\napp_tier -> db_tier:5432 => ALLOW\nbackup_zone -> db_tier:9102 => ALLOW\ndb_tier -> backup_zone:22 => DENY`}
          lineByLine={['Permits only the dedicated backup-agent-tls flow from backup_zone to db_tier while denying reverse SSH.']}
        />
        <CodeExample
          title="5_control_gap_priority.py"
          objective="Prioritize NovaTech control gaps by criticality × likelihood."
          code={PY_CONTROL_GAP}
          expectedOutput={`Priority Score=25 | Weak remote authentication (password-only VPN)\nPriority Score=20 | Flat internal network\nPriority Score=16 | Missing centralized SIEM/EDR monitoring`}
          lineByLine={['Sorts findings descending by criticality × likelihood.']}
        />
        <CodeExample
          title="6_zero_trust_policy_engine.py"
          objective="Simulate NIST SP 800-207 Policy Engine evaluation."
          code={PY_ZT_POLICY_ENGINE}
          expectedOutput={`PE_DECISION: PERMIT_VIA_PA_PEP\nPE_DECISION: STEP_UP_AUTH`}
          lineByLine={['Validates risk_score and outputs PE decision for PA/PEP enforcement.']}
        />
      </section>

      {/* Guided Local Lab */}
      <section id="hands-on-lab" className="l2-topic-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: 6 }}>
          <Terminal size={17} color="#22d3ee" />
          <span className="cp-eyebrow">Guided Local Lab · Linux / WSL Only</span>
        </div>
        <h2 className="cp-h2">Local Asset Zone &amp; Control-Mapping Lab</h2>
        <CodeExample
          title="m01_l5_local_lab.sh"
          language="bash"
          code={LAB_SCRIPT}
          expectedOutput={`Asset AST-01: edge-ztna-gw | Zone=DMZ | Criticality=High\nAsset AST-02: core-db-01 | Zone=Database-Tier | Criticality=Critical\nAsset AST-03: backup-vault | Zone=Admin-Backup-Zone | Criticality=Critical`}
          lineByLine={['Extracts dictionary fields into local variables before f-string formatting and verifies pwd / exact folder before cleanup.']}
        />
      </section>

      {/* CareerPlus Connections */}
      <section id="careerplus-connections" className="l2-topic-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: 6 }}>
          <Briefcase size={17} color="#22d3ee" />
          <span className="cp-eyebrow">CareerPlus Section Connections</span>
        </div>
        <div className="cp-grid-3" style={{ marginTop: '0.5rem' }}>
          {[
            { name: 'Practice Labs', desc: 'Practice Linux firewall inspection and least-privilege IAM policies.' },
            { name: 'Investigations', desc: 'Correlate SIEM, identity, and network telemetry in SOC cases.' },
            { name: 'Security Tools', desc: 'Inspect logs, rulesets, and access posture utilities.' },
            { name: 'CTF Arena', desc: 'Test segmentation, privilege escalation, and token-security challenges.' },
            { name: 'Projects', desc: 'Architect Zero Trust & 3-tier segmented networks for NovaTech-style apps.' },
            { name: 'Career Kit', desc: 'Discuss NIST SP 800-207, Defense-in-Depth, and Midnight Blizzard in interviews.' },
          ].map((item) => (
            <div key={item.name} className="cp-subcard" style={{ padding: '0.85rem' }}>
              <div style={{ fontWeight: 700, color: 'var(--text-primary, #f1f5f9)', fontSize: '0.88rem' }}>{item.name}</div>
              <p style={{ marginTop: 4, fontSize: '0.78rem', color: '#94a3b8' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Revision, Glossary & References */}
      <section id="revision-support" className="l2-topic-card">
        <h2 className="cp-h2">Revision, Exercises, Glossary &amp; Authoritative References</h2>
        <div className="cp-subcard" style={{ marginTop: '0.85rem' }}>
          <strong>Key Revision &amp; Concept Map:</strong>
          <ul style={{ marginTop: 6, paddingLeft: '1.25rem', fontSize: '0.82rem', color: 'var(--text-secondary, #cbd5e1)' }}>
            <li>Zero Trust Flow: Subject/Device → Policy Engine (PE) → Policy Administrator (PA) → Policy Enforcement Point (PEP) → Protected Resource.</li>
            <li>Control Types: Preventive, Detective, Deterrent, Corrective, Compensating, Recovery.</li>
            <li>NovaTech 3 Gaps: Weak remote authentication, flat network, missing centralized monitoring.</li>
          </ul>
        </div>
        <div style={{ marginTop: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: 6 }}>
            <BookOpen size={16} color="#22d3ee" />
            <span className="cp-eyebrow">Authoritative References</span>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.8rem' }}>
            {[
              { label: 'NIST SP 800-207: Zero Trust Architecture', url: 'https://csrc.nist.gov/publications/detail/sp/800-207/final' },
              { label: 'NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations', url: 'https://csrc.nist.gov/publications/detail/sp/800-61/rev-3/final' },
              { label: 'NIST SP 800-63-4: Digital Identity Guidelines', url: 'https://csrc.nist.gov/publications/detail/sp/800-63/4/final' },
              { label: 'CISA Network Segmentation & Zero Trust Guidance', url: 'https://www.cisa.gov/resources-tools/resources/layered-services-architecture-and-network-segmentation' },
              { label: 'U.S. Senate Commerce Committee Report: Target 2013 Data Breach', url: 'https://www.commerce.senate.gov/services/files/24d3c229-4f2f-405d-b8db-a3a67f183883' },
              { label: 'Microsoft Threat Intelligence (Jan 2024): Midnight Blizzard Disclosure', url: 'https://msrc.microsoft.com/blog/2024/01/microsoft-actions-following-attack-by-nation-state-actor-midnight-blizzard/' },
              { label: 'CISA Advisory AA20-352A (SolarWinds) & Colonial Pipeline Resilience Guidance', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-352a' },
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
