import {
  Shield,
  Lock,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Layers,
  Target,
  Zap,
  BookOpen,
} from 'lucide-react';

export const M01_L2_SLIDES = [
  {
    id: 1,
    eyebrow: 'Slide 01 · Foundations',
    title: 'Why Security Models & FIPS 199 Exist',
    subtitle:
      'Without a structured model, security becomes an uncoordinated checklist of tools. Security models translate business mission risk into measurable technical objectives before any firewall or cipher is selected.',
    badge: 'FIPS 199',
    icon: Shield,
    narration:
      'NIST FIPS 199 defines security objectives (Confidentiality, Integrity, Availability) and impact levels (Low, Moderate, High). Under the High-Water Mark rule, the overall system categorization equals the highest impact level across C, I, and A.',
    keyPoints: [
      'Security Objectives: High-level outcomes (C, I, A) under FIPS 199',
      'Security Controls: Safeguards in NIST SP 800-53 (encryption, MFA, backups)',
      'High-Water Mark: System level = MAX(Confidentiality, Integrity, Availability)',
    ],
  },
  {
    id: 2,
    eyebrow: 'Slide 02 · Pillar 1',
    title: 'Confidentiality & Data Protection',
    subtitle:
      'Confidentiality preserves authorized restrictions on information access and disclosure, including means for protecting personal privacy and proprietary information (44 U.S.C., Sec. 3542).',
    badge: 'Confidentiality',
    icon: Lock,
    narration:
      'Data must be protected across all three states: At Rest (AES-256 disk/database encryption), In Transit (TLS 1.3), and In Use (enclaves, memory isolation, least privilege)—backed by DAC, MAC, RBAC, or ABAC.',
    keyPoints: [
      'Three Data States: At Rest (AES-256), In Transit (TLS 1.3), In Use (Enclaves)',
      'Access Governance: Identification → Authentication → Authorization',
      'Exposure Reduction: Classification, masking, tokenization & minimization',
    ],
  },
  {
    id: 3,
    eyebrow: 'Slide 03 · Pillar 2',
    title: 'Integrity, Hashing, HMAC & Digital Signatures',
    subtitle:
      'Integrity guards against improper information modification or destruction and ensures information non-repudiation and authenticity.',
    badge: 'Integrity',
    icon: CheckCircle2,
    narration:
      'Plain SHA-256 detects accidental bit rot and unkeyed tampering, HMAC (FIPS 198-1) adds shared-secret authenticity, and Digital Signatures add asymmetric authenticity and non-repudiation.',
    keyPoints: [
      'SHA-256: Deterministic 256-bit digest (no sender authentication)',
      'HMAC (FIPS 198-1): Hash + shared secret key = integrity + authenticity',
      'Digital Signatures: Private-key signing + public-key verification = non-repudiation',
    ],
  },
  {
    id: 4,
    eyebrow: 'Slide 04 · Pillar 3',
    title: 'Availability, Uptime Math, RTO & RPO',
    subtitle:
      'Availability ensures timely and reliable access to and use of information by authorized users whenever operational demand arises.',
    badge: 'Availability',
    icon: Clock,
    narration:
      '99.9% allows 8.76 hours of downtime/year; 99.99% allows 52.56 minutes/year; 99.999% allows 5.26 minutes/year. RTO sets max recovery duration; RPO sets max tolerable data-loss window.',
    keyPoints: [
      'Nines Math: 99.9% = 8.76h/yr · 99.99% = 52.56m/yr · 99.999% = 5.26m/yr',
      'RTO (Recovery Time Objective): Max tolerable time to restore service',
      'RPO (Recovery Point Objective): Max tolerable age of recovered data',
    ],
  },
  {
    id: 5,
    eyebrow: 'Slide 05 · Engineering Decisions',
    title: 'Trade-offs & Risk-Based Prioritization',
    subtitle:
      'All three CIA pillars remain mandatory, yet architectural controls create real engineering friction that must be balanced against mission risk.',
    badge: 'Trade-Offs',
    icon: AlertTriangle,
    narration:
      'Emergency healthcare prioritizes Availability & Integrity (break-glass access + audit logs); core banking prioritizes Integrity & Confidentiality; OT/ICS prioritizes Availability and physical safety.',
    keyPoints: [
      'Emergency Healthcare: Availability & Integrity lead with break-glass auditing',
      'Core Online Banking: Integrity & Confidentiality dominate ledger precision',
      'Industrial Control (OT): Availability & physical safety prevent uncoordinated halts',
    ],
  },
  {
    id: 6,
    eyebrow: 'Slide 06 · Extended Frameworks',
    title: 'Beyond the Triad: AAA, Parkerian Hexad & STRIDE',
    subtitle:
      'Modern security engineering expands the CIA Triad to model identity workflows, nuanced asset states, and attacker behaviors.',
    badge: 'AAA · Hexad · STRIDE',
    icon: Layers,
    narration:
      'AAA (Authentication, Authorization, Accounting) structures access sessions; the Parkerian Hexad adds Possession/Control, Authenticity, and Utility; STRIDE classifies software threats.',
    keyPoints: [
      'AAA: Authentication (who), Authorization (what), Accounting (audit trail)',
      'Parkerian Hexad: Adds Possession/Control, Authenticity & Utility to C, I, A',
      'STRIDE: Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation',
    ],
  },
  {
    id: 7,
    eyebrow: 'Slide 07 · Secure Architecture',
    title: 'Saltzer & Schroeder’s 8 Design Principles (1975)',
    subtitle:
      'Foundational engineering rules that prevent systemic vulnerabilities in operating systems, cloud platforms, and enterprise applications.',
    badge: 'Saltzer & Schroeder',
    icon: Target,
    narration:
      'Economy of Mechanism, Fail-Safe Defaults, Complete Mediation, Open Design, Separation of Privilege, Least Privilege, Least Common Mechanism, and Psychological Acceptability.',
    keyPoints: [
      'Simplicity & Defaults: Economy of Mechanism, Fail-Safe Defaults, Open Design',
      'Verification & Privilege: Complete Mediation, Separation & Least Privilege',
      'Isolation & Usability: Least Common Mechanism & Psychological Acceptability',
    ],
  },
  {
    id: 8,
    eyebrow: 'Slide 08 · Daily Practice',
    title: 'Applying the Triad in Security Operations (SOC)',
    subtitle:
      'Security analysts translate CIA principles into alert triage, containment, forensics, and executive communication every shift.',
    badge: 'SOC Triage',
    icon: Zap,
    narration:
      'Confidentiality alerts trigger token revocation and isolation; Integrity alerts (FIM) trigger hash verification and rollback; Availability alerts trigger rate-limiting and failover.',
    keyPoints: [
      'Confidentiality Triage: Unusual S3 reads / DB exports → revoke & isolate',
      'Integrity Triage: FIM alerts → verify SHA-256 & roll back to known-good',
      'Availability Triage: Traffic floods → rate-limit, failover & track RTO/RPO',
    ],
  },
  {
    id: 9,
    eyebrow: 'Slide 09 · Historical Lessons',
    title: 'Real-World CIA Case Studies & Hands-On Lab',
    subtitle:
      'Every major breach maps directly to breakdowns in CIA objectives, control validation, and core design principles.',
    badge: '+175 XP',
    icon: BookOpen,
    narration:
      'Equifax (2017) was a catastrophic Confidentiality failure; SolarWinds Orion (2020) was a software Integrity failure; Dyn DNS (2016) was a single-provider Availability failure.',
    keyPoints: [
      'Equifax (2017): Unpatched Apache Struts + missing segmentation (Confidentiality)',
      'SolarWinds Orion (2020): Compromised signed build pipeline (Integrity)',
      'Dyn DNS (2016): Mirai botnet DDoS against DNS infrastructure (Availability)',
    ],
  },
];
