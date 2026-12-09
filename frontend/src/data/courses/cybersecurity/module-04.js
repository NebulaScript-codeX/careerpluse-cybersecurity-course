export const module04 = {
  "id": "cybersecurity-module-04",
  "courseId": "cybersecurity",
  "moduleNumber": 4,
  "title": "Programming for Security",
  "description": "Learn Python, Bash, and PowerShell scripting for security automation, reconnaissance, log parsing, and secure coding principles.",
  "level": "Beginner",
  "estimatedTime": "5 hours",
  "xp": 950,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m04-l01",
      "lessonNumber": 1,
      "title": "Python Core Syntax for Security",
      "topicTitle": "Python Fundamentals",
      "subtopicTitle": "Variables, Control Flow, Functions & Data Structures",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Variables, Control Flow, Functions & Data Structures",
        "Apply Python 3 in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m04-l01-s1",
          "type": "heading",
          "title": "Python Fundamentals"
        },
        {
          "id": "cs-m04-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers Variables, Control Flow, Functions & Data Structures. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m04-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m04-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Python 3 must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m04-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "ports = [22, 80, 443]\nfor p in ports:\n    print(f\"Checking port {p}\")"
        }
      ],
      "lab": {
        "labId": "lab-m04-l01",
        "title": "Python Core Syntax for Security Lab",
        "tool": "Python 3",
        "description": "Practice Variables, Control Flow, Functions & Data Structures in an isolated sandbox using Python 3.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Variables, Control Flow, Functions & Data Structures.",
        "Practical workflow using Python 3 in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m04-l01-task",
        "title": "Knowledge Checkpoint: Python Core Syntax for Security",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m04-l01-q1",
            "question": "Which Python data structure stores key-value pairs for fast lookup?",
            "options": [
              "List",
              "Tuple",
              "Dictionary",
              "Set"
            ],
            "correctAnswer": 2
          }
        ]
      }
    },
    {
      "id": "cs-m04-l02",
      "lessonNumber": 2,
      "title": "Log Parsing with Regex & JSON",
      "topicTitle": "Working with Data",
      "subtopicTitle": "File I/O, Regex & JSON/XML Parsing",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand File I/O, Regex & JSON/XML Parsing",
        "Apply Python 3 in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m04-l01"
      ],
      "sections": [
        {
          "id": "cs-m04-l02-s1",
          "type": "heading",
          "title": "Working with Data"
        },
        {
          "id": "cs-m04-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers File I/O, Regex & JSON/XML Parsing. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m04-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m04-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Python 3 must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m04-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "import re\nips = re.findall(r\"\\b\\d{1,3}(?:\\.\\d{1,3}){3}\\b\", log_line)"
        }
      ],
      "lab": {
        "labId": "lab-m04-l02",
        "title": "Log Parsing with Regex & JSON Lab",
        "tool": "Python 3",
        "description": "Practice File I/O, Regex & JSON/XML Parsing in an isolated sandbox using Python 3.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of File I/O, Regex & JSON/XML Parsing.",
        "Practical workflow using Python 3 in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m04-l02-task",
        "title": "Knowledge Checkpoint: Log Parsing with Regex & JSON",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m04-l02-q1",
            "question": "Which Python module provides regular expression matching?",
            "options": [
              "os",
              "re",
              "sys",
              "math"
            ],
            "correctAnswer": 1
          }
        ]
      }
    },
    {
      "id": "cs-m04-l03",
      "lessonNumber": 3,
      "title": "Building Automated Recon Scripts",
      "topicTitle": "Scripting for Reconnaissance",
      "subtopicTitle": "socket, requests & scapy",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand socket, requests & scapy",
        "Apply Python (socket/requests) in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m04-l02"
      ],
      "sections": [
        {
          "id": "cs-m04-l03-s1",
          "type": "heading",
          "title": "Scripting for Reconnaissance"
        },
        {
          "id": "cs-m04-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers socket, requests & scapy. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m04-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m04-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Python (socket/requests) must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m04-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "import socket\ns = socket.socket()\ns.settimeout(1.0)\nresult = s.connect_ex((\"127.0.0.1\", 80))"
        }
      ],
      "lab": {
        "labId": "lab-m04-l03",
        "title": "Building Automated Recon Scripts Lab",
        "tool": "Python (socket/requests)",
        "description": "Practice socket, requests & scapy in an isolated sandbox using Python (socket/requests).",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of socket, requests & scapy.",
        "Practical workflow using Python (socket/requests) in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m04-l03-task",
        "title": "Knowledge Checkpoint: Building Automated Recon Scripts",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m04-l03-q1",
            "question": "Which Python library is commonly used for crafting and sniffing custom network packets?",
            "options": [
              "scapy",
              "flask",
              "pandas",
              "pytest"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m04-l04",
      "lessonNumber": 4,
      "title": "Writing Injection-Safe Code",
      "topicTitle": "Secure Coding Principles",
      "subtopicTitle": "Input Validation, Error Handling & Secret Management",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Input Validation, Error Handling & Secret Management",
        "Apply Python 3 in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m04-l03"
      ],
      "sections": [
        {
          "id": "cs-m04-l04-s1",
          "type": "heading",
          "title": "Secure Coding Principles"
        },
        {
          "id": "cs-m04-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Input Validation, Error Handling & Secret Management. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m04-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m04-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Python 3 must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m04-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# Use parameterized queries instead of string concatenation\ncursor.execute(\"SELECT * FROM users WHERE id = ?\", (user_id,))"
        }
      ],
      "lab": {
        "labId": "lab-m04-l04",
        "title": "Writing Injection-Safe Code Lab",
        "tool": "Python 3",
        "description": "Practice Input Validation, Error Handling & Secret Management in an isolated sandbox using Python 3.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Input Validation, Error Handling & Secret Management.",
        "Practical workflow using Python 3 in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m04-l04-task",
        "title": "Knowledge Checkpoint: Writing Injection-Safe Code",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m04-l04-q1",
            "question": "What is the most effective defense against SQL Injection in application code?",
            "options": [
              "Parameterized queries",
              "Base64 encoding",
              "Client-side alerts",
              "Hiding table names"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
