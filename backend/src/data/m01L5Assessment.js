/**
 * Backend-only assessment definition and grading key for Module 01, Lesson 05.
 * 14 questions totaling exactly 100 marks. Pass mark: 60%.
 * Only 2 basic MCQs (Q1, Q2).
 * NEVER expose `correct`, `correctOrder`, `rubric`, or `explanation`
 * in pre-submission API responses or frontend bundles.
 */

export const M01_L5_ASSESSMENT = {
  lessonId: 'cs-m01-l05',
  courseId: 'cybersecurity',
  moduleId: '01',
  lessonNumber: 5,
  prerequisiteLessonId: 'cs-m01-l04',
  title: 'Module 01 · Lesson 05 Assessment: Defense-in-Depth, Zero Trust & Security Controls',
  sourceStatus: 'complete',
  passPercent: 60,
  totalPoints: 100,
  xpReward: 150,
  minutesSpent: 100,
  questions: [
    // Q1 — 5 Marks (MCQ)
    {
      id: 'cs-m01-l05-q1',
      type: 'mcq',
      points: 5,
      prompt:
        'Why does a firewall-only perimeter model expose internal resources to greater risk when internal access controls and segmentation are absent?',
      options: [
        { id: 'a', label: 'Firewalls automatically disable TLS encryption on internal subnets' },
        { id: 'b', label: 'Once an attacker bypasses the perimeter via phishing or an exposed service, flat internal access allows unrestricted lateral movement' },
        { id: 'c', label: 'Defense-in-Depth requires every control to be completely independent and isolated from all logs' },
        { id: 'd', label: 'Firewalls only inspect physical badge swipes' },
      ],
      correct: 'b',
      explanation:
        'Without internal access controls and segmentation, bypassing a single perimeter firewall exposes internal resources to lateral movement. Complementary layered controls reduce risk.',
    },
    // Q2 — 5 Marks (MCQ)
    {
      id: 'cs-m01-l05-q2',
      type: 'mcq',
      points: 5,
      prompt:
        'In NIST SP 800-207 Zero Trust Architecture, which logical component makes and evaluates the access decision before instructing the Policy Administrator?',
      options: [
        { id: 'a', label: 'Policy Enforcement Point (PEP)' },
        { id: 'b', label: 'Policy Engine (PE)' },
        { id: 'c', label: 'VLAN Trunking Protocol' },
        { id: 'd', label: 'Passive IDS Sensor' },
      ],
      correct: 'b',
      explanation:
        'The Policy Engine (PE) evaluates the access request; the Policy Administrator (PA) follows the PE decision and configures the Policy Enforcement Point (PEP) to enable, monitor, or terminate the connection.',
    },
    // Q3 — 6 Marks (Diagram Identification — 7-Layer Instructional Model)
    {
      id: 'cs-m01-l05-q3',
      type: 'short_answer',
      points: 6,
      prompt:
        'Inspect the 7-layer instructional defense model diagram below. Identify Layer X and Layer Y (note: this seven-layer sequence is an instructional model, not a universally mandated taxonomy).',
      diagramSvg: `<svg viewBox="0 0 660 115" style="width:100%;max-width:640px;height:auto;display:block;margin:0 auto" xmlns="http://www.w3.org/2000/svg">
  <rect width="660" height="115" rx="10" fill="#0d1322" stroke="#334155"/>
  <rect x="8" y="34" width="82" height="46" rx="6" fill="#11192c" stroke="#22d3ee"/>
  <text x="49" y="61" text-anchor="middle" fill="#67e8f9" font-size="9" font-weight="700">1. Physical</text>
  <rect x="98" y="34" width="82" height="46" rx="6" fill="#11192c" stroke="#22d3ee"/>
  <text x="139" y="61" text-anchor="middle" fill="#67e8f9" font-size="9" font-weight="700">2. Network</text>
  <rect x="188" y="34" width="86" height="46" rx="6" fill="#11192c" stroke="#f59e0b" stroke-width="2"/>
  <text x="231" y="61" text-anchor="middle" fill="#fcd34d" font-size="9.5" font-weight="800">3. [Layer X]</text>
  <rect x="282" y="34" width="84" height="46" rx="6" fill="#11192c" stroke="#22d3ee"/>
  <text x="324" y="61" text-anchor="middle" fill="#67e8f9" font-size="9" font-weight="700">4. App Sec</text>
  <rect x="374" y="34" width="82" height="46" rx="6" fill="#11192c" stroke="#10b981"/>
  <text x="415" y="61" text-anchor="middle" fill="#6ee7b7" font-size="9" font-weight="700">5. IAM</text>
  <rect x="464" y="34" width="86" height="46" rx="6" fill="#11192c" stroke="#f59e0b" stroke-width="2"/>
  <text x="507" y="61" text-anchor="middle" fill="#fcd34d" font-size="9.5" font-weight="800">6. [Layer Y]</text>
  <rect x="558" y="34" width="94" height="46" rx="6" fill="#11192c" stroke="#fb7185"/>
  <text x="605" y="61" text-anchor="middle" fill="#fda4af" font-size="8.5" font-weight="700">7. Mon/Detect</text>
</svg>`,
      placeholder: 'Identify Layer X (Layer 3) and Layer Y (Layer 6)...',
      minLength: 20,
      rubric: {
        requiredConceptGroups: [
          ['endpoint', 'endpoint security', 'host'],
          ['data', 'data security'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Layer 3 (Layer X) is Endpoint Security and Layer 6 (Layer Y) is Data Security (within this seven-layer instructional model).',
    },
    // Q4 — 6 Marks (Matching — Control Classification)
    {
      id: 'cs-m01-l05-q4',
      type: 'match',
      points: 6,
      prompt: 'Match each security control category to its primary purpose:',
      pairs: [
        { id: 'cc1', left: 'Preventive', correctRight: 'Blocks or reduces the likelihood of an unauthorized action before impact' },
        { id: 'cc2', left: 'Detective', correctRight: 'Identifies, logs, and alerts on suspicious or unauthorized activity' },
        { id: 'cc3', left: 'Corrective', correctRight: 'Fixes weaknesses, removes threats, or remediates a misconfiguration' },
        { id: 'cc4', left: 'Recovery', correctRight: 'Restores systems, data, and operations after a disruption' },
      ],
      rightOptions: [
        'Fixes weaknesses, removes threats, or remediates a misconfiguration',
        'Restores systems, data, and operations after a disruption',
        'Blocks or reduces the likelihood of an unauthorized action before impact',
        'Identifies, logs, and alerts on suspicious or unauthorized activity',
      ],
      explanation:
        'Preventive stops/reduces initial occurrence; Detective identifies/alerts; Corrective fixes weaknesses/removes threats; Recovery restores operations.',
    },
    // Q5 — 6 Marks (Ordering — Zero Trust Request Flow)
    {
      id: 'cs-m01-l05-q5',
      type: 'order',
      points: 6,
      prompt:
        'Order the 4-step Zero Trust access flow (note: continuous re-evaluation is ongoing across the session, not merely a final one-time step):',
      items: [
        { id: 'pep', label: 'Policy Enforcement Point (PEP) enables, monitors, and terminates the connection to the protected resource' },
        { id: 'pe', label: 'Policy Engine (PE) evaluates the subject/device request against policy and trust signals' },
        { id: 'subj', label: 'Subject / Device initiates an access request' },
        { id: 'pa', label: 'Policy Administrator (PA) follows the PE decision and configures the PEP/session' },
      ],
      correctOrder: ['subj', 'pe', 'pa', 'pep'],
      explanation:
        'Subject/Device → Policy Engine (PE) evaluates → Policy Administrator (PA) configures per PE decision → Policy Enforcement Point (PEP) enforces and monitors continuously.',
    },
    // Q6 — 8 Marks (Classification — Compensating Control)
    {
      id: 'cs-m01-l05-q6',
      type: 'short_answer',
      points: 8,
      prompt:
        'A critical legacy application cannot be patched for 10 days. The security team places a temporary strict firewall/WAF virtual-patch rule in front of it until the vendor patch is applied. Classify this temporary rule and explain why control classification depends on purpose and context.',
      placeholder: 'Classify as a compensating control and explain how purpose/context determine classification...',
      minLength: 45,
      rubric: {
        requiredConceptGroups: [
          ['compensating'],
          ['context', 'purpose', 'temporary', 'patch', 'preventive', 'detective'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'In this scenario, the temporary rule acts as a Compensating control (offsetting an unpatched weakness until remediation). Control classification depends on purpose and context—for example, firewalls are primarily preventive, while their logs support detective functions, and patching can be preventive or corrective.',
    },
    // Q7 — 8 Marks (Scenario Analysis — MFA Limitations & Mitigations)
    {
      id: 'cs-m01-l05-q7',
      type: 'short_answer',
      points: 8,
      prompt:
        'An organization enforces phishing-resistant FIDO2 MFA for all administrators, yet an attacker still accesses sensitive cloud APIs using a stolen bearer token and standing admin permissions. Explain why MFA alone did not stop this and recommend three identity/session controls.',
      placeholder: 'Discuss session-token theft, authenticated session abuse, excessive standing privileges, and recommend least privilege, JIT, token revocation, shorter lifetimes...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['token', 'session', 'standing', 'privilege', 'cookie'],
          ['least privilege', 'jit', 'just-in-time', 'revoke', 'revocation', 'lifetime', 'short-lived', 'timeout'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'MFA does not eliminate post-authentication risks such as session-token theft, authenticated session abuse, or excessive standing privileges. Mitigate with Least Privilege, Just-in-Time (JIT) elevation, prompt token revocation, and reduced session lifetimes.',
    },
    // Q8 — 8 Marks (Architecture Analysis — 3-Tier & Dedicated Admin/Backup Zones)
    {
      id: 'cs-m01-l05-q8',
      type: 'short_answer',
      points: 8,
      prompt:
        'An application hosts its Web Tier, App Tier, Database Tier, and Backup Server in a single flat VLAN. Explain the risks and propose a segmented architecture including a dedicated administrative zone and restricted backup access.',
      placeholder: 'Separate Web, App, and DB tiers with ACLs/security groups, add dedicated admin zone and dedicated backup-agent flow/credentials...',
      minLength: 55,
      rubric: {
        requiredConceptGroups: [
          ['web', 'app', 'database', 'db', 'tier', 'flat', 'vlan'],
          ['firewall', 'acl', 'security group', 'segment', 'inter-segment'],
          ['admin', 'backup', 'credential', 'dedicated'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'A flat VLAN allows direct lateral movement from a compromised web server to the database and backups. Separate Web, App, and Database tiers enforced by firewalls/ACLs/security groups, isolate administration in a dedicated admin zone, and restrict backup access to explicit backup-agent flows with dedicated credentials.',
    },
    // Q9 — 7 Marks (Control Selection Across 3 Layers)
    {
      id: 'cs-m01-l05-q9',
      type: 'short_answer',
      points: 7,
      prompt:
        'Select and justify three identifiable security controls across three different layers (e.g., Network, Endpoint, Application, IAM, Data, Monitoring) to protect an internet-facing customer portal.',
      placeholder: 'Name 3 specific controls across 3 distinct layers and justify each...',
      minLength: 45,
      rubric: {
        requiredConceptGroups: [
          ['network', 'firewall', 'waf', 'segment', 'tls', 'dmz'],
          ['iam', 'mfa', 'rbac', 'abac', 'least privilege', 'endpoint', 'edr'],
          ['data', 'encrypt', 'monitoring', 'siem', 'log', 'application', 'parameterized', 'patch'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Multiple valid combinations exist—for example: Network (NGFW/segmentation), Application (secure coding + WAF), IAM (phishing-resistant MFA + RBAC/ABAC), Data (AES-256 + TLS 1.3), and Monitoring (centralized SIEM correlation).',
    },
    // Q10 — 8 Marks (SOC Investigation)
    {
      id: 'cs-m01-l05-q10',
      type: 'short_answer',
      points: 8,
      prompt:
        'A SIEM correlates an unusual login IP, a PowerShell execution alert, and an outbound DNS query on a finance workstation. Explain how a SOC analyst should investigate this before concluding compromise.',
      placeholder: 'Address timestamp alignment, host/user correlation, process parent-child tree, DNS/network context, benign explanations, and scope determination...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['timestamp', 'align', 'correlate', 'user', 'host'],
          ['process', 'parent', 'dns', 'network', 'context', 'edr'],
          ['benign', 'false positive', 'confirm', 'scope', 'automatically'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Correlated alerts do not automatically prove compromise. Align timestamps in UTC, correlate host/user/IP context, inspect parent-child process relationships, check DNS/network destination context, rule out benign admin or VPN explanations, and determine blast-radius scope.',
    },
    // Q11 — 8 Marks (Incident Response — Parallel Containment & Evidence)
    {
      id: 'cs-m01-l05-q11',
      type: 'short_answer',
      points: 8,
      prompt:
        'During an active account takeover and file-share access incident, describe how containment and evidence preservation should proceed in parallel and list key recovery steps.',
      placeholder: 'Explain parallel containment + evidence preservation, token revocation, credential reset, share restrictions, and safe recovery...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['parallel', 'delay', 'containment', 'evidence', 'preserve', 'log'],
          ['token', 'revoke', 'credential', 'reset', 'share', 'restrict', 'isolate'],
          ['recover', 'recovery', 'clean', 'verify'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Containment and evidence preservation should proceed in parallel where practical so evidence collection does not delay urgent containment. Key actions include token revocation, credential reset, file-share access restrictions, host isolation, log preservation, and safe verified recovery.',
    },
    // Q12 — 7 Marks (Architecture Design — IT/OT Segmentation)
    {
      id: 'cs-m01-l05-q12',
      type: 'short_answer',
      points: 7,
      prompt:
        'Design a segmented IT/OT boundary for a manufacturing plant. Explain the role of an Industrial DMZ (IDMZ) and controlled conduits, and why OT controls must account for safety and uptime.',
      placeholder: 'Explain IT/OT separation via Industrial DMZ, controlled conduits, and physical safety/uptime constraints...',
      minLength: 45,
      rubric: {
        requiredConceptGroups: [
          ['dmz', 'idmz', 'industrial dmz', 'conduit', 'segment'],
          ['safety', 'uptime', 'availability', 'ot', 'physical', 'patch'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Place an Industrial DMZ (IDMZ) with strictly controlled conduits between corporate IT and OT/ICS zones so no direct IT-to-PLC traffic is permitted. OT architecture must prioritize physical safety and continuous uptime.',
    },
    // Q13 — 8 Marks (Case Study — SolarWinds SUNBURST)
    {
      id: 'cs-m01-l05-q13',
      type: 'short_answer',
      points: 8,
      prompt:
        'In the 2020 SolarWinds SUNBURST incident, the malicious Orion update carried a valid digital signature. Explain why a valid signature did not guarantee supply-chain integrity and name two post-installation controls.',
      placeholder: 'Explain compromised build process, trojanized signed updates, why signature != provenance, and cite behavioral/DNS/egress/identity monitoring...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['build', 'trojanized', 'signature', 'signed', 'provenance', 'supply-chain', 'supply chain'],
          ['monitor', 'behavior', 'dns', 'egress', 'identity', 'outbound'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Attackers compromised the software build process before signing, producing trojanized yet validly signed updates—proving a valid digital signature does not guarantee supply-chain integrity. Mitigate with post-installation behavioral monitoring, outbound DNS/HTTP egress controls, and identity monitoring.',
    },
    // Q14 — 10 Marks (Integrated Scenario — NovaTech)
    {
      id: 'cs-m01-l05-q14',
      type: 'short_answer',
      points: 10,
      prompt:
        'NovaTech operates a flat corporate network with password-only remote VPN access and no centralized SIEM/EDR logging. Identify the three architectural gaps present in this scenario and propose a layered Zero Trust & Defense-in-Depth remediation plan.',
      placeholder: 'Identify (1) weak remote authentication, (2) flat network, (3) missing centralized monitoring, and propose layered controls (MFA, segmentation, SIEM/EDR, backups)...',
      minLength: 65,
      rubric: {
        requiredConceptGroups: [
          ['remote', 'authentication', 'vpn', 'mfa', 'password'],
          ['flat', 'segment', 'microsegment', 'vlan', 'acl'],
          ['monitoring', 'siem', 'edr', 'log', 'centralized'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'The three scenario gaps are: (1) weak remote authentication (password-only VPN), (2) flat network without segmentation, and (3) missing centralized monitoring. Remediate with phishing-resistant MFA + Zero Trust/ZTNA, tiered network segmentation with dedicated admin zones, centralized SIEM + EDR monitoring, and immutable offline backups as an additional resilience layer.',
    },
  ],
};
