export const module16 = {
  "id": "cybersecurity-module-16",
  "courseId": "cybersecurity",
  "moduleNumber": 16,
  "title": "Active Directory & Enterprise Security",
  "description": "Understand Active Directory architecture, Kerberos vs NTLM, common AD attacks (Kerberoasting, BloodHound), and enterprise hardening.",
  "level": "Advanced",
  "estimatedTime": "5.5 hours",
  "xp": 1250,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m16-l01",
      "lessonNumber": 1,
      "title": "AD Architecture & Authentication Flows",
      "topicTitle": "Active Directory Fundamentals",
      "subtopicTitle": "Domain Controllers, OUs, Kerberos & NTLM",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Domain Controllers, OUs, Kerberos & NTLM",
        "Apply Windows Server Lab in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m16-l01-s1",
          "type": "heading",
          "title": "Active Directory Fundamentals"
        },
        {
          "id": "cs-m16-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers Domain Controllers, OUs, Kerberos & NTLM. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m16-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m16-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Windows Server Lab must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m16-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# Enumerate current domain context in a lab\nwhoami /all"
        }
      ],
      "lab": {
        "labId": "lab-m16-l01",
        "title": "AD Architecture & Authentication Flows Lab",
        "tool": "Windows Server Lab",
        "description": "Practice Domain Controllers, OUs, Kerberos & NTLM in an isolated sandbox using Windows Server Lab.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Domain Controllers, OUs, Kerberos & NTLM.",
        "Practical workflow using Windows Server Lab in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m16-l01-task",
        "title": "Knowledge Checkpoint: AD Architecture & Authentication Flows",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m16-l01-q1",
            "question": "Which ticket-based protocol is the default authentication mechanism in modern Active Directory?",
            "options": [
              "Kerberos",
              "Telnet",
              "FTP",
              "ARP"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m16-l02",
      "lessonNumber": 2,
      "title": "Kerberoasting & Enterprise AD Hardening",
      "topicTitle": "AD Attacks & Defenses",
      "subtopicTitle": "Kerberoasting, BloodHound, LAPS & Tiered Admin",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Kerberoasting, BloodHound, LAPS & Tiered Admin",
        "Apply BloodHound / SIEM in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m16-l01"
      ],
      "sections": [
        {
          "id": "cs-m16-l02-s1",
          "type": "heading",
          "title": "AD Attacks & Defenses"
        },
        {
          "id": "cs-m16-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers Kerberoasting, BloodHound, LAPS & Tiered Admin. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m16-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m16-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using BloodHound / SIEM must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m16-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# Defensive control: Deploy LAPS for unique local admin passwords"
        }
      ],
      "lab": {
        "labId": "lab-m16-l02",
        "title": "Kerberoasting & Enterprise AD Hardening Lab",
        "tool": "BloodHound / SIEM",
        "description": "Practice Kerberoasting, BloodHound, LAPS & Tiered Admin in an isolated sandbox using BloodHound / SIEM.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Kerberoasting, BloodHound, LAPS & Tiered Admin.",
        "Practical workflow using BloodHound / SIEM in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m16-l02-task",
        "title": "Knowledge Checkpoint: Kerberoasting & Enterprise AD Hardening",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m16-l02-q1",
            "question": "Which Microsoft solution randomizes and rotates local administrator passwords across domain computers?",
            "options": [
              "LAPS",
              "SMB",
              "NetBIOS",
              "DHCP"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m16-l03",
      "lessonNumber": 3,
      "title": "Hardening Windows Endpoints with GPO",
      "topicTitle": "Windows Ecosystem & Baselines",
      "subtopicTitle": "CIS Benchmarks, GPO & Windows Firewall",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand CIS Benchmarks, GPO & Windows Firewall",
        "Apply Windows Server / GPO in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m16-l02"
      ],
      "sections": [
        {
          "id": "cs-m16-l03-s1",
          "type": "heading",
          "title": "Windows Ecosystem & Baselines"
        },
        {
          "id": "cs-m16-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers CIS Benchmarks, GPO & Windows Firewall. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m16-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m16-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Windows Server / GPO must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m16-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "# Force Group Policy update on domain-joined lab host\ngpupdate /force"
        }
      ],
      "lab": {
        "labId": "lab-m16-l03",
        "title": "Hardening Windows Endpoints with GPO Lab",
        "tool": "Windows Server / GPO",
        "description": "Practice CIS Benchmarks, GPO & Windows Firewall in an isolated sandbox using Windows Server / GPO.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of CIS Benchmarks, GPO & Windows Firewall.",
        "Practical workflow using Windows Server / GPO in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m16-l03-task",
        "title": "Knowledge Checkpoint: Hardening Windows Endpoints with GPO",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m16-l03-q1",
            "question": "What does Group Policy (GPO) allow administrators to enforce in Active Directory?",
            "options": [
              "Centralized security configurations across domain hosts",
              "Linux kernel builds",
              "BGP routing",
              "Cloud billing"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m16-l04",
      "lessonNumber": 4,
      "title": "Detecting AD Attacks via Windows Event Logs",
      "topicTitle": "AD Monitoring & Detection",
      "subtopicTitle": "Event IDs 4624/4625/4769 & SIEM Alerts",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Event IDs 4624/4625/4769 & SIEM Alerts",
        "Apply Splunk / ELK in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m16-l03"
      ],
      "sections": [
        {
          "id": "cs-m16-l04-s1",
          "type": "heading",
          "title": "AD Monitoring & Detection"
        },
        {
          "id": "cs-m16-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Event IDs 4624/4625/4769 & SIEM Alerts. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m16-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m16-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Splunk / ELK must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m16-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# Key Windows Security Event IDs:\n# 4625: Failed Logon | 4769: Kerberos Service Ticket"
        }
      ],
      "lab": {
        "labId": "lab-m16-l04",
        "title": "Detecting AD Attacks via Windows Event Logs Lab",
        "tool": "Splunk / ELK",
        "description": "Practice Event IDs 4624/4625/4769 & SIEM Alerts in an isolated sandbox using Splunk / ELK.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Event IDs 4624/4625/4769 & SIEM Alerts.",
        "Practical workflow using Splunk / ELK in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m16-l04-task",
        "title": "Knowledge Checkpoint: Detecting AD Attacks via Windows Event Logs",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m16-l04-q1",
            "question": "Which Windows Event ID indicates a failed logon attempt?",
            "options": [
              "4625",
              "200",
              "443",
              "8080"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
