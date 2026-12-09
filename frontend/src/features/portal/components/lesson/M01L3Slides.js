import {
  ShieldAlert,
  Users,
  Layers,
  Zap,
  BarChart3,
  Scale,
  Database,
  RefreshCw,
  Target,
} from 'lucide-react';

export const M01_L3_SLIDES = [
  {
    id: 1,
    eyebrow: 'Slide 01 · Core Chain',
    title: 'The Threat-to-Risk Chain',
    subtitle:
      'Threat → Vulnerability → Exploitation/Event → Impact → Risk (a conceptual model, not a universal sequence).',
    badge: 'Foundations',
    icon: ShieldAlert,
    narration:
      'Understanding how threats interact with vulnerabilities to create business risk prevents teams from treating every bug equally. Note that accidental or environmental events can cause impact without a software exploit.',
    keyPoints: [
      'Threat: Any potential danger (human, environmental, technological)',
      'Vulnerability: A weakness in code, config, hardware, or process',
      'Impact & Risk: Likelihood × Impact when a threat event occurs',
    ],
  },
  {
    id: 2,
    eyebrow: 'Slide 02 · Adversaries',
    title: 'Understanding Threat Actors',
    subtitle:
      'Classifying actors by motivation, capability, opportunity, and origin/trust relationship.',
    badge: 'Threat Actors',
    icon: Users,
    narration:
      'From opportunistic cryptomining scanners to well-funded nation-state APTs, cybercriminals, hacktivists, and malicious or negligent insiders—internal traffic is never automatically trustworthy.',
    keyPoints: [
      'Targeted vs. Opportunistic: Tailored campaigns vs. mass IPv4 sweeps',
      'Internal vs. External: Defined by origin, access, and trust boundaries',
      'Evaluate actors via Motivation, Capability, and Opportunity',
    ],
  },
  {
    id: 3,
    eyebrow: 'Slide 03 · Exposure',
    title: 'Vulnerabilities and Attack Surfaces',
    subtitle:
      'CWE weakness categories vs. specific product/configuration vulnerabilities across every attack surface.',
    badge: 'Attack Surface',
    icon: Layers,
    narration:
      'An attack surface is the sum of exposed network, application, identity, and cloud entry points. Not every vulnerability receives a CVE identifier, and CWE describes underlying weakness classes.',
    keyPoints: [
      'Software, hardware, network, identity, cloud & human weaknesses',
      'External vs. Internal attack surfaces (never assume internal is safe)',
      'Attack vector = the specific path used to reach a vulnerable point',
    ],
  },
  {
    id: 4,
    eyebrow: 'Slide 04 · Mechanics',
    title: 'Exploits and Payloads',
    subtitle:
      'Distinguishing the vulnerability, the exploit mechanism, the payload, and zero-day timelines.',
    badge: 'Exploitation',
    icon: Zap,
    narration:
      'A vulnerability is the flaw; an exploit is the technique that triggers it; the payload is the action executed after success. A zero-day exploit occurs before a vendor fix is available.',
    keyPoints: [
      'RCE, privilege escalation, SQL injection & memory corruption',
      'Defense: Parameterized SQL queries (input validation alone is insufficient)',
      'Exploit chains combine multiple flaws to cross trust boundaries',
    ],
  },
  {
    id: 5,
    eyebrow: 'Slide 05 · Measurement',
    title: 'Understanding Cybersecurity Risk',
    subtitle:
      'Qualitative matrices, quantitative SLE/ALE math, inherent vs. residual risk, and risk treatment.',
    badge: 'Risk Math',
    icon: BarChart3,
    narration:
      'Organizations measure risk qualitatively (Likelihood × Impact) and quantitatively (SLE = Asset Value × EF; ALE = SLE × ARO), then treat risk via Avoid, Mitigate, Transfer, or Accept.',
    keyPoints: [
      'Inherent Risk (before controls) vs. Residual Risk (after controls)',
      'Risk Appetite & Tolerance guide Risk Register decisions',
      'Controls like MFA lower likelihood, while impact reflects data sensitivity',
    ],
  },
  {
    id: 6,
    eyebrow: 'Slide 06 · Scoring & Probability',
    title: 'CVSS vs EPSS',
    subtitle:
      'Combining CVSS v4.0 technical severity with EPSS 30-day exploitation probability.',
    badge: 'CVSS v4.0 & EPSS',
    icon: Scale,
    narration:
      'CVSS v4.0 scores technical severity across Base (AV, AC, AT, PR, UI; VC/VI/VA; SC/SI/SA), Threat, Environmental, and Supplemental groups. EPSS estimates 30-day exploitation probability (0–1, updated daily).',
    keyPoints: [
      'CVSS Base Score alone does not equal organizational risk',
      'CVSS v4.0 replaces v3.1 Scope with Vulnerable & Subsequent System Impact',
      'EPSS (0–1) prioritizes flaws likely to be exploited in the wild',
    ],
  },
  {
    id: 7,
    eyebrow: 'Slide 07 · Standards & Intel',
    title: 'CVE, CWE, CPE and KEV',
    subtitle:
      'Four distinct pillars of vulnerability intelligence—never confuse identifiers with exploitation catalogs.',
    badge: 'CVE · CWE · CPE · KEV',
    icon: Database,
    narration:
      'CVE identifies a specific vulnerability; CWE classifies the underlying weakness; CPE names the affected product/platform; CISA KEV catalogs vulnerabilities with confirmed exploitation in the wild.',
    keyPoints: [
      'CVE = Specific vulnerability · CWE = Weakness class · CPE = Product name',
      'CISA KEV = Catalog of confirmed in-the-wild exploitation (BOD 22-01)',
      'Accurate software inventory + CPE matching prevents blind spots',
    ],
  },
  {
    id: 8,
    eyebrow: 'Slide 08 · Operations',
    title: 'Vulnerability Management Lifecycle',
    subtitle:
      'From Asset Discovery through Risk Prioritization, Remediation, Verification, and Monitoring.',
    badge: '6-Stage Lifecycle',
    icon: RefreshCw,
    narration:
      'Effective vulnerability management is continuous: discover assets, identify flaws, assess risk/prioritize, remediate or apply compensating controls, verify the fix, and monitor continuously.',
    keyPoints: [
      'Stage 3 (Prioritization) combines CVSS, EPSS, KEV & asset exposure',
      'Stage 5 (Verification) confirms patches actually took effect',
      'Compensating controls protect edge systems during patch test windows',
    ],
  },
  {
    id: 9,
    eyebrow: 'Slide 09 · Mastery Target',
    title: 'What You Will Master',
    subtitle:
      'Real-world SOC triage, Heartbleed/Log4Shell/WannaCry forensics, Python calculators, and local lab.',
    badge: '+150 XP',
    icon: Target,
    narration:
      'Complete all 9 topics, inspect the 12 SVG diagrams, run the 6 safe Python calculators and local Linux/WSL lab, mark as read, and score ≥ 60% on the 14-question assessment.',
    keyPoints: [
      'Analyze 3 SOC scenarios (edge EPSS, phishing, Log4Shell vs Python)',
      'Dissect Heartbleed, Log4Shell (CWE-917 vs CWE-502), and WannaCry',
      'Pass the 100-point assessment (≥ 60%) to earn +150 XP & unlock L04',
    ],
  },
];
