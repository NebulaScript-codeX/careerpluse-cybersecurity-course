import {
  Shield,
  Layers,
  Lock,
  KeyRound,
  Network,
  Sliders,
  Activity,
  Building2,
  Target,
} from 'lucide-react';

export const M01_L5_SLIDES = [
  {
    id: 1,
    eyebrow: 'Slide 01 · Layered Defense',
    title: 'Understanding Defense-in-Depth',
    subtitle:
      'Complementary security layers reduce risk when any single safeguard fails.',
    badge: 'Defense-in-Depth',
    icon: Shield,
    narration:
      'A firewall-only environment leaves internal resources exposed to lateral movement when internal access controls and segmentation are absent. Layered controls should be complementary, though they do not have to be completely independent.',
    keyPoints: [
      'Perimeter-only defense fails once an attacker enters via phishing or an exposed app',
      'Complementary controls reduce risk (without guaranteeing smaller blast radius in every case)',
      'Combines preventive, detective, corrective, and recovery layers',
    ],
  },
  {
    id: 2,
    eyebrow: 'Slide 02 · Instructional Model',
    title: 'Seven Layers of Cybersecurity Defense',
    subtitle:
      'Physical, Network, Endpoint, Application, IAM, Data, and Monitoring/Detection/Response.',
    badge: '7-Layer Model',
    icon: Layers,
    narration:
      'This seven-layer sequence is an instructional model—not a universally mandated taxonomy. Each layer addresses distinct risks, and no single layer (such as WAF or EDR) replaces secure coding, patching, or authorization.',
    keyPoints: [
      '1. Physical · 2. Network · 3. Endpoint · 4. Application',
      '5. IAM · 6. Data · 7. Monitoring, Detection & Response',
      'Encryption at rest/transit does not automatically protect data in use',
    ],
  },
  {
    id: 3,
    eyebrow: 'Slide 03 · NIST SP 800-207',
    title: 'Zero Trust Security Model',
    subtitle:
      'Subject/Device → Policy Engine → Policy Administrator → Policy Enforcement Point → Resource.',
    badge: 'Zero Trust',
    icon: Lock,
    narration:
      'Zero Trust is an architectural approach—not a single product. Following NIST SP 800-207, the Policy Engine (PE) evaluates the request, the Policy Administrator (PA) follows PE’s decision, and the PEP enables, monitors, and terminates connections.',
    keyPoints: [
      '"Never trust, always verify" is a guiding phrase, not a formal NIST quote',
      'PA follows PE’s decision; it does not make independent access decisions',
      'Micro-segmentation is a useful technique, not a synonym for Zero Trust',
    ],
  },
  {
    id: 4,
    eyebrow: 'Slide 04 · Identity Governance',
    title: 'Identity & Access Management (IAM)',
    subtitle:
      'Phishing-resistant FIDO2 MFA, SSO, RBAC/ABAC, JIT, JEA, and PAM.',
    badge: 'IAM & PAM',
    icon: KeyRound,
    narration:
      'SSO centralizes authentication, not application authorization. Phishing-resistant FIDO2/passkeys reduce credential phishing, though recovery, device, and session-token theft risks remain—requiring Least Privilege, JIT, and JEA.',
    keyPoints: [
      'RBAC and ABAC serve different needs; neither is universally superior',
      'JIT limits when elevated access exists; JEA limits permitted admin commands',
      'Distinguish step-up authentication from outright access denial',
    ],
  },
  {
    id: 5,
    eyebrow: 'Slide 05 · Segmentation',
    title: 'Network Security, Tiers & IT/OT Zones',
    subtitle:
      'North-South vs. East-West traffic, Web/App/DB tiers, and Industrial DMZs.',
    badge: 'Segmentation',
    icon: Network,
    narration:
      'VLAN/subnet separation alone is not a strong boundary—enforce inter-segment policies with firewalls, ACLs, or security groups. IT/OT boundaries require an Industrial DMZ and controlled conduits that respect safety and uptime.',
    keyPoints: [
      'Separate Web Tier, Application Tier, and Database Tier',
      'Lateral movement also occurs via identities and cloud control planes',
      'ZTNA provides app-specific access, not a universal full VPN replacement',
    ],
  },
  {
    id: 6,
    eyebrow: 'Slide 06 · Control Taxonomy',
    title: 'Security Control Classification',
    subtitle:
      'Preventive, Detective, Deterrent, Corrective, Compensating, and Recovery.',
    badge: 'Controls',
    icon: Sliders,
    narration:
      'Control classification depends on purpose and context: patching can be preventive or corrective, firewalls are primarily preventive (while logs support detection), and immutable vs. offline are distinct backup properties.',
    keyPoints: [
      'Corrective fixes weaknesses; Recovery restores systems/operations',
      'Temporary virtual-patch firewall rules act as Compensating controls',
      'Taxonomies vary across frameworks; none is universally mandatory',
    ],
  },
  {
    id: 7,
    eyebrow: 'Slide 07 · Enterprise Stack',
    title: 'Enterprise Security Technologies & Telemetry',
    subtitle:
      'Network + Endpoint + Cloud + Identity → SIEM → SOC Investigation → SOAR-supported Response.',
    badge: 'SIEM & SOAR',
    icon: Activity,
    narration:
      'NGFW, IDS/IPS, WAF, EDR, XDR, SIEM, SOAR, DLP, IAM/PAM, CSPM, Email Security, and Backups each have distinct roles. SIEM correlates events and SOAR supports orchestration, but neither guarantees detection or containment.',
    keyPoints: [
      'IDS detects; inline, configured IPS can block traffic',
      'EDR effectiveness depends on visibility, rules, config & response policies',
      'Poorly configured SOAR playbooks can disrupt operations',
    ],
  },
  {
    id: 8,
    eyebrow: 'Slide 08 · Architecture & Cases',
    title: 'NovaTech Control Gaps & Real-World Incidents',
    subtitle:
      'Target (2013), Colonial Pipeline (2021), SolarWinds (2020), Microsoft Midnight Blizzard (2024).',
    badge: 'Case Studies',
    icon: Building2,
    narration:
      'Analyze NovaTech’s three gaps (weak remote auth, flat network, missing centralized monitoring) and four real-world breaches—including Midnight Blizzard’s password spray on a legacy test-tenant account without MFA and OAuth app abuse.',
    keyPoints: [
      'Target: 3rd-party vendor creds + weak isolation from POS',
      'Colonial Pipeline: Legacy VPN without MFA + precautionary OT shutdown',
      'SolarWinds & Midnight Blizzard: Supply-chain signing & legacy OAuth risks',
    ],
  },
  {
    id: 9,
    eyebrow: 'Slide 09 · Module Capstone',
    title: 'Completing Module 01',
    subtitle:
      'Verified Python examples, local Linux/WSL lab, and 14-question assessment.',
    badge: '+150 XP',
    icon: Target,
    narration:
      'Review all 9 topics, inspect the iptables/nftables and authorization examples, complete the local lab, mark as read, and score ≥ 60% on the 100-mark assessment to complete Module 01 and unlock Module 02.',
    keyPoints: [
      'Complete 14-question Module 01 capstone assessment (≥ 60% pass)',
      'Earn +150 XP once upon first confirmed completion',
      'Unlock Module 02: Computer Networking',
    ],
  },
];
