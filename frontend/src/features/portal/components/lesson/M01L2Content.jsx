import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  Terminal,
  AlertTriangle,
  BookOpen,
  ExternalLink,
  Briefcase,
  Shield,
} from 'lucide-react';
import {
  CiaTriadDiagram,
  Fips199Diagram,
  ConfidentialityArchDiagram,
  SymVsAsymDiagram,
  HashHmacSigDiagram,
  SigVerifyDiagram,
  AvailabilityRedundancyDiagram,
  RtoRpoTimelineDiagram,
  CiaTradeoffsDiagram,
  AaaWorkflowDiagram,
  ParkerianHexadDiagram,
  StrideDiagram,
  DesignPrinciplesDiagram,
} from './M01L2Diagrams.jsx';

export const M01_L2_LEARNING_OBJECTIVES = [
  'Categorize information systems using NIST FIPS 199 impact levels (Low, Moderate, High) across Confidentiality, Integrity, and Availability.',
  'Differentiate technical controls protecting data at rest, in transit, and in use, including encryption, tokenization, and access-control models (DAC, MAC, RBAC, ABAC).',
  'Verify data integrity and authenticity using SHA-256 cryptographic hashes, HMACs, and digital signatures.',
  'Calculate availability percentages, downtime budgets, Recovery Time Objectives (RTO), and Recovery Point Objectives (RPO).',
  'Evaluate architectural trade-offs and apply AAA, the Parkerian Hexad, STRIDE, and Saltzer & Schroeder’s eight design principles in security operations.',
];

const TOC_ITEMS = [
  { id: 't1', label: 'T1. Why Security Models Exist & FIPS 199' },
  { id: 't2', label: 'T2. Confidentiality & Data Protection' },
  { id: 't3', label: 'T3. Integrity, Hashing, HMAC & Signatures' },
  { id: 't4', label: 'T4. Availability, Uptime Math, RTO & RPO' },
  { id: 't5', label: 'T5. Trade-offs & Prioritizing the Triad' },
  { id: 't6', label: 'T6. Beyond the Triad: AAA, Hexad & STRIDE' },
  { id: 't7', label: 'T7. Core Security Design Principles' },
  { id: 't8', label: 'T8. Applying the Triad in Security Operations' },
  { id: 't9', label: 'T9. Real-World Case Studies' },
  { id: 'hands-on-lab', label: 'Guided Hands-On Lab (Linux / WSL)' },
  { id: 'careerplus-connections', label: 'CareerPlus Practical Connections' },
  { id: 'key-takeaways', label: 'Key Takeaways, Mistakes & Quick Revision' },
  { id: 'glossary', label: 'Technical Glossary' },
  { id: 'references', label: 'Authoritative References' },
];

function CodeExample({ title, language = 'python', code, lineByLine, expectedOutput }) {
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
    <div style={{ margin: '1.25rem 0' }}>
      <div className="l2-code-wrap" style={{ margin: 0 }}>
        <div className="l2-code-header">
          <span>
            {language} · {title}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.25rem 0.6rem',
              borderRadius: 6,
              border: '1px solid #475569',
              background: '#0F172A',
              color: '#F8FAFC',
              fontSize: '0.72rem',
              fontWeight: 600,
            }}
          >
            {copied ? <Check size={13} color="#34D399" /> : <Copy size={13} />}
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
            marginTop: '0.5rem',
            padding: '0.75rem 0.9rem',
            borderRadius: 8,
            border: '1px solid rgba(56, 189, 248, 0.16)',
            background: '#0d1322',
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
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

      {lineByLine && (
        <div
          style={{
            marginTop: '0.5rem',
            padding: '0.75rem 0.95rem',
            borderRadius: 8,
            border: '1px solid rgba(56, 189, 248, 0.14)',
            background: '#11192c',
            fontSize: '0.82rem',
            color: 'var(--text-secondary, #cbd5e1)',
          }}
        >
          <strong style={{ color: 'var(--text-primary, #f1f5f9)' }}>How it works:</strong>
          <ul style={{ marginTop: 6, paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {lineByLine.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const CODE_SHA256 = `import hashlib

payload = b"transfer:account=1042:amount=500.00"
digest = hashlib.sha256(payload).hexdigest()
tampered = hashlib.sha256(b"transfer:account=1042:amount=5000.00").hexdigest()

print("Original SHA-256:", digest)
print("Tampered SHA-256:", tampered)`;

const CODE_VERIFY_FILE = `import hashlib
from pathlib import Path

def sha256_file(path: str) -> str:
    h = hashlib.sha256()
    with Path(path).open("rb") as f:
        for chunk in iter(lambda: f.read(8192), b""):
            h.update(chunk)
    return h.hexdigest()

expected = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
actual = sha256_file("empty_release.bin")
print("Integrity Match:", actual == expected)`;

const CODE_HMAC = `import hmac
import hashlib

shared_secret = b"careerplus-webhook-secret-key"
message = b'{"event":"lesson_passed","student":"st-101"}'

mac = hmac.new(shared_secret, message, hashlib.sha256).hexdigest()
# Constant-time comparison prevents timing side-channel leaks
is_valid = hmac.compare_digest(
    mac,
    hmac.new(shared_secret, message, hashlib.sha256).hexdigest(),
)
print("HMAC-SHA256:", mac)
print("Authentic & Untampered:", is_valid)`;

const CODE_SIG_CONCEPT = `# Conceptual digital signature verification flow (Ed25519 / RSA pattern)
import hashlib

def verify_release_package(package_bytes: bytes, signature_valid_fn, expected_hash: str) -> bool:
    computed_digest = hashlib.sha256(package_bytes).hexdigest()
    # 1. Verify asymmetric signature against trusted publisher public key
    if not signature_valid_fn(computed_digest):
        return False
    # 2. Confirm computed digest matches expected manifest
    return computed_digest == expected_hash

sample = b"careerplus-agent-v2.1.tar.gz"
digest = hashlib.sha256(sample).hexdigest()
print("Verified:", verify_release_package(sample, lambda d: d == digest, digest))`;

const CODE_AVAILABILITY = `MINUTES_PER_YEAR = 365 * 24 * 60  # 525,600 minutes

for label, sla in [("Three Nines", 0.999), ("Four Nines", 0.9999), ("Five Nines", 0.99999)]:
    downtime_mins = MINUTES_PER_YEAR * (1 - sla)
    print(f"{label} ({sla*100:.3f}%): max {downtime_mins:.2f} minutes downtime/year")`;

const CODE_ACCESS_CONTROL = `ROLE_PERMISSIONS = {
    "soc_analyst": {"alerts:read", "logs:read", "tickets:triage"},
    "admin": {"alerts:read", "logs:read", "tickets:triage", "iam:write"},
}

def authorize(user_role: str, action: str, mfa_verified: bool) -> bool:
    # Fail-Safe Default: deny unless explicitly permitted
    if not mfa_verified:
        return False
    allowed_actions = ROLE_PERMISSIONS.get(user_role, set())
    return action in allowed_actions

print("Analyst read logs (MFA=True):", authorize("soc_analyst", "logs:read", True))
print("Analyst write IAM (MFA=True):", authorize("soc_analyst", "iam:write", True))
print("Admin write IAM (MFA=False):", authorize("admin", "iam:write", False))`;

export default function M01L2Content() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Lesson Overview Card (Metadata, Objectives & Subtopic Jump Links) */}
      <section className="cp-card" style={{ borderTop: '3px solid #22d3ee', padding: '1.25rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.75rem' }}>
          <span className="cp-badge cp-badge--blue">Module 01 · Lesson 02 of 05</span>
          <span className="cp-badge">Difficulty: Beginner</span>
          <span className="cp-badge">Estimated Time: 30 min</span>
          <span className="cp-badge cp-badge--orange">+175 XP</span>
        </div>

        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #cbd5e1)', marginBottom: '0.85rem' }}>
          <strong style={{ color: 'var(--text-primary, #f1f5f9)' }}>Prerequisite:</strong> M01 L1 – What is Cybersecurity? Scope, Domains &amp; Threat
          Landscape (assets, threats, vulnerabilities, risk).
        </p>

        <div className="cp-subcard" style={{ padding: '0.9rem 1rem', marginBottom: '0.85rem' }}>
          <p className="cp-eyebrow" style={{ marginBottom: '0.45rem' }}>
            Learning Objectives
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: 'var(--text-primary, #e2e8f0)' }}>
            {M01_L2_LEARNING_OBJECTIVES.map((obj) => (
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

      {/* Single-Column Detailed Content (matching M01 L1) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', minWidth: 0 }}>
          {/* T1 */}
          <section id="t1" className="l2-topic-card">
            <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>T1 · Foundations</span>
            <h2 className="cp-h2">Why Security Models Exist &amp; NIST FIPS 199</h2>
            <p style={{ marginTop: 10 }}>
              Without a formal security model, organizations buy point tools reactively without
              knowing what they are protecting or how much protection is sufficient. In{' '}
              <strong>M01 L1</strong>, we defined assets, threats, vulnerabilities, and risk.{' '}
              <strong>NIST FIPS 199</strong> (<em>Standards for Security Categorization of Federal Information and Information Systems</em>)
              bridges risk to engineering by defining three security objectives—<strong>Confidentiality</strong>,{' '}
              <strong>Integrity</strong>, and <strong>Availability</strong>—and three potential impact
              levels: <strong>Low</strong>, <strong>Moderate</strong>, and <strong>High</strong>.
            </p>

            <CiaTriadDiagram />

            <div className="cp-table-wrap" style={{ marginTop: '1rem' }}>
              <table className="cp-table">
                <thead>
                  <tr>
                    <th>FIPS 199 Impact Level</th>
                    <th>Potential Impact Definition</th>
                    <th>Example System</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Low</strong></td>
                    <td>Limited adverse effect on operations, assets, or individuals.</td>
                    <td>Public marketing blog or static documentation portal.</td>
                  </tr>
                  <tr>
                    <td><strong>Moderate</strong></td>
                    <td>Serious adverse effect (significant financial loss or operational degradation).</td>
                    <td>Internal HR portal, e-commerce storefront, university LMS.</td>
                  </tr>
                  <tr>
                    <td><strong>High</strong></td>
                    <td>Severe or catastrophic adverse effect (loss of life, major infrastructure failure).</td>
                    <td>Hospital ICU monitoring, core banking ledger, air-traffic control.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <Fips199Diagram />

            <div className="cp-callout-blue" style={{ marginTop: '1rem' }}>
              <strong>Worked Example — High-Water Mark Rule:</strong> If a clinical telehealth API
              stores patient records (Confidentiality = <strong>High</strong>), prescription orders
              (Integrity = <strong>High</strong>), and appointment scheduling (Availability ={' '}
              <strong>Moderate</strong>), FIPS 199 assigns the system an overall category of{' '}
              <strong>High</strong> (<code>MAX(High, High, Moderate)</code>), selecting the{' '}
              <strong>NIST SP 800-53 High Baseline</strong> controls.
            </div>

            <div className="cp-callout-rose" style={{ marginTop: '1rem' }}>
              <strong>Common Mistake:</strong> Averaging FIPS 199 scores (e.g., calling High + High
              + Low &ldquo;Moderate&rdquo;). FIPS 199 strictly uses the maximum (High-Water Mark)
              so critical confidentiality or integrity needs are never diluted.
            </div>
          </section>

          {/* T2 */}
          <section id="t2" className="l2-topic-card">
            <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>T2 · Pillar 1</span>
            <h2 className="cp-h2">Confidentiality &amp; Data Protection</h2>
            <p style={{ marginTop: 10 }}>
              As defined in 44 U.S.C., Sec. 3542, <strong>Confidentiality</strong> preserves
              authorized restrictions on information access and disclosure, including means for
              protecting personal privacy and proprietary information. Effective confidentiality
              requires protecting data across all three lifecycle states: <strong>At Rest</strong>,{' '}
              <strong>In Transit</strong>, and <strong>In Use</strong>.
            </p>

            <ConfidentialityArchDiagram />
            <SymVsAsymDiagram />

            <h3 className="cp-h3" style={{ marginTop: '1.25rem' }}>
              Access-Control Models Compared
            </h3>
            <div className="cp-table-wrap" style={{ marginTop: '0.65rem' }}>
              <table className="cp-table">
                <thead>
                  <tr>
                    <th>Model</th>
                    <th>Decision Basis</th>
                    <th>Typical Use Case</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>DAC</strong> (Discretionary)</td>
                    <td>Resource owner sets permissions (e.g., Linux <code>chmod</code>).</td>
                    <td>Personal workstations and team file shares.</td>
                  </tr>
                  <tr>
                    <td><strong>MAC</strong> (Mandatory)</td>
                    <td>Central security labels/clearances (cannot be overridden by users).</td>
                    <td>Classified government networks, SELinux / AppArmor confinement.</td>
                  </tr>
                  <tr>
                    <td><strong>RBAC</strong> (Role-Based)</td>
                    <td>Permissions bound to organizational roles (e.g., <code>soc_analyst</code>).</td>
                    <td>Enterprise SaaS, Kubernetes, corporate IAM.</td>
                  </tr>
                  <tr>
                    <td><strong>ABAC</strong> (Attribute-Based)</td>
                    <td>Dynamic policies evaluating user, resource, device, and time/location.</td>
                    <td>Zero Trust cloud APIs (e.g., AWS IAM conditions, MFA + managed device).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <CodeExample
              title="access_control_decision.py"
              code={CODE_ACCESS_CONTROL}
              expectedOutput={`Analyst read logs (MFA=True): True\nAnalyst write IAM (MFA=True): False\nAdmin write IAM (MFA=False): False`}
              lineByLine={[
                'Defines an explicit role-to-permission mapping (RBAC).',
                'Enforces an ABAC/Zero Trust condition requiring mfa_verified == True before any access.',
                'Applies Fail-Safe Defaults: any unmapped role or missing permission evaluates to False.',
              ]}
            />
          </section>

          {/* T3 */}
          <section id="t3" className="l2-topic-card">
            <span className="cp-badge cp-badge--emerald" style={{ marginBottom: 8 }}>T3 · Pillar 2</span>
            <h2 className="cp-h2">Integrity, Hashing, HMAC &amp; Digital Signatures</h2>
            <p style={{ marginTop: 10 }}>
              <strong>Integrity</strong> guards against improper information modification or
              destruction and includes ensuring information <strong>non-repudiation</strong> and{' '}
              <strong>authenticity</strong>. Defenders must distinguish three related but distinct
              cryptographic primitives:
            </p>
            <ul style={{ marginTop: 8, paddingLeft: '1.35rem' }}>
              <li>
                <strong>Cryptographic Hash (NIST FIPS 180-4, SHA-256):</strong> Deterministic,
                one-way 256-bit digest. Because of the avalanche effect, flipping 1 bit changes ~50%
                of output bits. However, anyone can recompute a plain hash.
              </li>
              <li>
                <strong>HMAC (NIST FIPS 198-1, RFC 2104):</strong> Keyed-Hash Message Authentication
                Code combines a hash with a shared secret key to prove both{' '}
                <em>integrity</em> and <em>shared-secret authenticity</em>.
              </li>
              <li>
                <strong>Digital Signature (RSA / ECDSA / Ed25519):</strong> Sender signs the
                message hash with a private key; anyone verifies with the sender&rsquo;s public
                key—delivering integrity, authenticity, and <em>non-repudiation</em>.
              </li>
            </ul>

            <HashHmacSigDiagram />
            <SigVerifyDiagram />

            <CodeExample
              title="sha256_avalanche.py"
              code={CODE_SHA256}
              expectedOutput={`Original SHA-256: <64-hex digest>\nTampered SHA-256: <completely different 64-hex digest>`}
              lineByLine={[
                'Computes SHA-256 over a byte string representing a bank transfer.',
                'Changes a single character (500.00 → 5000.00), producing an unrelated digest.',
              ]}
            />

            <CodeExample
              title="verify_file_integrity.py"
              code={CODE_VERIFY_FILE}
              expectedOutput="Integrity Match: True"
              lineByLine={[
                'Streams the file in 8 KB chunks so large ISO/installer images do not exhaust RAM.',
                'Compares the computed SHA-256 digest against the vendor-published checksum.',
              ]}
            />

            <CodeExample
              title="hmac_webhook_auth.py"
              code={CODE_HMAC}
              expectedOutput={`HMAC-SHA256: <64-hex MAC>\nAuthentic & Untampered: True`}
              lineByLine={[
                'Generates an HMAC-SHA256 tag using a shared webhook secret.',
                'Uses hmac.compare_digest() to prevent timing side-channel attacks.',
              ]}
            />

            <CodeExample
              title="digital_signature_verify.py"
              code={CODE_SIG_CONCEPT}
              expectedOutput="Verified: True"
              lineByLine={[
                'Hashes the received release package independently on the client.',
                'Verifies the asymmetric signature against the publisher’s trusted public key and confirms digest equality.',
              ]}
            />
          </section>

          {/* T4 */}
          <section id="t4" className="l2-topic-card">
            <span className="cp-badge cp-badge--orange" style={{ marginBottom: 8 }}>T4 · Pillar 3</span>
            <h2 className="cp-h2">Availability, Uptime Math, RTO &amp; RPO</h2>
            <p style={{ marginTop: 10 }}>
              <strong>Availability</strong> ensures timely and reliable access to and use of
              information. Engineering teams quantify availability using &ldquo;nines&rdquo; of
              annual uptime (based on a 365-day year = <strong>525,600 minutes</strong>) and plan
              disaster recovery per <strong>NIST SP 800-34</strong> using <strong>RPO</strong> and{' '}
              <strong>RTO</strong>.
            </p>

            <div className="cp-table-wrap" style={{ marginTop: '0.85rem' }}>
              <table className="cp-table">
                <thead>
                  <tr>
                    <th>Availability SLA</th>
                    <th>Downtime / Year</th>
                    <th>Downtime / Month (30d)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>99.9%</strong> (Three Nines)</td>
                    <td>8.76 hours (525.60 min)</td>
                    <td>43.20 minutes</td>
                  </tr>
                  <tr>
                    <td><strong>99.99%</strong> (Four Nines)</td>
                    <td>52.56 minutes</td>
                    <td>4.32 minutes</td>
                  </tr>
                  <tr>
                    <td><strong>99.999%</strong> (Five Nines)</td>
                    <td>5.26 minutes</td>
                    <td>25.92 seconds</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <CodeExample
              title="availability_budget.py"
              code={CODE_AVAILABILITY}
              expectedOutput={`Three Nines (99.900%): max 525.60 minutes downtime/year\nFour Nines (99.990%): max 52.56 minutes downtime/year\nFive Nines (99.999%): max 5.26 minutes downtime/year`}
              lineByLine={[
                'Multiplies 525,600 minutes/year by (1 - SLA) to compute the exact annual error/downtime budget.',
              ]}
            />

            <AvailabilityRedundancyDiagram />
            <RtoRpoTimelineDiagram />
          </section>

          {/* T5 */}
          <section id="t5" className="l2-topic-card">
            <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>T5 · Trade-offs</span>
            <h2 className="cp-h2">Trade-offs &amp; Prioritizing the Triad</h2>
            <p style={{ marginTop: 10 }}>
              Every security control introduces friction, latency, or operational cost. Architects
              must balance Confidentiality, Integrity, and Availability according to mission risk:
            </p>
            <CiaTradeoffsDiagram />
            <div className="cp-callout-orange" style={{ marginTop: '0.75rem' }}>
              <strong>Break-Glass Pattern:</strong> In emergency healthcare, locking doctors out of
              allergy records due to a strict timeout risks patient life. A well-engineered system
              combines fast proximity-badge authentication with an audited{' '}
              <strong>break-glass</strong> override that triggers real-time SOC review.
            </div>
          </section>

          {/* T6 */}
          <section id="t6" className="l2-topic-card">
            <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>T6 · Extended Models</span>
            <h2 className="cp-h2">Beyond the Triad: AAA, Parkerian Hexad &amp; STRIDE</h2>
            <p style={{ marginTop: 10 }}>
              While the CIA Triad defines <em>what</em> we protect, practitioners use{' '}
              <strong>AAA</strong> for session workflows, the <strong>Parkerian Hexad</strong> for
              granular asset states, and <strong>STRIDE</strong> (expanded in Module 14) to model
              attacker threats.
            </p>
            <AaaWorkflowDiagram />
            <ParkerianHexadDiagram />
            <StrideDiagram />
          </section>

          {/* T7 */}
          <section id="t7" className="l2-topic-card">
            <span className="cp-badge cp-badge--emerald" style={{ marginBottom: 8 }}>T7 · Architecture</span>
            <h2 className="cp-h2">Core Security Design Principles (Saltzer &amp; Schroeder, 1975)</h2>
            <p style={{ marginTop: 10 }}>
              Published in <em>The Protection of Information in Computer Systems</em> (Proceedings of
              the IEEE, 1975), Jerome Saltzer and Michael Schroeder&rsquo;s eight design principles
              remain the gold standard for secure system architecture:
            </p>
            <DesignPrinciplesDiagram />
            <ol style={{ marginTop: '0.85rem', paddingLeft: '1.35rem', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <li><strong>Economy of Mechanism:</strong> Keep security designs small and simple so flaws cannot hide in complexity.</li>
              <li><strong>Fail-Safe Defaults:</strong> Base access decisions on explicit permission (deny by default).</li>
              <li><strong>Complete Mediation:</strong> Check every access to every object against current authority—never rely on stale cached permissions.</li>
              <li><strong>Open Design:</strong> Security must depend on secret keys, never on hiding the algorithm (avoid security through obscurity).</li>
              <li><strong>Separation of Privilege:</strong> Require two or more independent conditions (e.g., password + hardware MFA, or dual approval).</li>
              <li><strong>Least Privilege:</strong> Grant every user and service only the minimum permissions needed for its task.</li>
              <li><strong>Least Common Mechanism:</strong> Minimize shared state across tenants or privilege levels to prevent cross-tenant leakage.</li>
              <li><strong>Psychological Acceptability:</strong> Make controls intuitive so users do not invent insecure workarounds.</li>
            </ol>
          </section>

          {/* T8 */}
          <section id="t8" className="l2-topic-card">
            <span className="cp-badge cp-badge--orange" style={{ marginBottom: 8 }}>T8 · Operations</span>
            <h2 className="cp-h2">Applying the Triad in Security Operations (SOC)</h2>
            <div className="cp-table-wrap" style={{ marginTop: '0.85rem' }}>
              <table className="cp-table">
                <thead>
                  <tr>
                    <th>Alert Signal</th>
                    <th>Primary Pillar</th>
                    <th>Immediate SOC Response</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Mass S3 bucket reads or unexpected API token export</td>
                    <td><strong>Confidentiality</strong></td>
                    <td>Revoke active tokens/sessions, block egress, scope exposed records.</td>
                  </tr>
                  <tr>
                    <td>File Integrity Monitoring (FIM) alert on <code>/usr/bin/sshd</code></td>
                    <td><strong>Integrity</strong></td>
                    <td>Isolate host, verify SHA-256 against known-good package, investigate root cause.</td>
                  </tr>
                  <tr>
                    <td>Volumetric SYN/HTTP flood or ransomware encrypting shares</td>
                    <td><strong>Availability</strong></td>
                    <td>Enable DDoS scrubbing/rate limits, isolate infected hosts, restore from immutable backups within RTO/RPO.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* T9 */}
          <section id="t9" className="l2-topic-card">
            <span className="cp-badge cp-badge--rose" style={{ marginBottom: 8 }}>T9 · Case Studies</span>
            <h2 className="cp-h2">Real-World Case Studies</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.85rem' }}>
              <div className="cp-callout-rose">
                <strong>1. Equifax (2017) — Confidentiality &amp; Segmentation Failure:</strong>{' '}
                Failure to patch Apache Struts (CVE-2017-5638) combined with flat internal network
                access and expired certificate visibility allowed attackers to exfiltrate sensitive
                records of ~147 million people.
              </div>
              <div className="cp-callout-orange">
                <strong>2. SolarWinds Orion (2020) — Software Integrity Failure:</strong> Attackers
                compromised the build pipeline and injected the SUNBURST backdoor into updates
                signed with valid digital certificates, demonstrating why build-pipeline integrity
                matters alongside signature checks.
              </div>
              <div className="cp-callout-blue">
                <strong>3. Dyn DNS DDoS (2016) — Availability &amp; Single-Provider Dependency:</strong>{' '}
                The Mirai IoT botnet overwhelmed Dyn&rsquo;s managed DNS infrastructure, taking major
                web platforms offline and underscoring the need for multi-provider redundancy.
              </div>
            </div>
          </section>

          {/* Guided Hands-On Lab */}
          <section id="hands-on-lab" className="l2-topic-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 6 }}>
              <Terminal size={18} color="#0F766E" />
              <span className="cp-eyebrow" style={{ color: '#0F766E' }}>
                Guided Hands-On Lab · Local Linux VM or WSL Only
              </span>
            </div>
            <h2 className="cp-h2">Exploring Confidentiality, Integrity and Availability in Practice</h2>
            <p style={{ marginTop: 8, fontSize: '0.88rem' }}>
              <strong>Safety Note:</strong> Run these commands strictly inside your own local Linux
              VM or WSL workspace. Never test or scan external systems.
            </p>
            <ul style={{ marginTop: 8, paddingLeft: '1.25rem', fontSize: '0.86rem' }}>
              <li><strong>Prerequisites &amp; Tools:</strong> Linux / WSL shell with <code>openssl</code>, <code>sha256sum</code>, and <code>chmod</code>.</li>
            </ul>

            <CodeExample
              title="cia_local_lab.sh"
              language="bash"
              code={`mkdir -p ~/cia-lab && cd ~/cia-lab
echo "classified-payroll-record" > payroll.txt

# 1. Confidentiality: restrict file permissions (DAC) & encrypt with AES-256
chmod 600 payroll.txt
openssl enc -aes-256-cbc -pbkdf2 -salt -in payroll.txt -out payroll.enc -pass pass:LabSecret2026!

# 2. Integrity: record SHA-256 baseline and verify tampering detection
sha256sum payroll.txt > payroll.sha256
sha256sum -c payroll.sha256

# 3. Availability: simulate backup copy & safe restore
cp payroll.enc payroll.enc.bak
rm -f payroll.enc && cp payroll.enc.bak payroll.enc && ls -l payroll.enc

# 4. Cleanup lab workspace
cd ~ && rm -rf ~/cia-lab`}
              expectedOutput={`payroll.txt: OK\n-rw-r--r-- 1 user user 64 ... payroll.enc`}
              lineByLine={[
                'Creates an isolated ~/cia-lab directory and restricts payroll.txt to owner-only read/write (chmod 600).',
                'Encrypts payroll.txt using AES-256-CBC with PBKDF2 key derivation.',
                'Computes and verifies a SHA-256 checksum; if payroll.txt is altered, sha256sum -c fails with FAILED.',
                'Demonstrates backup/restore availability and cleans up ~/cia-lab.',
              ]}
            />
          </section>

          {/* CareerPlus Connections */}
          <section id="careerplus-connections" className="l2-topic-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 6 }}>
              <Briefcase size={17} color="#2563EB" />
              <span className="cp-eyebrow">CareerPlus Practical Connections</span>
            </div>
            <h2 className="cp-h2">Where You Apply These Skills in CareerPlus</h2>
            <div className="cp-grid-3" style={{ marginTop: '0.9rem' }}>
              {[
                { name: 'Practice Labs', desc: 'Apply file permissions, hashing, and TLS inspection in guided hands-on labs.' },
                { name: 'Investigations', desc: 'Classify incident tickets by Confidentiality, Integrity, or Availability impact.' },
                { name: 'Security Tools', desc: 'Use hash verifiers, log analyzers, and posture checkers in daily workflows.' },
                { name: 'CTF Arena', desc: 'Solve integrity, cryptography, and access-control bypass challenges.' },
                { name: 'Projects', desc: 'Design resilient architectures with RBAC, backups, and Saltzer & Schroeder defaults.' },
                { name: 'Career Kit', desc: 'Articulate FIPS 199, RTO/RPO, and CIA trade-offs in security interviews.' },
              ].map((item) => (
                <div key={item.name} className="cp-subcard" style={{ padding: '0.9rem' }}>
                  <div style={{ fontWeight: 700, color: 'var(--text-primary, #f1f5f9)', fontSize: '0.88rem' }}>{item.name}</div>
                  <p style={{ marginTop: 4, fontSize: '0.78rem', color: '#94a3b8' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Key Takeaways, Mistakes & Quick Revision */}
          <section id="key-takeaways" className="l2-topic-card">
            <h2 className="cp-h2">Key Takeaways, Common Misconceptions &amp; Quick Revision</h2>
            <div className="cp-callout-emerald" style={{ marginTop: '0.85rem' }}>
              <strong>Key Takeaways:</strong>
              <ul style={{ marginTop: 6, paddingLeft: '1.25rem', fontSize: '0.86rem' }}>
                <li>FIPS 199 uses the High-Water Mark rule: System Category = MAX(C, I, A).</li>
                <li>Confidentiality requires protecting data at rest, in transit, and in use.</li>
                <li>SHA-256 = unkeyed integrity; HMAC = shared-secret authenticity; Digital Signature = asymmetric non-repudiation.</li>
                <li>99.99% uptime = 52.56 minutes/year; RPO = max data loss; RTO = max recovery time.</li>
              </ul>
            </div>
            <div className="cp-callout-rose" style={{ marginTop: '0.85rem' }}>
              <strong>Common Misconceptions:</strong>
              <ul style={{ marginTop: 6, paddingLeft: '1.25rem', fontSize: '0.86rem' }}>
                <li>&ldquo;Hashing encrypts data.&rdquo; — False; hashing is one-way and cannot be decrypted.</li>
                <li>&ldquo;TLS protects data in the database.&rdquo; — False; TLS only protects data in transit.</li>
                <li>&ldquo;Security through obscurity is enough.&rdquo; — False; violates Open Design.</li>
              </ul>
            </div>
          </section>

          {/* Glossary */}
          <section id="glossary" className="l2-topic-card">
            <h2 className="cp-h2">Technical Glossary</h2>
            <div className="cp-table-wrap" style={{ marginTop: '0.85rem' }}>
              <table className="cp-table">
                <thead>
                  <tr>
                    <th>Term</th>
                    <th>Definition</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>FIPS 199</strong></td><td>NIST standard for categorizing systems as Low, Moderate, or High across C, I, and A.</td></tr>
                  <tr><td><strong>HMAC</strong></td><td>Keyed-Hash Message Authentication Code (FIPS 198-1) verifying integrity and authenticity.</td></tr>
                  <tr><td><strong>Non-repudiation</strong></td><td>Assurance that a sender cannot credibly deny having signed or sent a message.</td></tr>
                  <tr><td><strong>RTO / RPO</strong></td><td>Maximum tolerable downtime (RTO) and maximum tolerable data-loss window (RPO).</td></tr>
                  <tr><td><strong>Parkerian Hexad</strong></td><td>Six-attribute model adding Possession/Control, Authenticity, and Utility to CIA.</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Authoritative References */}
          <section id="references" className="l2-topic-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: 6 }}>
              <BookOpen size={17} color="#22d3ee" />
              <span className="cp-eyebrow">Authoritative References</span>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0.5rem 0 0', display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.82rem' }}>
              {[
                { label: 'NIST FIPS 199: Security Categorization of Federal Information Systems', url: 'https://csrc.nist.gov/publications/detail/fips/199/final' },
                { label: 'NIST SP 800-53 Rev. 5: Security and Privacy Controls', url: 'https://csrc.nist.gov/publications/detail/sp/800-53/rev-5/final' },
                { label: 'NIST SP 800-34 Rev. 1: Contingency Planning Guide (RTO / RPO)', url: 'https://csrc.nist.gov/publications/detail/sp/800-34/rev-1/final' },
                { label: 'NIST FIPS 180-4 (Secure Hash Standard) & FIPS 198-1 (HMAC)', url: 'https://csrc.nist.gov/publications/detail/fips/180/4/final' },
                { label: 'Saltzer & Schroeder (1975): The Protection of Information in Computer Systems', url: 'https://web.mit.edu/Saltzer/www/publications/protection/' },
                { label: 'OWASP & CISA Cybersecurity Best Practices', url: 'https://www.cisa.gov/topics/cybersecurity-best-practices' },
              ].map((ref) => (
                <li key={ref.url}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#67e8f9', fontWeight: 500 }}
                  >
                    <ExternalLink size={13} />
                    <span>{ref.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
      </div>
    </div>
  );
}
