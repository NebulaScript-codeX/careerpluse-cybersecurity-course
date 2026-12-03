export const module01Lessons = [
  {
    id: '01',
    moduleId: '01',
    courseId: 'cybersecurity',
    title: 'What is Cybersecurity & The CIA Triad',
    estimatedTime: '15 mins',
    xp: 100,
    introduction:
      'Cybersecurity is the practice of protecting systems, networks, programs, and data from unauthorized access, disruption, or destruction. At the core of every security architecture lies a foundational model known as the CIA Triad: Confidentiality, Integrity, and Availability.',
    sections: [
      {
        heading: '1. Confidentiality: Keeping Data Private',
        content:
          'Confidentiality ensures that sensitive information is accessible only to authorized individuals, systems, or processes. When confidentiality is breached, unauthorized parties gain visibility into private data such as credentials, financial records, or intellectual property.',
        callout: {
          type: 'info',
          title: 'Key Mechanisms',
          text: 'Encryption (AES-256, TLS), Multi-Factor Authentication (MFA), and Role-Based Access Control (RBAC) are primary controls used to enforce confidentiality.',
        },
      },
      {
        heading: '2. Integrity: Trusting Data Accuracy',
        content:
          'Integrity guarantees that data remains accurate, complete, and unaltered during storage or transit. Even if an attacker cannot read encrypted data, modifying it in transit can cause severe system failures or fraudulent transactions.',
        codeBlock: {
          language: 'bash',
          title: 'Verifying File Integrity with SHA-256',
          code: 'sha256sum release-package.tar.gz\n# Compare output hash against the publisher checksum',
        },
      },
      {
        heading: '3. Availability: Ensuring Reliable Access',
        content:
          'Availability ensures that systems, applications, and data are operational and accessible when authorized users need them. Distributed Denial-of-Service (DDoS) attacks and ransomware directly target availability.',
        diagram:
          'Confidentiality (Encryption + Auth) ──▶ [ Protected Asset ] ◀── Integrity (Hashing + Signatures)\n                                              ▲\n                                              │\n                                 Availability (Redundancy + Backups)',
      },
    ],
    realWorldExample:
      'In a healthcare portal, patient records must remain Confidential (encrypted so only doctors and the patient can view them), maintain Integrity (prescriptions cannot be altered by unauthorized users), and stay Available (doctors must be able to access charts during emergencies).',
    keyTakeaways: [
      'The CIA Triad (Confidentiality, Integrity, Availability) guides every security decision.',
      'Security controls often balance all three pillars depending on business risk.',
      'A breach in any single pillar compromises overall system trust.',
    ],
    task: {
      title: 'Your Mission: Classify the Security Breach',
      mission:
        'An attacker floods an e-commerce checkout API with 500,000 requests per second, causing legitimate customers to receive 503 Service Unavailable errors.',
      question: 'Which pillar of the CIA Triad is primarily being attacked?',
      options: [
        'Confidentiality',
        'Integrity',
        'Availability',
        'Non-repudiation',
      ],
      correctIndex: 2,
      explanation:
        'A Denial-of-Service (DoS/DDoS) attack overwhelms resources to prevent legitimate users from accessing the service, directly targeting Availability.',
    },
  },
  {
    id: '02',
    moduleId: '01',
    courseId: 'cybersecurity',
    title: 'Threat Actors, Attack Vectors & Threat Landscape',
    estimatedTime: '15 mins',
    xp: 100,
    introduction:
      'To defend a system effectively, you must understand who might attack it, why they do it, and how they gain entry. Security teams categorize adversaries as Threat Actors and their entry paths as Attack Vectors.',
    sections: [
      {
        heading: '1. Common Threat Actor Categories',
        content:
          'Threat actors vary widely in skill, funding, and motivation. Understanding the adversary helps organizations prioritize defenses.',
        callout: {
          type: 'warning',
          title: 'Primary Threat Actor Types',
          text: '• Nation-State (APTs): Well-funded, stealthy, espionage/infrastructure targets.\n• Cybercriminals: Financially motivated (ransomware, credential theft).\n• Hacktivists: Ideologically driven.\n• Insider Threats: Employees or contractors misusing legitimate access.',
        },
      },
      {
        heading: '2. Attack Surface vs. Attack Vector',
        content:
          'The Attack Surface is the sum of all exposed entry points in an environment (open ports, web forms, APIs, employees). An Attack Vector is the specific path or technique an attacker uses to exploit a point on that surface—such as phishing emails, SQL injection, or unpatched software.',
        diagram:
          'Phishing Email (Vector) ──▶ Employee Inbox (Attack Surface) ──▶ Credential Theft ──▶ Internal Network',
      },
    ],
    realWorldExample:
      'Many major enterprise breaches begin not with a complex zero-day exploit, but with a targeted phishing email (attack vector) sent to an employee with VPN access (attack surface).',
    keyTakeaways: [
      'Reducing your attack surface shrinks the opportunities available to attackers.',
      'Different threat actors require different defensive strategies.',
      'Human users are often targeted alongside technical infrastructure.',
    ],
    task: {
      title: 'Your Mission: Identify the Attack Vector',
      mission:
        'During an incident review, you discover an attacker gained access to a web server by exploiting an unpatched login form that lacked input validation.',
      question: 'What was the Attack Vector in this scenario?',
      options: [
        'The company firewall',
        'Exploiting the unpatched login form',
        'The security analyst',
        'The backup server',
      ],
      correctIndex: 1,
      explanation:
        'The attack vector is the specific path/method used to gain unauthorized access—in this case, exploiting the vulnerable login form.',
    },
  },
  {
    id: '03',
    moduleId: '01',
    courseId: 'cybersecurity',
    title: 'Risk Management, Defense-in-Depth & Security Controls',
    estimatedTime: '15 mins',
    xp: 100,
    introduction:
      'Perfect security does not exist. Instead, cybersecurity is about managing risk to an acceptable level using layered defenses—a strategy known as Defense-in-Depth.',
    sections: [
      {
        heading: '1. The Risk Equation',
        content:
          'Risk is evaluated by combining the likelihood of a threat exploiting a vulnerability with the potential business impact. Organizations can Mitigate, Transfer (insurance), Accept, or Avoid risk.',
        codeBlock: {
          language: 'text',
          title: 'Core Risk Formula',
          code: 'Risk = Threat × Vulnerability × Impact',
        },
      },
      {
        heading: '2. Defense-in-Depth (Layered Security)',
        content:
          'Rather than relying on a single firewall or antivirus, Defense-in-Depth places multiple independent security controls across physical, network, host, application, and data layers. If one layer fails, the next layer slows or stops the attacker.',
        callout: {
          type: 'info',
          title: 'Control Categories',
          text: '• Preventive: Firewalls, MFA, least privilege\n• Detective: SIEM alerts, IDS, audit logs\n• Corrective: Backups, incident response playbooks',
        },
      },
    ],
    realWorldExample:
      'Even if an attacker bypasses a perimeter firewall, endpoint detection (EDR), network segmentation, and encrypted databases prevent them from exfiltrating customer data.',
    keyTakeaways: [
      'Risk = Threat × Vulnerability × Impact.',
      'Defense-in-Depth ensures no single point of failure.',
      'Combine preventive, detective, and corrective controls.',
    ],
    task: {
      title: 'Your Mission: Choose the Right Control',
      mission:
        'Your team wants to ensure that if a ransomware infection occurs on a workstation, the organization can still recover critical files without paying the ransom.',
      question: 'Which type of security control primarily fulfills this goal?',
      options: [
        'Offline, immutable backups (Corrective Control)',
        'A stronger password policy (Preventive Control)',
        'A network banner warning (Deterrent Control)',
        'Disabling Wi-Fi on guest networks',
      ],
      correctIndex: 0,
      explanation:
        'Offline, immutable backups are a Corrective Control that allows rapid recovery after an incident.',
    },
  },
];
