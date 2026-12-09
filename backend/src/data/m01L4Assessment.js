/**
 * Backend-only assessment definition and grading key for Module 01, Lesson 04.
 * 14 questions totaling exactly 100 marks. Pass mark: 60%.
 * At most 2 basic MCQs (Q1, Q2).
 * NEVER expose `correct`, `correctOrder`, `rubric`, or `explanation`
 * in pre-submission API responses or frontend bundles.
 */

export const M01_L4_ASSESSMENT = {
  lessonId: 'cs-m01-l04',
  courseId: 'cybersecurity',
  moduleId: '01',
  lessonNumber: 4,
  prerequisiteLessonId: 'cs-m01-l03',
  title: 'Module 01 · Lesson 04 Assessment: Cybersecurity Kill Chain & Attack Lifecycle',
  sourceStatus: 'complete',
  passPercent: 60,
  totalPoints: 100,
  xpReward: 150,
  minutesSpent: 100,
  questions: [
    // Q1 — 5 Marks (MCQ)
    {
      id: 'cs-m01-l04-q1',
      type: 'mcq',
      points: 5,
      prompt:
        'In the Lockheed Martin Cyber Kill Chain, during which phase does an adversary pair a vulnerability exploit with a deliverable payload before transmission?',
      options: [
        { id: 'a', label: 'Reconnaissance' },
        { id: 'b', label: 'Weaponization' },
        { id: 'c', label: 'Installation' },
        { id: 'd', label: 'Actions on Objectives' },
      ],
      correct: 'b',
      explanation:
        'Weaponization pairs an exploit with a deliverable payload (e.g., an archive or document) prior to Delivery.',
    },
    // Q2 — 5 Marks (MCQ)
    {
      id: 'cs-m01-l04-q2',
      type: 'mcq',
      points: 5,
      prompt:
        'In MITRE ATT&CK, what does a Tactic represent compared to a Technique?',
      options: [
        { id: 'a', label: 'A Tactic is the adversary’s technical goal (the "why"), while a Technique is how that goal is achieved' },
        { id: 'b', label: 'A Tactic is a specific CVE identifier, while a Technique is a firewall rule' },
        { id: 'c', label: 'A Tactic maps strictly one-to-one with a single Kill Chain phase' },
        { id: 'd', label: 'A Tactic only applies to post-incident forensics' },
      ],
      correct: 'a',
      explanation:
        'In MITRE ATT&CK, Tactics describe the adversary’s tactical objective ("why"), whereas Techniques describe the specific methods ("how")—and techniques do not map 1:1 to Kill Chain phases.',
    },
    // Q3 — 6 Marks (Diagram Identification)
    {
      id: 'cs-m01-l04-q3',
      type: 'short_answer',
      points: 6,
      prompt:
        'Inspect the 7-phase Cyber Kill Chain diagram below. Provide the full canonical names for Phase X and Phase Y.',
      diagramSvg: `<svg viewBox="0 0 660 115" style="width:100%;max-width:640px;height:auto;display:block;margin:0 auto" xmlns="http://www.w3.org/2000/svg">
  <rect width="660" height="115" rx="10" fill="#0d1322" stroke="#334155"/>
  <rect x="10" y="34" width="80" height="46" rx="6" fill="#11192c" stroke="#22d3ee"/>
  <text x="50" y="61" text-anchor="middle" fill="#67e8f9" font-size="9" font-weight="700">1. Recon</text>
  <rect x="98" y="34" width="82" height="46" rx="6" fill="#11192c" stroke="#22d3ee"/>
  <text x="139" y="61" text-anchor="middle" fill="#67e8f9" font-size="9" font-weight="700">2. Weaponize</text>
  <rect x="188" y="34" width="80" height="46" rx="6" fill="#11192c" stroke="#22d3ee"/>
  <text x="228" y="61" text-anchor="middle" fill="#67e8f9" font-size="9" font-weight="700">3. Delivery</text>
  <rect x="276" y="34" width="82" height="46" rx="6" fill="#11192c" stroke="#f59e0b"/>
  <text x="317" y="61" text-anchor="middle" fill="#fcd34d" font-size="9" font-weight="700">4. Exploit</text>
  <rect x="366" y="34" width="80" height="46" rx="6" fill="#11192c" stroke="#10b981"/>
  <text x="406" y="61" text-anchor="middle" fill="#6ee7b7" font-size="9" font-weight="700">5. Install</text>
  <rect x="454" y="34" width="94" height="46" rx="6" fill="#11192c" stroke="#fb7185" stroke-width="2"/>
  <text x="501" y="61" text-anchor="middle" fill="#fda4af" font-size="10" font-weight="800">6. [Phase X]</text>
  <rect x="556" y="34" width="94" height="46" rx="6" fill="#11192c" stroke="#fb7185" stroke-width="2"/>
  <text x="603" y="61" text-anchor="middle" fill="#fda4af" font-size="10" font-weight="800">7. [Phase Y]</text>
</svg>`,
      placeholder: 'Enter the full canonical names for Phase X and Phase Y...',
      minLength: 25,
      rubric: {
        requiredConceptGroups: [
          ['command and control', 'command & control'],
          ['actions on objectives'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Phase 6 is Command and Control, and Phase 7 is Actions on Objectives.',
    },
    // Q4 — 6 Marks (Matching — corrected Installation definition)
    {
      id: 'cs-m01-l04-q4',
      type: 'match',
      points: 6,
      prompt: 'Match each Cyber Kill Chain phase to its accurate technical definition:',
      pairs: [
        { id: 'kc1', left: 'Reconnaissance', correctRight: 'Gathering intelligence on target domains, staff, and exposed services' },
        { id: 'kc2', left: 'Delivery', correctRight: 'Transmitting the weaponized payload or lure to the target environment' },
        { id: 'kc3', left: 'Exploitation', correctRight: 'Triggering a vulnerability to execute unauthorized code' },
        { id: 'kc4', left: 'Installation', correctRight: 'Installing a malicious component on the target system (persistence may be one possible outcome)' },
      ],
      rightOptions: [
        'Installing a malicious component on the target system (persistence may be one possible outcome)',
        'Gathering intelligence on target domains, staff, and exposed services',
        'Triggering a vulnerability to execute unauthorized code',
        'Transmitting the weaponized payload or lure to the target environment',
      ],
      explanation:
        'Installation refers to installing a malicious component on the target system; persistence may be one possible outcome rather than the sole definition.',
    },
    // Q5 — 6 Marks (Ordering — 7 Kill Chain Phases)
    {
      id: 'cs-m01-l04-q5',
      type: 'order',
      points: 6,
      prompt:
        'Arrange all 7 Cyber Kill Chain phases in canonical order from Phase 1 (top) to Phase 7 (bottom):',
      items: [
        { id: 'c2', label: 'Command and Control' },
        { id: 'deliv', label: 'Delivery' },
        { id: 'install', label: 'Installation' },
        { id: 'recon', label: 'Reconnaissance' },
        { id: 'actions', label: 'Actions on Objectives' },
        { id: 'exploit', label: 'Exploitation' },
        { id: 'weapon', label: 'Weaponization' },
      ],
      correctOrder: ['recon', 'weapon', 'deliv', 'exploit', 'install', 'c2', 'actions'],
      explanation:
        'Canonical sequence: Reconnaissance → Weaponization → Delivery → Exploitation → Installation → Command and Control → Actions on Objectives.',
    },
    // Q6 — 8 Marks (IoC vs IoA Classification)
    {
      id: 'cs-m01-l04-q6',
      type: 'short_answer',
      points: 8,
      prompt:
        'Compare Indicators of Compromise (IoCs) and Indicators of Attack (IoAs). Classify (a) a known malicious SHA-256 hash observed during an active intrusion and (b) winword.exe spawning powershell.exe, and explain why an impossible-travel alert is not automatic proof of compromise.',
      placeholder: 'Distinguish static IoCs vs behavioral IoAs, classify (a) and (b), and explain impossible-travel caveats...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['ioc', 'static', 'hash', 'active'],
          ['ioa', 'behavioral', 'behavior', 'winword.exe', 'powershell.exe'],
          ['impossible', 'suspicious', 'vpn', 'false positive', 'signal', 'confirm', 'anomaly'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Static IoCs (like a SHA-256 hash) can be detected during an active intrusion as well as post-incident. Behavioral IoAs (like winword.exe spawning powershell.exe) detect attacker behavior, though anomalies alone do not prove malicious intent and IoAs are not impossible to evade. Impossible-travel alerts are suspicious signals requiring verification (e.g., VPNs/mobile roaming), not confirmed compromise.',
    },
    // Q7 — 8 Marks (ATT&CK Mapping — T1078)
    {
      id: 'cs-m01-l04-q7',
      type: 'short_answer',
      points: 8,
      prompt:
        'An attacker uses valid stolen VPN credentials (MITRE ATT&CK T1078 — Valid Accounts) to log in after hours, blend in with normal traffic, and access restricted admin shares. Name at least TWO applicable ATT&CK tactics for T1078 in this context and explain why.',
      placeholder: 'Identify applicable ATT&CK tactics (Initial Access, Persistence, Privilege Escalation, Defense Evasion) and explain...',
      minLength: 45,
      rubric: {
        requiredConceptGroups: [
          ['initial access', 'persistence', 'privilege escalation', 'defense evasion'],
          ['t1078', 'valid accounts', 'vpn', 'credential', 'blend', 'admin'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'T1078 (Valid Accounts) can span Initial Access (logging into the VPN), Persistence (retaining access via valid credentials), Privilege Escalation (using higher-privileged accounts), and Defense Evasion (blending in with legitimate user activity).',
    },
    // Q8 — 8 Marks (Timeline Reconstruction & Evidence-Based Reasoning)
    {
      id: 'cs-m01-l04-q8',
      type: 'short_answer',
      points: 8,
      prompt:
        'Reconstruct this UTC event log in chronological order and give a provisional assessment without over-claiming: (1) 02:14 UTC: DNS query to cdn-sync.test; (2) 02:10 UTC: HTTP GET /setup.ps1; (3) 02:20 UTC: 450 MB outbound HTTPS transfer. Explain what remains unconfirmed.',
      placeholder: 'Order chronologically (02:10 → 02:14 → 02:20) and explain why download != exploitation, DNS != C2, and large transfer != confirmed exfiltration...',
      minLength: 55,
      rubric: {
        requiredConceptGroups: [
          ['02:10', '02:14', '02:20'],
          ['provisional', 'unconfirmed', 'potential', 'does not prove', 'not confirm', 'evidence'],
          ['exploitation', 'c2', 'exfiltration', 'dns', 'transfer', 'script'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Chronological order: 02:10 UTC (GET /setup.ps1) → 02:14 UTC (DNS query) → 02:20 UTC (450 MB HTTPS transfer). Evidence limitations: a script download does not prove successful exploitation, a DNS query alone does not confirm C2, and a large outbound transfer alone does not confirm malicious exfiltration without payload/process correlation.',
    },
    // Q9 — 7 Marks (Detection & Disruption)
    {
      id: 'cs-m01-l04-q9',
      type: 'short_answer',
      points: 7,
      prompt:
        'Explain the specific defensive role—and limitation—of: (a) WAF rate limiting, (b) YARA/SIGMA rules, (c) MFA, and (d) SPF/DKIM/DMARC.',
      placeholder: 'Explain each control’s true role (app protection, detection readiness, identity defense, email auth) and why none is a silver bullet...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['waf', 'application', 'rate'],
          ['yara', 'sigma', 'detection', 'prevent'],
          ['mfa', 'patching', 'identity', 'software'],
          ['spf', 'dkim', 'dmarc', 'email', 'phishing'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'WAF rate limiting is primarily an application protection control (not universal recon detection); YARA/SIGMA improve detection readiness (they do not prevent weaponization); MFA reduces identity compromise (does not replace software patching); SPF/DKIM/DMARC authenticate email senders (do not guarantee phishing prevention).',
    },
    // Q10 — 8 Marks (SOC Investigation)
    {
      id: 'cs-m01-l04-q10',
      type: 'short_answer',
      points: 8,
      prompt:
        'A SOC detects an external exploit against a public web app (T1190), creation of /var/www/html/shell.jsp (T1505.003), and outbound HTTPS beacons to an unknown IP (T1071). Explain how to correlate these findings and what additional evidence is needed to confirm C2 vs. benign traffic.',
      placeholder: 'Correlate T1190 → T1505.003 → potential T1071 C2, and list process/proxy/pcap evidence needed...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['t1190', 't1505.003', 'web shell', 'exploit'],
          ['t1071', 'potential', 'c2', 'investigate', 'confirm'],
          ['log', 'process', 'network', 'proxy', 'packet', 'telemetry', 'edr'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Correlate the public app exploit (T1190) with web shell deployment (T1505.003) and treat outbound HTTPS as potential C2 (T1071) requiring investigation—correlating web server process trees, EDR telemetry, proxy/firewall logs, and payload inspection before confirming active C2.',
    },
    // Q11 — 8 Marks (Incident Response — Parallel Containment & Evidence)
    {
      id: 'cs-m01-l04-q11',
      type: 'short_answer',
      points: 8,
      prompt:
        'During an active lateral-movement incident, should analysts delay urgent containment until every forensic artifact is collected? Explain how containment and evidence preservation operate in parallel and list four concrete response actions.',
      placeholder: 'Explain parallel containment + evidence preservation, isolate hosts, revoke accounts, block egress, preserve logs/timestamps/chain of custody...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['parallel', 'delay', 'urgent', 'simultaneous', 'both'],
          ['isolate', 'account', 'session', 'egress', 'block', 'restrict'],
          ['log', 'volatile', 'memory', 'timestamp', 'chain of custody', 'integrity', 'preserve'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Containment and evidence preservation should happen in parallel—analysts must not delay urgent containment while collecting every artifact. Actions: isolate affected hosts, restrict compromised accounts/sessions, block unauthorized egress, preserve relevant logs and volatile evidence where feasible, and record timestamps/actions to maintain chain of custody.',
    },
    // Q12 — 7 Marks (Defensive Control Selection)
    {
      id: 'cs-m01-l04-q12',
      type: 'short_answer',
      points: 7,
      prompt:
        'Explain why the 4 defensive groups (Prevent, Detect, Contain/Eradicate, Recover) summarize the 7 Kill Chain phases, and why PowerShell execution (T1059.001) should not be automatically classified as Exploitation.',
      placeholder: 'Explain the 4-group summary vs 7 phases and why T1059.001 is execution behavior depending on context...',
      minLength: 45,
      rubric: {
        requiredConceptGroups: [
          ['summarize', 'four', 'seven', 'kill chain', 'phase', 'group'],
          ['t1059.001', 'powershell', 'execution', 'exploitation', 'context'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'The four defensive groups summarize defensive capabilities across the seven Kill Chain phases rather than acting as seven rigid phase-by-phase barriers. PowerShell (T1059.001) is an execution behavior (which can occur after exploitation, via valid credentials, or legitimately) and must not be automatically labeled exploitation.',
    },
    // Q13 — 8 Marks (SolarWinds Case Study)
    {
      id: 'cs-m01-l04-q13',
      type: 'short_answer',
      points: 8,
      prompt:
        'Analyze the SolarWinds Orion (2020) incident: explain how the SUNBURST backdoor entered environments, how it communicated, and two controls (supply-chain and post-installation) that reduce such risks.',
      placeholder: 'Explain trusted update compromise, SUNBURST, DNS/HTTP C2, supply-chain security, and post-installation behavioral monitoring...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['update', 'supply chain', 'supply-chain', 'trusted', 'sunburst', 'build'],
          ['dns', 'http', 'c2', 'beacon', 'communication'],
          ['monitor', 'behavior', 'behavioral', 'egress', 'segment', 'integrity', 'sbom'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Attackers compromised the trusted SolarWinds Orion software build/update pipeline to distribute the SUNBURST backdoor, which used stealthy DNS/HTTP communications. Controls include software supply-chain security (build integrity/signing verification) and post-installation behavioral/egress monitoring.',
    },
    // Q14 — 10 Marks (Integrated Target & Colonial Pipeline Case Study)
    {
      id: 'cs-m01-l04-q14',
      type: 'short_answer',
      points: 10,
      prompt:
        'Compare the Target (2013) and Colonial Pipeline (2021) breaches: (a) How did attackers gain initial access and move/impact each organization? (b) Identify the primary CIA impact for each (without overstating OT compromise at Colonial Pipeline); (c) Recommend two preventive controls.',
      placeholder: 'Compare Target (3rd-party vendor, lateral movement to POS, Confidentiality/payment cards) vs Colonial Pipeline (legacy VPN without MFA, IT ransomware, proactive OT shutdown, Availability)...',
      minLength: 65,
      rubric: {
        requiredConceptGroups: [
          ['target', 'vendor', 'third-party', 'third party', 'pos', 'lateral', 'confidentiality', 'payment'],
          ['colonial', 'vpn', 'mfa', 'ransomware', 'availability', 'shutdown', 'continuity'],
          ['segment', 'mfa', 'access', 'backup', 'least privilege', 'patch'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Target involved compromised third-party vendor access, lateral movement into the POS environment, and payment-card data exposure (primarily Confidentiality impact). Colonial Pipeline involved compromised legacy VPN credentials lacking MFA, ransomware impacting corporate IT, and a proactive operational shutdown due to IT/OT risk concerns (primarily Availability and business continuity impact; OT itself was not confirmed compromised). Controls: network segmentation, strict third-party access controls, MFA on all remote access, and tested offline backups.',
    },
  ],
};
