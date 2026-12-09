/**
 * Backend-only assessment definition and grading key for Module 02, Lesson 05.
 * 14 questions totaling exactly 100 points. Pass mark: 60%.
 * NEVER expose `correct`, `correctOrder`, `rubric`, or `explanation`
 * in pre-submission API responses or frontend bundles.
 */

export const M02_L5_ASSESSMENT = {
  lessonId: 'cs-m02-l05',
  courseId: 'cybersecurity',
  moduleId: '02',
  lessonNumber: 5,
  prerequisiteLessonId: 'cs-m02-l04',
  title: 'Module 02 · Lesson 05 Assessment: Firewalls, Segmentation, VPNs, IDS & IPS',
  sourceStatus: 'complete',
  passPercent: 60,
  totalPoints: 100,
  xpReward: 150,
  minutesSpent: 95,
  questions: [
    // Q1 — 5 Marks (MCQ)
    {
      id: 'cs-m02-l05-q1',
      type: 'mcq',
      points: 5,
      prompt:
        'What is the key operational difference between a stateful firewall and a stateless packet filter?',
      options: [
        { id: 'a', label: 'Stateful firewalls track connection state (e.g., NEW, ESTABLISHED), whereas stateless filters evaluate packet attributes without equivalent session tracking' },
        { id: 'b', label: 'Stateless filters decrypt TLS 1.3 automatically while stateful firewalls cannot' },
        { id: 'c', label: 'Stateful firewalls operate only at Layer 1' },
        { id: 'd', label: 'Stateless filters maintain a full TCP state table for every flow' },
      ],
      correct: 'a',
      explanation:
        'Stateful firewalls track active session state, whereas stateless filters evaluate individual packet attributes independently.',
    },
    // Q2 — 5 Marks (MCQ)
    {
      id: 'cs-m02-l05-q2',
      type: 'mcq',
      points: 5,
      prompt:
        'Which statement accurately describes a DMZ and network segmentation?',
      options: [
        { id: 'a', label: 'Creating two VLANs automatically blocks all Layer 3 traffic between them without ACLs or firewalls' },
        { id: 'b', label: 'A DMZ is a security zone enforced by firewall/ACL policy—not merely another IP subnet' },
        { id: 'c', label: 'Segmentation completely eliminates all lateral movement risk' },
        { id: 'd', label: 'VLANs operate at Layer 3 while subnets operate at Layer 2' },
      ],
      correct: 'b',
      explanation:
        'VLANs (L2) and subnets (L3) do not enforce security isolation alone; a DMZ is a policy-enforced security zone, and segmentation reduces rather than eliminates lateral movement.',
    },
    // Q3 — 6 Marks (Diagram Interpretation — IDS/IPS Diagram 5)
    {
      id: 'cs-m02-l05-q3',
      type: 'mcq',
      points: 6,
      prompt:
        'In Diagram 5 (IDS vs. IPS deployment), why can an inline IPS drop malicious packets while a passive IDS on a SPAN/mirror port only alerts?',
      options: [
        { id: 'a', label: 'The passive IDS receives a mirrored copy out-of-band, whereas the inline IPS sits directly in the forwarding path' },
        { id: 'b', label: 'An IDS has no signature engine' },
        { id: 'c', label: 'An IPS operates only on loopback 127.0.0.1' },
        { id: 'd', label: 'SPAN ports automatically block malicious traffic before it reaches the switch' },
      ],
      correct: 'a',
      explanation:
        'A passive IDS inspects a mirrored copy out-of-band and alerts; an inline IPS sits in the traffic path and can block configured threats.',
    },
    // Q4 — 6 Marks (Matching)
    {
      id: 'cs-m02-l05-q4',
      type: 'match',
      points: 6,
      prompt: 'Match each network security technology to its accurate role or characteristic.',
      pairs: [
        {
          id: 'p1',
          left: 'IPsec / WireGuard / TLS VPN',
          correctRight: 'Distinct VPN protocol families protecting transit across untrusted networks',
        },
        {
          id: 'p2',
          left: 'Full-Tunnel VPN',
          correctRight: 'Routes all client traffic through the VPN gateway for centralized inspection',
        },
        {
          id: 'p3',
          left: 'Passive IDS',
          correctRight: 'Monitors mirrored traffic out-of-band and generates investigative alerts',
        },
        {
          id: 'p4',
          left: 'DMZ Security Zone',
          correctRight: 'Hosts public-facing services with strict firewall rules toward internal zones',
        },
      ],
      rightOptions: [
        'Distinct VPN protocol families protecting transit across untrusted networks',
        'Routes all client traffic through the VPN gateway for centralized inspection',
        'Monitors mirrored traffic out-of-band and generates investigative alerts',
        'Hosts public-facing services with strict firewall rules toward internal zones',
      ],
      explanation:
        'IPsec/WireGuard/TLS VPNs are distinct protocols; full-tunnel routes all traffic via the gateway; passive IDS alerts out-of-band; DMZ isolates public services.',
    },
    // Q5 — 6 Marks (Ordering — 1.5 marks per step)
    {
      id: 'cs-m02-l05-q5',
      type: 'order',
      points: 6,
      prompt:
        'Order the first-match firewall evaluation sequence from first (1) to last (4) (1.5 marks per step).',
      items: [
        { id: 's1', label: 'Packet arrives at the firewall interface with its 5-tuple and connection state' },
        { id: 's2', label: 'Firewall evaluates rules sequentially in top-to-bottom order' },
        { id: 's3', label: 'Firewall compares packet attributes against each rule and stops at the first match' },
        { id: 's4', label: 'If no earlier rule matches, the platform-defined default policy applies' },
      ],
      correctOrder: ['s1', 's2', 's3', 's4'],
      explanation:
        'In a first-match model: packet arrives → rules evaluated in order → attribute matching stops at first match → default policy applies if unmatched.',
    },
    // Q6 — 8 Marks (Classification — Multi-Select)
    {
      id: 'cs-m02-l05-q6',
      type: 'multi_select',
      points: 8,
      prompt:
        'Select ALL statements that are technically accurate regarding VPNs, firewalls, and local CLI inspection.',
      options: [
        { id: 'a', label: 'In first-match firewalls, a broad ALLOW rule placed above a specific DENY rule can shadow the DENY rule' },
        { id: 'b', label: 'VPN encryption protects traffic across the tunnel but does not guarantee endpoint health or application security' },
        { id: 'c', label: 'Changing SSH firewall rules on a remote host can lock out administrators' },
        { id: 'd', label: 'IPsec, TLS VPNs, and WireGuard are identical, interchangeable implementations of the same protocol' },
      ],
      correct: ['a', 'b', 'c'],
      explanation:
        'Broad ALLOW rules shadow later DENY rules in first-match systems; VPNs protect transit only; remote SSH rule changes risk lockout. IPsec, TLS VPNs, and WireGuard are distinct protocols.',
    },
    // Q7 — 8 Marks (Firewall Rule Analysis)
    {
      id: 'cs-m02-l05-q7',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'A first-match firewall has Rule 1: `ALLOW TCP 443 from ANY to WebServer`, Rule 2: `DENY TCP 443 from 198.51.100.25 to WebServer`, and Default Policy: `DENY`. Explain what happens to traffic from 198.51.100.25 on TCP 443 and how to fix the rule precedence.',
      rubric: {
        requiredConceptGroups: [
          ['rule 1', 'first-match', 'first match', 'allow'],
          ['shadow', 'never reached', 'precedence', 'order'],
          ['move', 'above', 'before', 'specific'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Rule 1 matches first and shadows Rule 2, so 198.51.100.25 is allowed. Fix by placing the specific DENY rule above the broad ALLOW rule.',
    },
    // Q8 — 8 Marks (Network Segmentation Scenario)
    {
      id: 'cs-m02-l05-q8',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'An organization separates workstations (VLAN 10 / 10.10.10.0/24) and database servers (VLAN 20 / 10.10.20.0/24) on a Layer 3 switch with no ACLs. Explain why this does NOT enforce security isolation, and explain one residual lateral-movement risk even after adding firewall rules.',
      rubric: {
        requiredConceptGroups: [
          ['acl', 'firewall', 'policy', 'route', 'not enforce'],
          ['vlan', 'subnet', 'broadcast'],
          ['residual', 'allowed port', 'credential', 'lateral'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'VLANs/subnets without ACLs or firewall rules still route traffic freely. Even with segmentation, compromised credentials or permitted application ports leave residual lateral-movement paths.',
    },
    // Q9 — 7 Marks (IDS/IPS Scenario)
    {
      id: 'cs-m02-l05-q9',
      type: 'short_answer',
      points: 7,
      minLength: 40,
      prompt:
        'Distinguish a False Positive from a False Negative in an IDS/IPS deployment, and explain why an IDS alert is an investigative lead rather than proof of compromise.',
      rubric: {
        requiredConceptGroups: [
          ['false positive', 'benign', 'alert fatigue'],
          ['false negative', 'missed', 'undetected'],
          ['lead', 'correlate', 'not proof'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'False Positives flag benign traffic; False Negatives miss real attacks. Alerts are leads that require correlation before confirming compromise.',
    },
    // Q10 — 8 Marks (VPN Security Scenario)
    {
      id: 'cs-m02-l05-q10',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'A company enforces a remote-access VPN yet still suffers an internal breach from a remote employee’s infected laptop. Explain why VPN encryption did not stop this, and name three supporting controls.',
      rubric: {
        requiredConceptGroups: [
          ['transit', 'endpoint', 'malware', 'encrypted'],
          ['mfa', 'posture', 'edr', 'least privilege', 'monitoring'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'VPN encryption only protects traffic in transit—not compromised endpoints. Supporting controls include MFA, endpoint posture/EDR checks, least-privilege segmentation, and monitoring.',
    },
    // Q11 — 8 Marks (Log Analysis)
    {
      id: 'cs-m02-l05-q11',
      type: 'log_analysis',
      points: 8,
      prompt:
        'Review this illustrative firewall/NSM log excerpt. What is the most technically sound next step for a SOC analyst?',
      logSnippet: `2026-12-07T14:22:01Z SRC=10.10.10.42 DST=203.0.113.77 DPT=8443 PROTO=TCP ACTION=ALLOW
2026-12-07T14:22:05Z SRC=10.10.10.42 DST=203.0.113.77 DPT=8443 PROTO=TCP BYTES_OUT=18420`,
      options: [
        { id: 'a', label: 'Immediately declare a confirmed ransomware incident based solely on port 8443' },
        { id: 'b', label: 'Treat the unusual outbound port as an indicator and correlate with endpoint/EDR process, DNS, proxy, and identity logs' },
        { id: 'c', label: 'Ignore the log because ACTION=ALLOW means the traffic is guaranteed safe' },
        { id: 'd', label: 'Delete the firewall allow rule on production without checking what service uses 8443' },
      ],
      correct: 'b',
      explanation:
        'An unusual outbound port is an investigative indicator, not proof of compromise; correlate endpoint/EDR, DNS, proxy, and identity logs.',
    },
    // Q12 — 7 Marks (Defensive Architecture)
    {
      id: 'cs-m02-l05-q12',
      type: 'short_answer',
      points: 7,
      minLength: 40,
      prompt:
        'Propose a secure network architecture for a public web application backed by an internal database, specifying security zones (DMZ vs. internal/DB), firewall placement, and encrypted remote admin access.',
      rubric: {
        requiredConceptGroups: [
          ['dmz', 'web'],
          ['internal', 'database', 'db', 'restrict'],
          ['firewall', 'vpn', 'mfa', 'ssh'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Place the web tier in a DMZ, isolate the database in an internal/restricted zone behind firewall rules allowing only necessary app-to-DB ports, and require MFA + VPN/bastion for admin access.',
    },
    // Q13 — 8 Marks (Troubleshooting Scenario)
    {
      id: 'cs-m02-l05-q13',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'After a lab firewall update, a web server is unreachable and return traffic is dropping. Explain how to troubleshoot using rule order, default policy, and stateful connection tracking—plus why remote SSH rule edits require caution.',
      rubric: {
        requiredConceptGroups: [
          ['rule order', 'shadow', 'numbered'],
          ['default policy', 'stateful', 'established', 'return'],
          ['ssh', 'lockout', 'remote'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Check rule order for shadowing, verify default policy, confirm stateful tracking permits ESTABLISHED return traffic, and verify SSH allow rules first to avoid remote lockout.',
    },
    // Q14 — 10 Marks (Integrated SOC Investigation)
    {
      id: 'cs-m02-l05-q14',
      type: 'short_answer',
      points: 10,
      minLength: 50,
      prompt:
        'Integrated SOC Scenario: An IDS flags repeated outbound connections on a non-standard port from a VPN-connected host, followed by internal SMB attempts across subnets. Outline your investigation distinguishing observations, indicators, hypotheses, and confirmed findings across network, endpoint, and identity sources.',
      rubric: {
        requiredConceptGroups: [
          ['observation', 'indicator', 'hypothesis', 'finding'],
          ['network', 'ids', 'firewall', 'smb', 'lateral'],
          ['endpoint', 'edr', 'process', 'identity', 'vpn', 'mfa'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Separate raw IDS/firewall observations and indicators from hypotheses, correlate VPN/identity logs and EDR process telemetry with lateral SMB attempts, and confirm findings before containment.',
    },
  ],
};
