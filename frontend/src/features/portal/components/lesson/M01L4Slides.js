import {
  Crosshair,
  Shield,
  Activity,
  GitBranch,
  Mail,
  Globe,
  Network,
  Clock,
  Target,
} from 'lucide-react';

export const M01_L4_SLIDES = [
  {
    id: 1,
    eyebrow: 'Slide 01 · Attack Lifecycle',
    title: 'Why Attack Lifecycle Models Matter',
    subtitle:
      'Understanding multi-stage intrusions instead of treating breaches as isolated single events.',
    badge: 'Kill Chain',
    icon: Crosshair,
    narration:
      'Adversaries progress through distinct stages from target discovery to final objectives. Modeling the attack lifecycle lets defenders break an intrusion early before data exfiltration or ransomware occurs.',
    keyPoints: [
      'Breaks complex intrusions into observable stages',
      'Early disruption prevents downstream impact',
      'Complements risk and vulnerability frameworks from M01 L1–L3',
    ],
  },
  {
    id: 2,
    eyebrow: 'Slide 02 · 7 Phases',
    title: 'The Lockheed Martin Cyber Kill Chain',
    subtitle:
      'Reconnaissance, Weaponization, Delivery, Exploitation, Installation, Command and Control, Actions on Objectives.',
    badge: '7 Phases',
    icon: GitBranch,
    narration:
      'Installation means installing a malicious component on the target system (persistence may be one possible outcome). Command and Control and Actions on Objectives represent late-stage adversary control and mission impact.',
    keyPoints: [
      'Phases 1–3: Recon, Weaponization, Delivery (pre-compromise)',
      'Phases 4–5: Exploitation & Installation (component placed on host)',
      'Phases 6–7: Command and Control & Actions on Objectives',
    ],
  },
  {
    id: 3,
    eyebrow: 'Slide 03 · Unified Cyber Kill Chain',
    title: 'Internal Lateral Movement & Pivoting',
    subtitle:
      'Real-world intrusions rarely stop at the first foothold—attackers pivot inside.',
    badge: 'Through & Out',
    icon: Network,
    narration:
      'Modern lifecycle models account for internal reconnaissance, credential harvesting, privilege escalation, and lateral movement across internal trust boundaries.',
    keyPoints: [
      'Initial foothold is often a low-privilege workstation or vendor account',
      'Lateral movement targets domain controllers, POS, or data stores',
      'Network segmentation limits internal blast radius',
    ],
  },
  {
    id: 4,
    eyebrow: 'Slide 04 · Detection Signals',
    title: 'IoCs vs. IoAs',
    subtitle:
      'Static artifacts vs. behavioral patterns—and why context always matters.',
    badge: 'IoC vs IoA',
    icon: Activity,
    narration:
      'IoCs (hashes, IPs, domains) can be detected both during an active intrusion and post-incident. IoAs (e.g., winword.exe spawning powershell.exe) detect suspicious behavior, though anomalies alone do not confirm compromise.',
    keyPoints: [
      'IoCs: Static artifacts observed during or after an intrusion',
      'IoAs: Behavioral signals (e.g., winword.exe spawning powershell.exe)',
      'Impossible-travel alerts are suspicious signals, not confirmed compromise',
    ],
  },
  {
    id: 5,
    eyebrow: 'Slide 05 · Defensive Architecture',
    title: 'Defense-in-Depth Across the Kill Chain',
    subtitle:
      'Summarizing the 7 phases into 4 defensive groups: Prevent, Detect, Contain/Eradicate, Recover.',
    badge: 'Defense-in-Depth',
    icon: Shield,
    narration:
      'Four defensive groups summarize capabilities across the seven Kill Chain phases. Each control has a specific role: WAF rate limiting protects apps, YARA/SIGMA improve detection readiness, MFA reduces identity abuse, and SPF/DKIM/DMARC authenticate email.',
    keyPoints: [
      '4 defensive groups summarize the 7 phases (not 7 isolated barriers)',
      'MFA reduces identity risk but does not replace software patching',
      'YARA/SIGMA improve detection readiness; they do not stop weaponization',
    ],
  },
  {
    id: 6,
    eyebrow: 'Slide 06 · Adversary TTPs',
    title: 'MITRE ATT&CK Framework',
    subtitle:
      'Tactics ("why") and Techniques ("how")—and why mapping is not one-to-one.',
    badge: 'MITRE ATT&CK',
    icon: Mail,
    narration:
      'ATT&CK techniques do not map 1:1 to Kill Chain phases. For instance, T1078 (Valid Accounts) can span Initial Access, Persistence, Privilege Escalation, and Defense Evasion, while T1059.001 (PowerShell) is execution behavior rather than automatic exploitation.',
    keyPoints: [
      'T1566.002 (Spearphishing Link) & T1078 (Valid Accounts)',
      'T1190 (Exploit Public App), T1505.003 (Web Shell), T1071 (App Protocol)',
      'T1021 (Remote Services), T1560 (Archive), T1041 (Exfil Over C2)',
    ],
  },
  {
    id: 7,
    eyebrow: 'Slide 07 · SOC Operations',
    title: 'Evidence-Based SOC Investigation',
    subtitle:
      'Never over-claim from partial telemetry—correlate logs before concluding.',
    badge: 'SOC Triage',
    icon: Globe,
    narration:
      'A script download does not prove exploitation, a DNS query alone does not prove C2, and a large outbound upload alone does not prove confirmed exfiltration. Containment and evidence preservation must run in parallel.',
    keyPoints: [
      'Treat unverified DNS/HTTPS beacons as potential C2 requiring investigation',
      'Run urgent containment and evidence preservation in parallel',
      'Maintain timestamps, actions, and chain of custody',
    ],
  },
  {
    id: 8,
    eyebrow: 'Slide 08 · Case Studies',
    title: 'Target, SolarWinds & Colonial Pipeline',
    subtitle:
      'Real-world lessons in third-party access, supply-chain trust, and IT/OT continuity.',
    badge: 'Case Studies',
    icon: Clock,
    narration:
      'Target (2013) exposed payment-card Confidentiality via vendor access and POS lateral movement. SolarWinds (2020) abused trusted updates with SUNBURST. Colonial Pipeline (2021) hit corporate IT via a legacy VPN lacking MFA, prompting a proactive operational shutdown.',
    keyPoints: [
      'Target: Third-party vendor access → POS Confidentiality breach',
      'SolarWinds: Trusted update compromise → SUNBURST DNS/HTTP C2',
      'Colonial Pipeline: Legacy VPN without MFA → Availability & continuity impact',
    ],
  },
  {
    id: 9,
    eyebrow: 'Slide 09 · Mastery Target',
    title: 'What You Will Master',
    subtitle:
      'Timeline reconstruction, ATT&CK correlation, 6 Python demos, local lab, and 14-question exam.',
    badge: '+150 XP',
    icon: Target,
    narration:
      'Complete Topics 1–9, run the per-user authentication and UTC timeline Python demos, complete the local .test lab, mark as read, and score ≥ 60% on the 100-mark assessment.',
    keyPoints: [
      'Distinguish UTC sorting from timezone-to-UTC conversion',
      'Track failed logins per user over a defined time window',
      'Pass the 14-question assessment (≥ 60%) to earn +150 XP & unlock L05',
    ],
  },
];
