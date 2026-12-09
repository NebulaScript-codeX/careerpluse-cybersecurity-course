/**
 * Backend-only assessment definition and grading key for Module 01, Lesson 03.
 * 14 questions totaling exactly 100 points. Pass mark: 60%.
 * At most 4 basic MCQ/multi-select/true-false questions combined (Q1 and Q2 = 2 total).
 * NEVER expose `correct`, `correctOrder`, `rubric`, or `explanation`
 * in pre-submission API responses or frontend bundles.
 */

export const M01_L3_ASSESSMENT = {
  lessonId: 'cs-m01-l03',
  courseId: 'cybersecurity',
  moduleId: '01',
  lessonNumber: 3,
  prerequisiteLessonId: 'cs-m01-l02',
  title: 'Module 01 · Lesson 03 Assessment: Threats, Vulnerabilities, Exploits & Risk',
  sourceStatus: 'complete',
  passPercent: 60,
  totalPoints: 100,
  xpReward: 150,
  minutesSpent: 100,
  questions: [
    // Q1 — 5 Marks (MCQ 1/4)
    {
      id: 'cs-m01-l03-q1',
      type: 'mcq',
      points: 5,
      prompt:
        'A security team discovers that an internet-facing web server is running an outdated version of an image-processing library known to allow remote code execution when parsing crafted image files. No unauthorized access has occurred yet. Which term best describes the outdated library flaw itself?',
      options: [
        { id: 'a', label: 'Threat actor' },
        { id: 'b', label: 'Vulnerability' },
        { id: 'c', label: 'Payload' },
        { id: 'd', label: 'Residual risk' },
      ],
      correct: 'b',
      explanation:
        'The flaw in the outdated library is a Vulnerability—a weakness that could be exploited by a threat actor.',
    },
    // Q2 — 5 Marks (MCQ 2/4)
    {
      id: 'cs-m01-l03-q2',
      type: 'mcq',
      points: 5,
      prompt:
        'An automated scanning script sweeps millions of random IPv4 addresses looking for exposed servers running default administrator credentials so it can install cryptocurrency mining software. Which threat actor category best fits this behavior?',
      options: [
        { id: 'a', label: 'Negligent insider' },
        { id: 'b', label: 'Nation-state espionage unit' },
        { id: 'c', label: 'Opportunistic attacker' },
        { id: 'd', label: 'Ideological hacktivist' },
      ],
      correct: 'c',
      explanation:
        'Mass scanning for any exposed default-credential target to deploy cryptominers is classic opportunistic attacker behavior.',
    },
    // Q3 — 6 Marks (Diagram Identification)
    {
      id: 'cs-m01-l03-q3',
      type: 'short_answer',
      points: 6,
      prompt:
        'Inspect the Vulnerability Management Lifecycle diagram below. Identify Stage X and Stage Y.',
      diagramSvg: `<svg viewBox="0 0 660 115" style="width:100%;max-width:640px;height:auto;display:block;margin:0 auto" xmlns="http://www.w3.org/2000/svg">
  <rect width="660" height="115" rx="10" fill="#0d1322" stroke="#334155"/>
  <rect x="12" y="34" width="95" height="46" rx="6" fill="#11192c" stroke="#22d3ee"/>
  <text x="59" y="54" text-anchor="middle" fill="#67e8f9" font-size="9.5" font-weight="700">1. Asset</text>
  <text x="59" y="68" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Discovery</text>
  <line x1="107" y1="57" x2="122" y2="57" stroke="#64748b" stroke-width="1.8"/>
  <rect x="122" y="34" width="98" height="46" rx="6" fill="#11192c" stroke="#22d3ee"/>
  <text x="171" y="54" text-anchor="middle" fill="#67e8f9" font-size="9.5" font-weight="700">2. Vuln</text>
  <text x="171" y="68" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Identification</text>
  <line x1="220" y1="57" x2="235" y2="57" stroke="#64748b" stroke-width="1.8"/>
  <rect x="235" y="34" width="95" height="46" rx="6" fill="#11192c" stroke="#f59e0b" stroke-width="2"/>
  <text x="282" y="61" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="800">[Stage X]</text>
  <line x1="330" y1="57" x2="345" y2="57" stroke="#64748b" stroke-width="1.8"/>
  <rect x="345" y="34" width="95" height="46" rx="6" fill="#11192c" stroke="#10b981"/>
  <text x="392" y="61" text-anchor="middle" fill="#6ee7b7" font-size="9.5" font-weight="700">4. Remediation</text>
  <line x1="440" y1="57" x2="455" y2="57" stroke="#64748b" stroke-width="1.8"/>
  <rect x="455" y="34" width="95" height="46" rx="6" fill="#11192c" stroke="#f59e0b" stroke-width="2"/>
  <text x="502" y="61" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="800">[Stage Y]</text>
  <line x1="550" y1="57" x2="565" y2="57" stroke="#64748b" stroke-width="1.8"/>
  <rect x="565" y="34" width="83" height="46" rx="6" fill="#11192c" stroke="#22d3ee"/>
  <text x="606" y="54" text-anchor="middle" fill="#67e8f9" font-size="9.5" font-weight="700">6. Contin.</text>
  <text x="606" y="68" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Monitoring</text>
</svg>`,
      placeholder: 'State Stage X and Stage Y...',
      minLength: 20,
      rubric: {
        requiredConceptGroups: [
          ['risk assessment', 'prioritization', 'prioritize', 'triage', 'assess'],
          ['verification', 'verify', 'patch verification', 'retest', 'rescan', 'confirm'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Stage X is Risk Assessment / Prioritization (evaluating likelihood, impact, EPSS/KEV before patching). Stage Y is Verification / Patch Verification (re-scanning and confirming the fix before moving to continuous monitoring).',
    },
    // Q4 — 6 Marks (Matching)
    {
      id: 'cs-m01-l03-q4',
      type: 'match',
      points: 6,
      prompt: 'Match each vulnerability intelligence identifier or catalog to its exact role:',
      pairs: [
        { id: 'c1', left: '1. CVE', correctRight: 'Specific vulnerability identifier' },
        { id: 'c2', left: '2. CWE', correctRight: 'Weakness classification catalog' },
        { id: 'c3', left: '3. CPE', correctRight: 'Machine-readable product/platform naming format' },
        { id: 'c4', left: '4. CISA KEV', correctRight: 'Catalog of vulnerabilities with evidence of exploitation in the wild' },
      ],
      rightOptions: [
        'Machine-readable product/platform naming format',
        'Catalog of vulnerabilities with evidence of exploitation in the wild',
        'Specific vulnerability identifier',
        'Weakness classification catalog',
      ],
      explanation:
        'CVE = specific vulnerability ID; CWE = weakness classification; CPE = product/platform naming; CISA KEV = catalog of vulnerabilities with confirmed exploitation in the wild.',
    },
    // Q5 — 6 Marks (Ordering)
    {
      id: 'cs-m01-l03-q5',
      type: 'order',
      points: 6,
      prompt:
        'Arrange these 4 stages of the simplified conceptual exploit lifecycle from first (1) to last (4) (note: this is a simplified conceptual model, not a universal sequence for every attack):',
      items: [
        { id: 'payload', label: 'Payload Execution' },
        { id: 'delivery', label: 'Delivery' },
        { id: 'recon', label: 'Reconnaissance' },
        { id: 'exploit', label: 'Exploitation' },
      ],
      correctOrder: ['recon', 'delivery', 'exploit', 'payload'],
      explanation:
        'The simplified conceptual sequence is Reconnaissance → Delivery → Exploitation → Payload Execution.',
    },
    // Q6 — 8 Marks (Classification)
    {
      id: 'cs-m01-l03-q6',
      type: 'short_answer',
      points: 8,
      prompt:
        'Scenario: A cloud storage bucket containing customer passport scans was deployed with public anonymous read permissions enabled. An external data broker discovered the bucket URL and downloaded the files. Identify: (a) Threat actor, (b) Vulnerability category, (c) Attack vector/action, and (d) Primary CIA property impacted.',
      placeholder: 'Identify (a) threat actor, (b) vulnerability category, (c) attack vector/action, (d) primary CIA property...',
      minLength: 45,
      rubric: {
        requiredConceptGroups: [
          ['data broker', 'external', 'opportunistic', 'collector'],
          ['misconfiguration', 'public', 'permission', 'access control'],
          ['unauthenticated', 'download', 'bucket url', 'public read', 'http'],
          ['confidentiality'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        '(a) External data broker / opportunistic collector, (b) Security misconfiguration, (c) Unauthenticated access/download via exposed cloud storage URL, (d) Confidentiality.',
    },
    // Q7 — 8 Marks (Risk Calculation — Inherent & Residual)
    {
      id: 'cs-m01-l03-q7',
      type: 'short_answer',
      points: 8,
      prompt:
        'An HR portal has Initial Likelihood = 4 and Initial Impact = 4. After MFA and network access controls, Likelihood = 1 and Impact = 4. Using the illustrative scale (1–4 Low, 5–9 Medium, 10–14 High, 15–25 Critical), calculate: (a) Inherent risk, (b) Residual risk, and (c) Why impact remains unchanged.',
      placeholder: 'Calculate (a) inherent risk, (b) residual risk, and (c) explain why impact stays 4...',
      minLength: 40,
      rubric: {
        requiredConceptGroups: [
          ['16', 'critical'],
          ['4', 'low'],
          ['sensitivity', 'consequence', 'mfa', 'likelihood', 'impact', 'unchanged', 'business'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        '(a) Inherent risk = 4 × 4 = 16 (Critical). (b) Residual risk = 1 × 4 = 4 (Low). (c) Impact remains 4 because it depends on data sensitivity and business consequences if compromised, whereas MFA/network controls reduce likelihood.',
    },
    // Q8 — 8 Marks (SLE / ALE Calculation)
    {
      id: 'cs-m01-l03-q8',
      type: 'short_answer',
      points: 8,
      prompt:
        'Given Asset Value = $600,000, Exposure Factor = 0.25, and Annual Rate of Occurrence (ARO) = 2.0, calculate both SLE (Single Loss Expectancy) and ALE (Annualized Loss Expectancy).',
      placeholder: 'Show SLE = ... and ALE = ...',
      minLength: 20,
      rubric: {
        requiredConceptGroups: [
          ['150000', '150,000'],
          ['300000', '300,000'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'SLE = Asset Value × Exposure Factor = $600,000 × 0.25 = $150,000. ALE = SLE × ARO = $150,000 × 2.0 = $300,000 annually.',
    },
    // Q9 — 7 Marks (CVSS Interpretation)
    {
      id: 'cs-m01-l03-q9',
      type: 'short_answer',
      points: 7,
      prompt:
        'A CVSS v3.1 advisory lists: CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H (Base Score = 9.8). Explain: (a) Why the technical severity is high, and (b) Two operational context factors that CVSS Base Score alone does not reveal.',
      placeholder: 'Explain (a) vector metrics and (b) two missing operational context factors...',
      minLength: 45,
      rubric: {
        requiredConceptGroups: [
          ['network', 'low complexity', 'no privileges', 'no user interaction', 'high'],
          ['epss', 'exploitation', 'kev', 'asset', 'business', 'compensating', 'exposure', 'environment', 'context'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        '(a) It is network-reachable (AV:N), low complexity (AC:L), requires no privileges (PR:N) or user interaction (UI:N), and causes High C/I/A impact. (b) CVSS Base Score does not reveal active exploitation likelihood (EPSS/KEV) or asset/business/compensating-control context.',
    },
    // Q10 — 8 Marks (EPSS Prioritization)
    {
      id: 'cs-m01-l03-q10',
      type: 'short_answer',
      points: 8,
      prompt:
        'Compare two internet-facing server vulnerabilities: Alpha (CVSS 9.4, EPSS 0.01, no public exploit code) vs. Beta (CVSS 7.8, EPSS 0.89, exploitation observed in the wild). Which should be prioritized first and why?',
      placeholder: 'State which vulnerability to prioritize first and explain why...',
      minLength: 35,
      rubric: {
        requiredConceptGroups: [
          ['beta'],
          ['epss', '0.89', 'wild', 'exploitation', 'probability', 'active', 'observed'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Prioritize Beta first: despite a slightly lower CVSS Base Score (7.8 vs 9.4), Beta has an 89% 30-day exploitation probability (EPSS 0.89) and confirmed exploitation in the wild on an internet-facing host.',
    },
    // Q11 — 8 Marks (KEV Decision-Making)
    {
      id: 'cs-m01-l03-q11',
      type: 'short_answer',
      points: 8,
      prompt:
        'An edge VPN appliance vulnerability is added to CISA KEV, and the vendor patch requires a 48-hour testing window. Explain: (a) What KEV inclusion signifies, (b) Immediate compensating controls, and (c) Monitoring and investigation actions.',
      placeholder: 'Address KEV meaning, compensating controls, and monitoring/hunting actions...',
      minLength: 45,
      rubric: {
        requiredConceptGroups: [
          ['exploitation', 'wild', 'evidence', 'confirmed'],
          ['restrict', 'management', 'mfa', 'access control', 'acl', 'firewall', 'isolate', 'compensating'],
          ['log', 'hunt', 'monitor', 'ioc', 'compromise', 'vpn'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'KEV inclusion signifies confirmed evidence of exploitation in the wild. While testing the patch, apply compensating controls (restrict management interfaces, enforce access controls and MFA), review VPN logs, and hunt for compromise indicators.',
    },
    // Q12 — 7 Marks (Risk Treatment)
    {
      id: 'cs-m01-l03-q12',
      type: 'short_answer',
      points: 7,
      prompt:
        'A legacy server uses TLS 1.0, cannot be upgraded, and is used by fewer than 0.1% of partners. Recommend Avoid, Mitigate, Transfer, or Accept, and explain why Transfer alone is insufficient.',
      placeholder: 'Recommend the risk treatment strategy and explain why Transfer alone fails...',
      minLength: 40,
      rubric: {
        requiredConceptGroups: [
          ['avoid', 'decommission', 'retire', 'migrate', 'remove'],
          ['transfer', 'insurance', 'regulatory', 'reputation', 'technical', 'exposure', 'prevent'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Recommend Avoid by decommissioning the legacy server and migrating the <0.1% of partners to supported protocols (removing this server’s exposure, though not every organizational risk). Transfer (e.g., cyber insurance) does not stop technical exploitation, data loss, or regulatory/reputational harm.',
    },
    // Q13 — 8 Marks (SOC Scenario Analysis — Log4Shell vs Python/Django)
    {
      id: 'cs-m01-l03-q13',
      type: 'short_answer',
      points: 8,
      prompt:
        'A WAF detects Log4Shell-style ${jndi:...} payloads targeting a public server. Asset inventory reports Python/Django (not Java), and no unexpected outbound connections are observed. Assess compromise likelihood, classify the alert, and document the investigation steps.',
      placeholder: 'Explain inventory/dependency checks, WAF block vs alert verification, log inspection, and why no outbound callback does not prove immunity...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['inventory', 'dependency', 'dependencies', 'java', 'log4j', 'shared', 'verify'],
          ['waf', 'block', 'alert', 'log'],
          ['outbound', 'callback', 'conclude', 'immune', 'evidence'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Do not assume Python/Django is automatically immune: verify the complete dependency and infrastructure inventory (including reverse proxies, sidecars, or shared Java components), check whether the WAF blocked or only alerted, inspect application/WAF/network logs, and do not conclude no compromise occurred solely from missing outbound callbacks.',
    },
    // Q14 — 10 Marks (Integrated WannaCry Case Study)
    {
      id: 'cs-m01-l03-q14',
      type: 'short_answer',
      points: 10,
      prompt:
        'Analyze WannaCry (May 2017): (a) Identify the underlying vulnerability, bulletin, exploit name, and propagation mechanism; (b) Explain primary CIA impacts; and (c) Recommend three preventive controls.',
      placeholder: 'Cover CVE-2017-0144, MS17-010, EternalBlue, SMBv1 worm propagation, CIA impacts, and 3 preventive controls...',
      minLength: 60,
      rubric: {
        requiredConceptGroups: [
          ['smbv1', 'smb', 'cve-2017-0144', 'ms17-010', 'eternalblue'],
          ['worm', 'propagation', 'no user interaction', 'network'],
          ['availability', 'integrity'],
          ['patch', 'segment', 'backup', 'immutable', 'offline', 'disable smbv1'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'WannaCry exploited a Windows SMBv1 vulnerability (CVE-2017-0144, addressed in bulletin MS17-010) using the EternalBlue exploit for worm-like network propagation without user interaction. It primarily impacted Availability and Integrity. Preventive controls: timely patching, disabling SMBv1 + network segmentation, and tested offline/immutable backups.',
    },
  ],
};
