export const module06 = {
  "id": "cybersecurity-module-06",
  "courseId": "cybersecurity",
  "moduleNumber": 6,
  "title": "Ethical Hacking (Exploitation)",
  "description": "Learn authorized penetration testing workflows, Metasploit, system exploitation, privilege escalation, and post-exploitation.",
  "level": "Intermediate",
  "estimatedTime": "5 hours",
  "xp": 1100,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m06-l01",
      "lessonNumber": 1,
      "title": "Rules of Engagement & Pentest Lifecycle",
      "topicTitle": "Pentest Process & Rules of Engagement",
      "subtopicTitle": "Scoping, Authorization & Pentest Phases",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Scoping, Authorization & Pentest Phases",
        "Apply Documentation in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m06-l01-s1",
          "type": "heading",
          "title": "Pentest Process & Rules of Engagement"
        },
        {
          "id": "cs-m06-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers Scoping, Authorization & Pentest Phases. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m06-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m06-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Documentation must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m06-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# Standard Engagement Checklist:\n# 1. Written Authorization\n# 2. Defined IP/Domain Scope\n# 3. Emergency Contact & Rollback"
        }
      ],
      "lab": {
        "labId": "lab-m06-l01",
        "title": "Rules of Engagement & Pentest Lifecycle Lab",
        "tool": "Documentation",
        "description": "Practice Scoping, Authorization & Pentest Phases in an isolated sandbox using Documentation.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Scoping, Authorization & Pentest Phases.",
        "Practical workflow using Documentation in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m06-l01-task",
        "title": "Knowledge Checkpoint: Rules of Engagement & Pentest Lifecycle",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m06-l01-q1",
            "question": "What is mandatory before performing any penetration test on a target system?",
            "options": [
              "Written authorization & scope",
              "Zero-day exploit",
              "Public disclosure",
              "VPN deactivation"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m06-l02",
      "lessonNumber": 2,
      "title": "Exploitation Frameworks with Metasploit",
      "topicTitle": "Metasploit Basics",
      "subtopicTitle": "Exploits, Payloads & Auxiliary Modules",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Exploits, Payloads & Auxiliary Modules",
        "Apply Metasploit in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m06-l01"
      ],
      "sections": [
        {
          "id": "cs-m06-l02-s1",
          "type": "heading",
          "title": "Metasploit Basics"
        },
        {
          "id": "cs-m06-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers Exploits, Payloads & Auxiliary Modules. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m06-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m06-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Metasploit must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m06-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "msfconsole -q\nsearch vsftpd\nuse exploit/unix/ftp/vsftpd_234_backdoor"
        }
      ],
      "lab": {
        "labId": "lab-m06-l02",
        "title": "Exploitation Frameworks with Metasploit Lab",
        "tool": "Metasploit",
        "description": "Practice Exploits, Payloads & Auxiliary Modules in an isolated sandbox using Metasploit.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Exploits, Payloads & Auxiliary Modules.",
        "Practical workflow using Metasploit in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m06-l02-task",
        "title": "Knowledge Checkpoint: Exploitation Frameworks with Metasploit",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m06-l02-q1",
            "question": "In Metasploit, what delivers the code that runs on the target after exploitation succeeds?",
            "options": [
              "Auxiliary",
              "Payload",
              "Encoder",
              "Banner"
            ],
            "correctAnswer": 1
          }
        ]
      }
    },
    {
      "id": "cs-m06-l03",
      "lessonNumber": 3,
      "title": "Linux & Windows Privilege Escalation",
      "topicTitle": "Privilege Escalation",
      "subtopicTitle": "SUID Binaries, Unpatched Services & Misconfigs",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand SUID Binaries, Unpatched Services & Misconfigs",
        "Apply Kali Linux in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m06-l02"
      ],
      "sections": [
        {
          "id": "cs-m06-l03-s1",
          "type": "heading",
          "title": "Privilege Escalation"
        },
        {
          "id": "cs-m06-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers SUID Binaries, Unpatched Services & Misconfigs. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m06-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m06-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Kali Linux must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m06-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "# Find SUID binaries on a lab VM\nfind / -perm -4000 -type f 2>/dev/null"
        }
      ],
      "lab": {
        "labId": "lab-m06-l03",
        "title": "Linux & Windows Privilege Escalation Lab",
        "tool": "Kali Linux",
        "description": "Practice SUID Binaries, Unpatched Services & Misconfigs in an isolated sandbox using Kali Linux.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of SUID Binaries, Unpatched Services & Misconfigs.",
        "Practical workflow using Kali Linux in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m06-l03-task",
        "title": "Knowledge Checkpoint: Linux & Windows Privilege Escalation",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m06-l03-q1",
            "question": "What does a SUID bit on a root-owned Linux binary allow?",
            "options": [
              "Execution with owner (root) privileges",
              "Automatic deletion",
              "Network encryption",
              "Read-only access"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m06-l04",
      "lessonNumber": 4,
      "title": "Post-Exploitation & Impact Analysis",
      "topicTitle": "Post-Exploitation",
      "subtopicTitle": "Persistence, Lateral Movement & Reporting",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Persistence, Lateral Movement & Reporting",
        "Apply Metasploit in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m06-l03"
      ],
      "sections": [
        {
          "id": "cs-m06-l04-s1",
          "type": "heading",
          "title": "Post-Exploitation"
        },
        {
          "id": "cs-m06-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Persistence, Lateral Movement & Reporting. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m06-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m06-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Metasploit must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m06-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# Document compromised host evidence cleanly\nid && hostname && ip addr"
        }
      ],
      "lab": {
        "labId": "lab-m06-l04",
        "title": "Post-Exploitation & Impact Analysis Lab",
        "tool": "Metasploit",
        "description": "Practice Persistence, Lateral Movement & Reporting in an isolated sandbox using Metasploit.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Persistence, Lateral Movement & Reporting.",
        "Practical workflow using Metasploit in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m06-l04-task",
        "title": "Knowledge Checkpoint: Post-Exploitation & Impact Analysis",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m06-l04-q1",
            "question": "What is the primary purpose of post-exploitation in an authorized pentest?",
            "options": [
              "Demonstrate business impact for remediation",
              "Destroy server data",
              "Install miners",
              "Hide from the client"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
