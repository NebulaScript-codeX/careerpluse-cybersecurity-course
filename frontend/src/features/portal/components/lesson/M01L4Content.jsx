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
  KillChain7PhasesDiagram,
  UnifiedKillChainDiagram,
  IocVsIoaDiagram,
  DefenseInDepthSummaryDiagram,
  MitreAttackMappingDiagram,
  PhishingCredFlowDiagram,
  AppExploitWebShellDiagram,
  LateralExfilDiagram,
  TargetBreachDiagram,
  SolarWindsDiagram,
  ColonialPipelineDiagram,
  ParallelContainmentDiagram,
} from './M01L4Diagrams.jsx';

export const M01_L4_LEARNING_OBJECTIVES = [
  'Explain the seven phases of the Lockheed Martin Cyber Kill Chain and internal pivoting in the Unified Kill Chain.',
  'Distinguish static Indicators of Compromise (IoCs) from behavioral Indicators of Attack (IoAs) without over-claiming.',
  'Map defensive controls across the four defensive groups (Prevent, Detect, Contain, Recover) without treating them as isolated barriers.',
  'Apply MITRE ATT&CK Tactics and Techniques (T1566.002, T1078, T1059.001, T1190, T1505.003, T1071, T1021, T1560, T1041) accurately.',
  'Reconstruct UTC timelines, investigate SOC scenarios using evidence-based reasoning, and analyze Target, SolarWinds, and Colonial Pipeline.',
];

const TOC_ITEMS = [
  { id: 't1', label: 'T1. Attack Lifecycle & Why Models Matter' },
  { id: 't2', label: 'T2. The 7-Phase Cyber Kill Chain' },
  { id: 't3', label: 'T3. Unified Kill Chain & Internal Pivot' },
  { id: 't4', label: 'T4. Breaking the Chain Early' },
  { id: 't5', label: 'T5. IoCs vs. IoAs' },
  { id: 't6', label: 'T6. Defense-in-Depth Across the Lifecycle' },
  { id: 't7', label: 'T7. MITRE ATT&CK Mapping' },
  { id: 't8', label: 'T8. SOC Investigation Scenarios (A, B, C)' },
  { id: 't9', label: 'T9. Real-World Case Studies' },
  { id: 'python-examples', label: 'Python Demonstrations (6 Examples)' },
  { id: 'hands-on-lab', label: 'Safe Local Lab (Linux / WSL)' },
  { id: 'careerplus-connections', label: 'CareerPlus Section Connections' },
  { id: 'revision-support', label: 'Revision Exercises, Glossary & References' },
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

const PY_AUTH_WINDOW = `from collections import defaultdict, deque
from datetime import datetime, timedelta, timezone

events = [
    {"ts": "2026-12-07T02:00:10Z", "user": "alice", "status": "FAIL"},
    {"ts": "2026-12-07T02:00:25Z", "user": "bob",   "status": "FAIL"},
    {"ts": "2026-12-07T02:01:05Z", "user": "alice", "status": "FAIL"},
    {"ts": "2026-12-07T02:02:15Z", "user": "alice", "status": "FAIL"},
]

WINDOW = timedelta(minutes=5)
THRESHOLD = 3
failed_by_user = defaultdict(deque)

for ev in events:
    if ev["status"] != "FAIL":
        continue
    ts = datetime.fromisoformat(ev["ts"].replace("Z", "+00:00")).astimezone(timezone.utc)
    q = failed_by_user[ev["user"]]
    q.append(ts)
    while q and (ts - q[0]) > WINDOW:
        q.popleft()
    if len(q) >= THRESHOLD:
        print(f"ALERT: {ev['user']} reached {len(q)} failed logins within 5 minutes")`;

const PY_TIMELINE_UTC = `from datetime import datetime, timezone

raw_logs = [
    {"ts": "2026-12-07T07:44:00+05:30", "event": "DNS query to update-sync.test"},
    {"ts": "2026-12-07T02:10:00Z",      "event": "HTTP GET /agent.ps1"},
    {"ts": "2026-12-07T02:20:00Z",      "event": "450 MB outbound HTTPS transfer"},
]

# Convert non-UTC timestamps into UTC before sorting chronologically
normalized = []
for row in raw_logs:
    dt_utc = datetime.fromisoformat(row["ts"].replace("Z", "+00:00")).astimezone(timezone.utc)
    normalized.append((dt_utc, row["event"]))

for dt_utc, event in sorted(normalized, key=lambda x: x[0]):
    print(f"{dt_utc.strftime('%Y-%m-%dT%H:%M:%SZ')} | {event}")`;

const PY_ATTACK_MAPPING = `# Execution behavior (T1059.001) is not automatically labeled Exploitation
observations = [
    {"id": "OBS-1", "technique": "T1566.002", "name": "Spearphishing Link", "context": "Delivery"},
    {"id": "OBS-2", "technique": "T1078",     "name": "Valid Accounts",     "context": "Initial Access / Persistence / Defense Evasion"},
    {"id": "OBS-3", "technique": "T1059.001", "name": "PowerShell",         "context": "Execution behavior (requires context)"},
]

for o in observations:
    print(f"{o['id']} | {o['technique']} ({o['name']}) -> {o['context']}")`;

const PY_IOC_IOA_FILTER = `static_iocs = {"hashes": {"a1b2c3d4"}, "domains": {"c2-beacon.test"}}
telemetry = [
    {"type": "hash", "value": "a1b2c3d4", "proc": "updater.exe"},
    {"type": "proc_spawn", "parent": "winword.exe", "child": "powershell.exe"},
]

for item in telemetry:
    if item["type"] == "hash" and item["value"] in static_iocs["hashes"]:
        print("IoC match (active or post-incident):", item["value"])
    elif item["type"] == "proc_spawn" and item["parent"] == "winword.exe" and item["child"] == "powershell.exe":
        print("IoA behavioral signal (verify intent):", item["parent"], "->", item["child"])`;

const PY_EVIDENCE_TRIAGE = `signals = [
    {"signal": "GET /setup.ps1", "confirmed": False, "note": "Download alone != confirmed exploitation"},
    {"signal": "DNS query cdn-sync.test", "confirmed": False, "note": "DNS query alone != confirmed C2"},
    {"signal": "450 MB HTTPS upload", "confirmed": False, "note": "Large transfer alone != confirmed exfiltration"},
]

for s in signals:
    print(f"[PROVISIONAL] {s['signal']} -> {s['note']}")`;

const PY_PARALLEL_IR = `actions = [
    {"track": "Containment", "step": "Isolate compromised host & revoke T1078 session tokens"},
    {"track": "Evidence",    "step": "Preserve auth, proxy & volatile logs in parallel with timestamps"},
]
for a in actions:
    print(f"[{a['track']}] {a['step']}")`;

const LAB_SCRIPT = `mkdir -p ~/m01-l4-killchain-lab && cd ~/m01-l4-killchain-lab

cat << 'EOF' > soc_events.json
[
  {"ts": "2026-12-07T02:10:00Z", "source": "PROXY", "host": "web-01", "detail": "HTTP GET http://stage.example.test/setup.ps1 -> 203.0.113.10"},
  {"ts": "2026-12-07T02:14:00Z", "source": "DNS",   "host": "web-01", "detail": "DNS query beacon.example.test (192.0.2.55)"},
  {"ts": "2026-12-07T02:20:00Z", "source": "FW",    "host": "web-01", "detail": "450 MB outbound HTTPS to 203.0.113.10"}
]
EOF

python3 - << 'PYEOF'
import json
with open("soc_events.json") as f:
    events = sorted(json.load(f), key=lambda x: x["ts"])

for e in events:
    print("{} | {:<5} | {:<10} | {}".format(
        e["ts"], e["source"], e["host"], e["detail"]
    ))
print("\\nNote: DNS query alone != C2; large transfer alone != confirmed exfiltration. Correlate process & payload logs.")
PYEOF

cd ~ && rm -rf ~/m01-l4-killchain-lab`;

export default function M01L4Content() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Lesson Overview Card */}
      <section className="cp-card" style={{ borderTop: '3px solid #22d3ee', padding: '1.25rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.75rem' }}>
          <span className="cp-badge cp-badge--blue">Module 01 · Lesson 04 of 05</span>
          <span className="cp-badge">Difficulty: Beginner to Intermediate</span>
          <span className="cp-badge">Estimated Time: 90–120 min</span>
          <span className="cp-badge cp-badge--orange">+150 XP</span>
        </div>

        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #cbd5e1)', marginBottom: '0.85rem' }}>
          <strong style={{ color: 'var(--text-primary, #f1f5f9)' }}>Prerequisites:</strong> M01-L1, M01-L2, and M01-L3.
        </p>

        <div className="cp-subcard" style={{ padding: '0.9rem 1rem', marginBottom: '0.85rem' }}>
          <p className="cp-eyebrow" style={{ marginBottom: '0.45rem' }}>
            Learning Objectives
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: 'var(--text-primary, #e2e8f0)' }}>
            {M01_L4_LEARNING_OBJECTIVES.map((obj) => (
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

      {/* Topics 1–4 */}
      <section id="t1" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Topic 1</span>
        <h2 className="cp-h2">Attack Lifecycle &amp; Why Models Matter</h2>
        <p style={{ marginTop: 10 }}>
          Cyberattacks unfold as multi-stage processes rather than single isolated commands. Attack
          lifecycle models help defenders recognize early preparation, correlate weak signals across
          logs, and disrupt intrusions before final impact.
        </p>
      </section>

      <section id="t2" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Topic 2</span>
        <h2 className="cp-h2">The 7-Phase Cyber Kill Chain</h2>
        <p style={{ marginTop: 10 }}>
          The Lockheed Martin Cyber Kill Chain models intrusions across seven phases:{' '}
          <strong>Reconnaissance</strong>, <strong>Weaponization</strong>,{' '}
          <strong>Delivery</strong>, <strong>Exploitation</strong>, <strong>Installation</strong>{' '}
          (installing a malicious component on the target system, where persistence may be one
          possible outcome), <strong>Command and Control</strong>, and{' '}
          <strong>Actions on Objectives</strong>.
        </p>
        <KillChain7PhasesDiagram />
      </section>

      <section id="t3" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Topic 3</span>
        <h2 className="cp-h2">Unified Kill Chain &amp; Internal Lateral Movement</h2>
        <p style={{ marginTop: 10 }}>
          Because modern intrusions involve extensive post-compromise activity inside the network,
          the Unified Cyber Kill Chain models <em>In</em> (initial foothold), <em>Through</em>{' '}
          (internal discovery, credential abuse, privilege escalation, lateral movement), and{' '}
          <em>Out</em> (actions on objectives).
        </p>
        <UnifiedKillChainDiagram />
      </section>

      <section id="t4" className="l2-topic-card">
        <span className="cp-badge cp-badge--emerald" style={{ marginBottom: 8 }}>Topic 4</span>
        <h2 className="cp-h2">Breaking the Chain Early</h2>
        <p style={{ marginTop: 10 }}>
          Defenders do not need zero-failure perfection at a single choke point—layered controls
          increase the probability of breaking the intrusion before Actions on Objectives.
        </p>
      </section>

      {/* Topic 5 */}
      <section id="t5" className="l2-topic-card">
        <span className="cp-badge cp-badge--orange" style={{ marginBottom: 8 }}>Topic 5</span>
        <h2 className="cp-h2">Indicators of Compromise (IoCs) vs. Indicators of Attack (IoAs)</h2>
        <p style={{ marginTop: 10 }}>
          <strong>IoCs</strong> (file hashes, malicious IPs, C2 domains) are static artifacts—they
          are <em>not</em> exclusively post-incident and can be detected during an active intrusion.{' '}
          <strong>IoAs</strong> are behavioral indicators (such as{' '}
          <code>winword.exe spawning powershell.exe</code>); however, an anomaly alone does not prove
          malicious intent, and IoAs are not universally impossible to evade. Likewise,{' '}
          <strong>impossible-travel</strong> authentication alerts are suspicious signals requiring
          verification (e.g., corporate VPNs or mobile roaming), not confirmed compromise.
        </p>
        <IocVsIoaDiagram />
      </section>

      {/* Topic 6 */}
      <section id="t6" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Topic 6</span>
        <h2 className="cp-h2">Defense-in-Depth Across the Lifecycle</h2>
        <p style={{ marginTop: 10 }}>
          The four defensive groups (Prevent, Detect, Contain, Recover) summarize defensive
          capabilities across the seven Kill Chain phases rather than acting as seven separate
          phase-by-phase barriers. Keep control boundaries accurate:
        </p>
        <ul style={{ marginTop: 8, paddingLeft: '1.3rem', fontSize: '0.86rem' }}>
          <li><strong>WAF rate limiting:</strong> Primarily an application protection control, not a universal reconnaissance detection mechanism.</li>
          <li><strong>YARA &amp; SIGMA rules:</strong> Improve defensive detection readiness; they do not directly prevent an attacker from weaponizing an exploit.</li>
          <li><strong>MFA:</strong> Reduces identity compromise risk, but does not replace patching against software exploitation.</li>
          <li><strong>SPF / DKIM / DMARC:</strong> Email authentication controls that reduce spoofing, not guaranteed phishing prevention.</li>
        </ul>
        <DefenseInDepthSummaryDiagram />
      </section>

      {/* Topic 7 */}
      <section id="t7" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Topic 7</span>
        <h2 className="cp-h2">MITRE ATT&amp;CK Mapping</h2>
        <p style={{ marginTop: 10 }}>
          MITRE ATT&amp;CK organizes adversary behavior into <strong>Tactics</strong> (technical
          goals) and <strong>Techniques</strong> (how goals are achieved). ATT&amp;CK techniques do
          not map one-to-one to Kill Chain phases. For example, PowerShell execution (
          <code>T1059.001</code>) must not automatically be classified as exploitation—it is
          execution behavior evaluated in its attack context.
        </p>
        <MitreAttackMappingDiagram />
      </section>

      {/* Topic 8 */}
      <section id="t8" className="l2-topic-card">
        <span className="cp-badge cp-badge--emerald" style={{ marginBottom: 8 }}>Topic 8</span>
        <h2 className="cp-h2">SOC Investigation Scenarios (A, B, and C)</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.85rem' }}>
          <div className="cp-subcard">
            <strong>Scenario A — Phishing &amp; Credential Compromise:</strong> Distinguish phishing
            delivery (<code>T1566.002</code> — Spearphishing Link) from credential abuse (
            <code>T1078</code> — Valid Accounts) and subsequent mailbox forwarding-rule activity
            mapped by supporting evidence—do not automatically map phishing to software Exploitation
            and Installation.
          </div>
          <PhishingCredFlowDiagram />
          <div className="cp-subcard">
            <strong>Scenario B — Vulnerable Public-Facing Application:</strong> Correlate{' '}
            <code>T1190</code> (Exploit Public-Facing Application) and <code>T1505.003</code>{' '}
            (Web Shell). Treat outbound DNS/HTTPS traffic (<code>T1071</code>) as{' '}
            <em>potential C2 communication requiring investigation</em>—outbound traffic alone does
            not confirm C2.
          </div>
          <AppExploitWebShellDiagram />
          <div className="cp-subcard">
            <strong>Scenario C — Lateral Movement &amp; Exfiltration:</strong> Correlate{' '}
            <code>T1021</code> (Remote Services) and <code>T1560</code> (Archive Collected Data).
            Only assign <code>T1041</code> (Exfiltration Over C2 Channel) when evidence establishes
            that the transfer used a C2 channel; otherwise evaluate alternative exfiltration
            techniques.
          </div>
          <LateralExfilDiagram />
          <ParallelContainmentDiagram />
        </div>
      </section>

      {/* Topic 9 */}
      <section id="t9" className="l2-topic-card">
        <span className="cp-badge cp-badge--rose" style={{ marginBottom: 8 }}>Topic 9</span>
        <h2 className="cp-h2">Real-World Case Studies</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.85rem' }}>
          <div className="cp-callout-rose">
            <strong>1. Target (2013):</strong> Compromised third-party vendor access enabled lateral
            movement into the POS environment, causing massive payment-card data exposure (primarily
            a <strong>Confidentiality</strong> impact). Reinforces network segmentation and strict
            third-party access controls.
          </div>
          <TargetBreachDiagram />
          <div className="cp-callout-orange">
            <strong>2. SolarWinds Orion (2020):</strong> Compromised trusted software update pipeline
            distributed the SUNBURST backdoor, which used stealthy DNS/HTTP communications.
            Highlights software supply-chain security and post-installation behavioral monitoring.
          </div>
          <SolarWindsDiagram />
          <div className="cp-callout-blue">
            <strong>3. Colonial Pipeline (2021):</strong> Compromised legacy VPN account credentials
            lacking MFA led to ransomware impacting corporate IT, prompting a proactive operational
            shutdown due to IT/OT risk concerns (primarily <strong>Availability</strong> and
            business continuity impact; OT itself was not confirmed compromised).
          </div>
          <ColonialPipelineDiagram />
        </div>
      </section>

      {/* 6 Python Examples */}
      <section id="python-examples" className="l2-topic-card">
        <span className="cp-badge cp-badge--blue" style={{ marginBottom: 8 }}>Python Standard Library</span>
        <h2 className="cp-h2">Safe Python Demonstrations (6 Examples)</h2>
        <CodeExample
          title="1_per_user_auth_window.py"
          objective="Track failed logins separately per user within a 5-minute sliding window."
          code={PY_AUTH_WINDOW}
          expectedOutput="ALERT: alice reached 3 failed logins within 5 minutes"
          lineByLine={[
            'Uses defaultdict(deque) keyed by username so bob’s failed login never affects alice’s counter.',
            'Evicts timestamps older than 5 minutes before checking THRESHOLD = 3.',
          ]}
          explanation="Prevents noisy cross-user false positives while enforcing a clear time window."
        />
        <CodeExample
          title="2_utc_timeline_reconstruction.py"
          objective="Convert mixed-timezone timestamps into UTC before sorting chronologically."
          code={PY_TIMELINE_UTC}
          expectedOutput={`2026-12-07T02:10:00Z | HTTP GET /agent.ps1\n2026-12-07T02:14:00Z | DNS query to update-sync.test\n2026-12-07T02:20:00Z | 450 MB outbound HTTPS transfer`}
          lineByLine={[
            'Converts +05:30 local timestamps to UTC via .astimezone(timezone.utc) before sorting.',
          ]}
          explanation="Distinguishes true timezone conversion from naive string sorting."
        />
        <CodeExample
          title="3_attack_context_mapping.py"
          objective="Map ATT&CK techniques accurately without labeling PowerShell execution as Exploitation."
          code={PY_ATTACK_MAPPING}
          expectedOutput={`OBS-1 | T1566.002 (Spearphishing Link) -> Delivery\nOBS-2 | T1078 (Valid Accounts) -> Initial Access / Persistence / Defense Evasion\nOBS-3 | T1059.001 (PowerShell) -> Execution behavior (requires context)`}
          lineByLine={['Maps T1059.001 to execution behavior and T1078 across multiple applicable tactics.']}
          explanation="Preserves ATT&CK accuracy rather than forcing 1:1 Kill Chain mappings."
        />
        <CodeExample
          title="4_ioc_ioa_telemetry.py"
          objective="Separate static IoC hash matches from behavioral IoA process-spawn signals."
          code={PY_IOC_IOA_FILTER}
          expectedOutput={`IoC match (active or post-incident): a1b2c3d4\nIoA behavioral signal (verify intent): winword.exe -> powershell.exe`}
          lineByLine={['Matches static hashes and flags winword.exe spawning powershell.exe for analyst verification.']}
          explanation="Demonstrates static vs. behavioral detection without assuming an IoA alone confirms malice."
        />
        <CodeExample
          title="5_provisional_evidence_triage.py"
          objective="Classify incomplete telemetry provisionally until correlated."
          code={PY_EVIDENCE_TRIAGE}
          expectedOutput={`[PROVISIONAL] GET /setup.ps1 -> Download alone != confirmed exploitation\n[PROVISIONAL] DNS query cdn-sync.test -> DNS query alone != confirmed C2\n[PROVISIONAL] 450 MB HTTPS upload -> Large transfer alone != confirmed exfiltration`}
          lineByLine={['Marks single-source alerts as provisional pending log/payload correlation.']}
          explanation="Prevents premature conclusions during SOC triage."
        />
        <CodeExample
          title="6_parallel_containment_checklist.py"
          objective="Structure parallel containment and evidence-preservation actions."
          code={PY_PARALLEL_IR}
          expectedOutput={`[Containment] Isolate compromised host & revoke T1078 session tokens\n[Evidence] Preserve auth, proxy & volatile logs in parallel with timestamps`}
          lineByLine={['Outputs simultaneous containment and evidence-integrity steps.']}
          explanation="Ensures urgent containment is never delayed while preserving chain of custody."
        />
      </section>

      {/* Safe Local Lab */}
      <section id="hands-on-lab" className="l2-topic-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: 6 }}>
          <Terminal size={17} color="#22d3ee" />
          <span className="cp-eyebrow">Safe Local Lab · Linux / WSL Only (.test &amp; Documentation IPs)</span>
        </div>
        <h2 className="cp-h2">Local Timeline Reconstruction &amp; Evidence Correlation Lab</h2>
        <CodeExample
          title="m01_l4_local_lab.sh"
          language="bash"
          code={LAB_SCRIPT}
          expectedOutput={`2026-12-07T02:10:00Z | PROXY | web-01     | HTTP GET http://stage.example.test/setup.ps1 -> 203.0.113.10\n2026-12-07T02:14:00Z | DNS   | web-01     | DNS query beacon.example.test (192.0.2.55)\n2026-12-07T02:20:00Z | FW    | web-01     | 450 MB outbound HTTPS to 203.0.113.10`}
          lineByLine={['Uses Python .format(), fictional .test domains, documentation IPs (192.0.2.x, 203.0.113.x), and cleans up ~/m01-l4-killchain-lab.']}
          explanation="Reinforces chronological correlation without over-claiming C2 or exfiltration from isolated signals."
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
            { name: 'Practice Labs', desc: 'Practice local log timeline reconstruction and containment drills.' },
            { name: 'Investigations', desc: 'Investigate phishing, web shell, and lateral movement SOC cases.' },
            { name: 'Security Tools', desc: 'Correlate IoCs, IoAs, and ATT&CK techniques in analyst workflows.' },
            { name: 'CTF Arena', desc: 'Trace multi-stage attack paths across logs and captures.' },
            { name: 'Projects', desc: 'Build detection rules and segmentation plans mapped to ATT&CK.' },
            { name: 'Career Kit', desc: 'Explain Kill Chain vs. ATT&CK and Target/SolarWinds/Colonial in interviews.' },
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
        <h2 className="cp-h2">Revision Exercises, Glossary &amp; Authoritative References</h2>
        <div className="cp-subcard" style={{ marginTop: '0.85rem' }}>
          <strong>Revision Exercises:</strong>
          <ol style={{ marginTop: 6, paddingLeft: '1.25rem', fontSize: '0.82rem', color: 'var(--text-secondary, #cbd5e1)' }}>
            <li>List all 7 Cyber Kill Chain phases and distinguish Installation from persistence.</li>
            <li>Explain why <code>winword.exe spawning powershell.exe</code> is an IoA requiring context.</li>
            <li>Map <code>T1566.002</code>, <code>T1078</code>, and <code>T1059.001</code> without 1:1 over-simplification.</li>
            <li>Reconstruct a mixed-timezone log into UTC and identify provisional signals.</li>
            <li>Contrast Target (Confidentiality) vs. Colonial Pipeline (Availability &amp; continuity).</li>
          </ol>
        </div>
        <div style={{ marginTop: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: 6 }}>
            <BookOpen size={16} color="#22d3ee" />
            <span className="cp-eyebrow">Authoritative References</span>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.8rem' }}>
            {[
              { label: 'Lockheed Martin: Cyber Kill Chain', url: 'https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html' },
              { label: 'MITRE ATT&CK Enterprise Matrix', url: 'https://attack.mitre.org/' },
              { label: 'Unified Cyber Kill Chain (Paul Pols)', url: 'https://www.unifiedkillchain.com/' },
              { label: 'U.S. Senate Commerce Committee Report: A "Kill Chain" Analysis of the 2013 Target Data Breach', url: 'https://www.commerce.senate.gov/services/files/24d3c229-4f2f-405d-b8db-a3a67f183883' },
              { label: 'CISA Advisory: SolarWinds Orion Supply-Chain Compromise', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-352a' },
              { label: 'CISA: Colonial Pipeline Ransomware & Operational Resilience Guidance', url: 'https://www.cisa.gov/news-events/alerts/2021/05/08/darkside-ransomware-best-practices-preventing-business-disruption-ransomware-attacks' },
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
