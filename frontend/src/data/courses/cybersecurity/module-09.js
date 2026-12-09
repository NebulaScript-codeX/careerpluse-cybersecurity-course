export const module09 = {
  "id": "cybersecurity-module-09",
  "courseId": "cybersecurity",
  "moduleNumber": 9,
  "title": "Vulnerability Assessment",
  "description": "Conduct systematic vulnerability scanning, manual CVE research, CVSS risk prioritization, and remediation verification.",
  "level": "Intermediate",
  "estimatedTime": "4 hours",
  "xp": 950,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m09-l01",
      "lessonNumber": 1,
      "title": "Automated Vulnerability Scanning",
      "topicTitle": "Vulnerability Scanning Tools",
      "subtopicTitle": "OpenVAS / Nessus Lab Scanning",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand OpenVAS / Nessus Lab Scanning",
        "Apply OpenVAS / Nessus in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m09-l01-s1",
          "type": "heading",
          "title": "Vulnerability Scanning Tools"
        },
        {
          "id": "cs-m09-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers OpenVAS / Nessus Lab Scanning. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m09-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m09-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using OpenVAS / Nessus must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m09-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# Verify service versions before running targeted checks\nnmap -sV -oX scan_report.xml 192.168.56.0/24"
        }
      ],
      "lab": {
        "labId": "lab-m09-l01",
        "title": "Automated Vulnerability Scanning Lab",
        "tool": "OpenVAS / Nessus",
        "description": "Practice OpenVAS / Nessus Lab Scanning in an isolated sandbox using OpenVAS / Nessus.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of OpenVAS / Nessus Lab Scanning.",
        "Practical workflow using OpenVAS / Nessus in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m09-l01-task",
        "title": "Knowledge Checkpoint: Automated Vulnerability Scanning",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m09-l01-q1",
            "question": "Why should vulnerability scans be tuned for scope and rate?",
            "options": [
              "To avoid false positives and service disruption",
              "To skip encryption",
              "To delete logs",
              "To disable firewalls"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m09-l02",
      "lessonNumber": 2,
      "title": "Manual Research & Misconfiguration Checks",
      "topicTitle": "Manual Vulnerability Research",
      "subtopicTitle": "CVE, Exploit-DB & Configuration Audits",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand CVE, Exploit-DB & Configuration Audits",
        "Apply SearchSploit in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m09-l01"
      ],
      "sections": [
        {
          "id": "cs-m09-l02-s1",
          "type": "heading",
          "title": "Manual Vulnerability Research"
        },
        {
          "id": "cs-m09-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers CVE, Exploit-DB & Configuration Audits. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m09-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m09-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using SearchSploit must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m09-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "searchsploit apache 2.4.49"
        }
      ],
      "lab": {
        "labId": "lab-m09-l02",
        "title": "Manual Research & Misconfiguration Checks Lab",
        "tool": "SearchSploit",
        "description": "Practice CVE, Exploit-DB & Configuration Audits in an isolated sandbox using SearchSploit.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of CVE, Exploit-DB & Configuration Audits.",
        "Practical workflow using SearchSploit in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m09-l02-task",
        "title": "Knowledge Checkpoint: Manual Research & Misconfiguration Checks",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m09-l02-q1",
            "question": "What does CVE stand for?",
            "options": [
              "Common Vulnerabilities and Exposures",
              "Central Verification Engine",
              "Cyber Vector Exploit",
              "Critical Value Estimate"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m09-l03",
      "lessonNumber": 3,
      "title": "CVSS Prioritization & Remediation",
      "topicTitle": "Report Writing & Risk Ratings",
      "subtopicTitle": "CVSS Scoring & Remediation Strategies",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand CVSS Scoring & Remediation Strategies",
        "Apply CVSS v3.1 in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m09-l02"
      ],
      "sections": [
        {
          "id": "cs-m09-l03-s1",
          "type": "heading",
          "title": "Report Writing & Risk Ratings"
        },
        {
          "id": "cs-m09-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers CVSS Scoring & Remediation Strategies. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m09-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m09-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using CVSS v3.1 must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m09-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "# Example CVSS Vector:\n# CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H (9.8 Critical)"
        }
      ],
      "lab": {
        "labId": "lab-m09-l03",
        "title": "CVSS Prioritization & Remediation Lab",
        "tool": "CVSS v3.1",
        "description": "Practice CVSS Scoring & Remediation Strategies in an isolated sandbox using CVSS v3.1.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of CVSS Scoring & Remediation Strategies.",
        "Practical workflow using CVSS v3.1 in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m09-l03-task",
        "title": "Knowledge Checkpoint: CVSS Prioritization & Remediation",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m09-l03-q1",
            "question": "Which CVSS score range is classified as Critical?",
            "options": [
              "0.1 - 3.9",
              "4.0 - 6.9",
              "7.0 - 8.9",
              "9.0 - 10.0"
            ],
            "correctAnswer": 3
          }
        ]
      }
    },
    {
      "id": "cs-m09-l04",
      "lessonNumber": 4,
      "title": "Asset Discovery & Attack Surface Mapping",
      "topicTitle": "Attack Surface & Asset Discovery",
      "subtopicTitle": "Shadow IT, Asset Inventory & Prioritization",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Shadow IT, Asset Inventory & Prioritization",
        "Apply Nmap / OpenVAS in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m09-l03"
      ],
      "sections": [
        {
          "id": "cs-m09-l04-s1",
          "type": "heading",
          "title": "Attack Surface & Asset Discovery"
        },
        {
          "id": "cs-m09-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Shadow IT, Asset Inventory & Prioritization. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m09-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m09-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Nmap / OpenVAS must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m09-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "nmap -sn 192.168.56.0/24 -oG live_hosts.txt"
        }
      ],
      "lab": {
        "labId": "lab-m09-l04",
        "title": "Asset Discovery & Attack Surface Mapping Lab",
        "tool": "Nmap / OpenVAS",
        "description": "Practice Shadow IT, Asset Inventory & Prioritization in an isolated sandbox using Nmap / OpenVAS.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Shadow IT, Asset Inventory & Prioritization.",
        "Practical workflow using Nmap / OpenVAS in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m09-l04-task",
        "title": "Knowledge Checkpoint: Asset Discovery & Attack Surface Mapping",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m09-l04-q1",
            "question": "Why is maintaining an accurate asset inventory critical before vulnerability scanning?",
            "options": [
              "Unknown assets cannot be patched or monitored",
              "It disables firewalls",
              "It deletes logs",
              "It skips authentication"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
