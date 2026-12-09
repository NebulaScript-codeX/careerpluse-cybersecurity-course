export const module01 = {
  id: "cybersecurity-module-01",
  courseId: "cybersecurity",
  moduleNumber: 1,
  title: "Cybersecurity Foundations",
  description:
    "Build a rock-solid foundation in cybersecurity concepts, including the CIA Triad, threat-vulnerability-risk relationships, attack lifecycles, and modern defense-in-depth strategies.",
  level: "Beginner",
  estimatedTime: "3 hours",
  xp: 850,
  lessons: [
    {
      id: "cs-m01-l01",
      lessonNumber: 1,
      title: "What is Cybersecurity? Scope, Domains & Threat Landscape",
      estimatedTime: "25 min",
      xp: 150,
      sections: [
        {
          id: "cs-m01-l01-s1",
          type: "heading",
          title: "Understanding Cybersecurity",
        },
        {
          id: "cs-m01-l01-s2",
          type: "paragraph",
          content:
            "Cybersecurity is the practice of protecting computer systems, networks, applications, and data from unauthorized access, disruption, modification, or destruction. As organizations move their operations to cloud infrastructure, mobile devices, and interconnected APIs, securing digital assets has become a core engineering and business requirement rather than an optional add-on.",
        },
        {
          id: "cs-m01-l01-s3",
          type: "callout",
          variant: "info",
          title: "Why Cybersecurity Matters",
          content:
            "A single misconfigured cloud bucket or unpatched web server can expose millions of user records, halt business operations, and trigger severe regulatory penalties.",
        },
        {
          id: "cs-m01-l01-s4",
          type: "subheading",
          title: "Major Domains of Cybersecurity",
        },
        {
          id: "cs-m01-l01-s5",
          type: "table",
          columns: ["Domain", "Primary Focus", "Example Activities"],
          rows: [
            [
              "Network Security",
              "Protecting data in transit and perimeter boundaries",
              "Firewall rules, IDS/IPS tuning, VPNs, network segmentation",
            ],
            [
              "Application Security",
              "Securing software code and runtime behavior",
              "Code reviews, SAST/DAST, fixing OWASP Top 10 flaws",
            ],
            [
              "Cloud Security",
              "Securing cloud workloads, IAM, and storage",
              "Least-privilege IAM policies, encryption, posture management",
            ],
            [
              "Security Operations (SOC)",
              "Continuous monitoring, detection, and response",
              "SIEM alert triage, threat hunting, incident containment",
            ],
            [
              "Governance, Risk & Compliance",
              "Policies, audits, and regulatory alignment",
              "Risk assessments, ISO 27001, SOC 2, GDPR compliance",
            ],
          ],
        },
        {
          id: "cs-m01-l01-s6",
          type: "diagram",
          diagramType: "mermaid",
          content: `flowchart LR
  A[Digital Assets] --> B[Network Security]
  A --> C[Application Security]
  A --> D[Cloud Security]
  B --> E[SOC Monitoring]
  C --> E
  D --> E
  E --> F[Incident Response & GRC]`,
        },
      ],
      keyTakeaways: [
        "Cybersecurity protects systems, networks, applications, and data from unauthorized access or disruption.",
        "Modern security spans multiple specialized domains including Network, Application, Cloud, SOC, and GRC.",
        "Effective security requires combining technical controls, monitoring, and governance.",
      ],
      task: {
        id: "cs-m01-l01-task",
        title: "Check Your Understanding: Cybersecurity Domains",
        description:
          "Answer the following questions to verify your grasp of core cybersecurity domains.",
        type: "quiz",
        questions: [
          {
            id: "cs-m01-l01-q1",
            question:
              "Which cybersecurity domain focuses primarily on continuous monitoring, SIEM alert triage, and incident containment?",
            options: [
              "Application Security",
              "Security Operations (SOC)",
              "Governance, Risk & Compliance",
              "Physical Security",
            ],
            correctAnswer: 1,
          },
          {
            id: "cs-m01-l01-q2",
            question:
              "Which of the following is an example of an Application Security activity?",
            options: [
              "Configuring a corporate VPN",
              "Performing SAST/DAST and fixing OWASP Top 10 flaws",
              "Auditing ISO 27001 policies",
              "Setting up physical badge access",
            ],
            correctAnswer: 1,
          },
        ],
      },
    },
    {
      id: "cs-m01-l02",
      lessonNumber: 2,
      title: "The CIA Triad & Core Security Principles",
      estimatedTime: "30 min",
      xp: 175,
      sections: [
        {
          id: "cs-m01-l02-s1",
          type: "heading",
          title: "The CIA Triad",
        },
        {
          id: "cs-m01-l02-s2",
          type: "paragraph",
          content:
            "The CIA Triad—Confidentiality, Integrity, and Availability—is the foundational model used to evaluate and design security controls. Nearly every security mechanism, from encryption to backups, exists to protect one or more of these three pillars.",
        },
        {
          id: "cs-m01-l02-s3",
          type: "table",
          columns: ["Pillar", "Definition", "Common Controls", "Example Breach"],
          rows: [
            [
              "Confidentiality",
              "Ensuring data is accessible only to authorized parties",
              "Encryption (TLS, AES), Access Control, MFA",
              "Leaked customer database or exposed API keys",
            ],
            [
              "Integrity",
              "Ensuring data is accurate, complete, and untampered",
              "Cryptographic hashes (SHA-256), Digital signatures, RBAC",
              "Unauthorized modification of financial transactions",
            ],
            [
              "Availability",
              "Ensuring systems and data are accessible when needed",
              "Redundancy, Load balancing, Backups, DDoS mitigation",
              "Ransomware encrypting servers or DDoS outage",
            ],
          ],
        },
        {
          id: "cs-m01-l02-s4",
          type: "subheading",
          title: "Verifying Integrity with Hashing",
        },
        {
          id: "cs-m01-l02-s5",
          type: "paragraph",
          content:
            "A cryptographic hash function produces a fixed-length digest from any input. Even a single-bit change in a file produces a completely different hash, making it ideal for verifying file integrity.",
        },
        {
          id: "cs-m01-l02-s6",
          type: "code",
          language: "bash",
          code: `# Generate SHA-256 checksum for a downloaded package
sha256sum installer.tar.gz`,
        },
        {
          id: "cs-m01-l02-s7",
          type: "callout",
          variant: "warning",
          title: "Balance Matters",
          content:
            "Over-restricting access in the name of confidentiality can harm availability. Security engineering is about balancing all three pillars based on business risk.",
        },
      ],
      keyTakeaways: [
        "Confidentiality prevents unauthorized disclosure of information.",
        "Integrity ensures data and systems are not altered without authorization.",
        "Availability guarantees reliable, timely access for legitimate users.",
      ],
      task: {
        id: "cs-m01-l02-task",
        title: "CIA Triad Scenario Check",
        description: "Match real-world security events to the affected CIA pillar.",
        type: "quiz",
        questions: [
          {
            id: "cs-m01-l02-q1",
            question:
              "A Distributed Denial of Service (DDoS) attack takes an e-commerce website offline. Which CIA pillar is primarily impacted?",
            options: ["Confidentiality", "Integrity", "Availability", "Non-repudiation"],
            correctAnswer: 2,
          },
          {
            id: "cs-m01-l02-q2",
            question:
              "Which mechanism is primarily used to verify that a downloaded file has not been tampered with?",
            options: [
              "Load balancing",
              "Cryptographic hashing (e.g., SHA-256)",
              "Port forwarding",
              "NAT",
            ],
            correctAnswer: 1,
          },
        ],
      },
    },
    {
      id: "cs-m01-l03",
      lessonNumber: 3,
      title: "Threats, Vulnerabilities, Exploits & Risk",
      estimatedTime: "90–120 min",
      xp: 150,
      sections: [
        {
          id: "cs-m01-l03-s1",
          type: "heading",
          title: "Core Risk Terminology",
        },
        {
          id: "cs-m01-l03-s2",
          type: "paragraph",
          content:
            "In cybersecurity, terms like threat, vulnerability, exploit, and risk are often used interchangeably in casual conversation, but they have distinct technical meanings. Understanding their relationship is essential for prioritizing remediation.",
        },
        {
          id: "cs-m01-l03-s3",
          type: "list",
          style: "bullet",
          items: [
            "Asset: Anything of value to an organization (data, servers, credentials, reputation).",
            "Vulnerability: A weakness or flaw in a system, configuration, or process that could be exploited.",
            "Threat: Any potential danger—human or environmental—that could exploit a vulnerability.",
            "Exploit: A specific technique, script, or payload used to take advantage of a vulnerability.",
            "Risk: The likelihood and potential business impact of a threat exploiting a vulnerability.",
          ],
        },
        {
          id: "cs-m01-l03-s4",
          type: "diagram",
          diagramType: "mermaid",
          content: `flowchart LR
  T[Threat Actor] -->|Uses Exploit| V[Vulnerability]
  V -->|Exposes| A[Asset]
  A -->|Creates| R[Business Risk]`,
        },
        {
          id: "cs-m01-l03-s5",
          type: "callout",
          variant: "info",
          title: "Real-World Example",
          content:
            "An unpatched SQL Injection bug in a login form is a vulnerability. An automated botnet scanning for it is a threat. The crafted SQL payload is the exploit. The potential theft of customer records is the risk.",
        },
      ],
      keyTakeaways: [
        "A vulnerability is a weakness; a threat is a potential actor or event; an exploit is the method used.",
        "Risk depends on both likelihood and impact.",
        "Security teams reduce risk by patching vulnerabilities, limiting exposure, and monitoring threats.",
      ],
      task: {
        id: "cs-m01-l03-task",
        title: "Risk Terminology Quiz",
        description: "Test your ability to distinguish threats, vulnerabilities, and exploits.",
        type: "quiz",
        questions: [
          {
            id: "cs-m01-l03-q1",
            question:
              "A publicly known, unpatched bug in a web server software is best described as a:",
            options: ["Threat", "Vulnerability", "Risk", "Control"],
            correctAnswer: 1,
          },
        ],
      },
    },
    {
      id: "cs-m01-l04",
      lessonNumber: 4,
      title: "Cybersecurity Kill Chain & Attack Lifecycle",
      estimatedTime: "90–120 min",
      xp: 150,
      sections: [
        {
          id: "cs-m01-l04-s1",
          type: "heading",
          title: "How Attacks Unfold",
        },
        {
          id: "cs-m01-l04-s2",
          type: "paragraph",
          content:
            "Real-world cyberattacks rarely happen in a single step. Attackers follow a structured sequence of phases—from reconnaissance to objective execution. Frameworks like the Cyber Kill Chain help defenders understand where and how to break an attack.",
        },
        {
          id: "cs-m01-l04-s3",
          type: "list",
          style: "numbered",
          items: [
            "Reconnaissance: Gathering intelligence on targets, domains, employees, and exposed services.",
            "Weaponization: Pairing an exploit with a deliverable payload.",
            "Delivery: Transmitting the payload via phishing, malicious links, or exposed services.",
            "Exploitation: Triggering the vulnerability to execute code on the target.",
            "Installation: Establishing persistence (e.g., backdoors, scheduled tasks).",
            "Command & Control (C2): Opening a remote channel to control the compromised host.",
            "Actions on Objectives: Data exfiltration, ransomware deployment, or lateral movement.",
          ],
        },
        {
          id: "cs-m01-l04-s4",
          type: "diagram",
          diagramType: "mermaid",
          content: `flowchart LR
  R[Recon] --> W[Weaponize] --> D[Deliver] --> E[Exploit] --> I[Install] --> C[C2] --> A[Actions]`,
        },
        {
          id: "cs-m01-l04-s5",
          type: "callout",
          variant: "note",
          title: "Defender Advantage",
          content:
            "Defenders do not need to stop an attacker at every single stage—breaking the chain at any early phase prevents the final objective.",
        },
      ],
      keyTakeaways: [
        "Attacks follow a multi-stage lifecycle from reconnaissance to actions on objectives.",
        "Disrupting any stage of the kill chain can prevent a full breach.",
      ],
      task: {
        id: "cs-m01-l04-task",
        title: "Attack Lifecycle Check",
        description: "Verify your understanding of the Cyber Kill Chain phases.",
        type: "quiz",
        questions: [
          {
            id: "cs-m01-l04-q1",
            question:
              "During which phase does an attacker establish a remote communication channel with a compromised machine?",
            options: [
              "Reconnaissance",
              "Delivery",
              "Command & Control (C2)",
              "Weaponization",
            ],
            correctAnswer: 2,
          },
        ],
      },
    },
    {
      id: "cs-m01-l05",
      lessonNumber: 5,
      title: "Defense-in-Depth, Zero Trust & Security Controls",
      estimatedTime: "90–120 min",
      xp: 150,
      sections: [
        {
          id: "cs-m01-l05-s1",
          type: "heading",
          title: "Layered Security Architecture",
        },
        {
          id: "cs-m01-l05-s2",
          type: "paragraph",
          content:
            "No single security control is infallible. Defense-in-Depth places multiple independent layers of security controls across network, host, application, and data boundaries so that if one layer fails, another slows down or stops the attacker.",
        },
        {
          id: "cs-m01-l05-s3",
          type: "subheading",
          title: "Zero Trust Principles",
        },
        {
          id: "cs-m01-l05-s4",
          type: "paragraph",
          content:
            "Zero Trust replaces the outdated 'trust but verify' perimeter model with 'never trust, always verify.' Every user, device, and service must be authenticated, authorized, and continuously validated regardless of network location.",
        },
        {
          id: "cs-m01-l05-s5",
          type: "table",
          columns: ["Control Type", "Purpose", "Examples"],
          rows: [
            ["Preventive", "Stop an attack before it happens", "Firewalls, MFA, Least Privilege"],
            ["Detective", "Identify and alert on suspicious activity", "SIEM, IDS, Audit Logs"],
            ["Corrective", "Restore systems after an incident", "Backups, Patching, Isolation"],
          ],
        },
      ],
      keyTakeaways: [
        "Defense-in-Depth uses overlapping layers of protection.",
        "Zero Trust requires explicit verification for every access request.",
        "Security controls are categorized as Preventive, Detective, or Corrective.",
      ],
      task: {
        id: "cs-m01-l05-task",
        title: "Security Controls Quiz",
        description: "Classify security controls and Zero Trust concepts.",
        type: "quiz",
        questions: [
          {
            id: "cs-m01-l05-q1",
            question:
              "Which principle states that no user or system should be implicitly trusted, even inside the corporate network?",
            options: [
              "Security through Obscurity",
              "Zero Trust",
              "Single Sign-On",
              "Perimeter-Only Defense",
            ],
            correctAnswer: 1,
          },
        ],
      },
    },
  ],
};
