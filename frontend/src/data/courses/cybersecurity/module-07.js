export const module07 = {
  "id": "cybersecurity-module-07",
  "courseId": "cybersecurity",
  "moduleNumber": 7,
  "title": "Web Application Security (Web Pentesting)",
  "description": "Master HTTP(S), OWASP Top 10 vulnerabilities (SQLi, XSS, CSRF, Broken Auth), and web testing with Burp Suite and OWASP ZAP.",
  "level": "Intermediate",
  "estimatedTime": "5.5 hours",
  "xp": 1200,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m07-l01",
      "lessonNumber": 1,
      "title": "HTTP(S) Architecture & Session Security",
      "topicTitle": "Web Fundamentals & HTTP(S)",
      "subtopicTitle": "Requests, Responses, Cookies & Sessions",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Requests, Responses, Cookies & Sessions",
        "Apply Burp Suite in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m07-l01-s1",
          "type": "heading",
          "title": "Web Fundamentals & HTTP(S)"
        },
        {
          "id": "cs-m07-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers Requests, Responses, Cookies & Sessions. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m07-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m07-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Burp Suite must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m07-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "GET /api/profile HTTP/1.1\nHost: lab.local\nCookie: session=abc123; HttpOnly; Secure"
        }
      ],
      "lab": {
        "labId": "lab-m07-l01",
        "title": "HTTP(S) Architecture & Session Security Lab",
        "tool": "Burp Suite",
        "description": "Practice Requests, Responses, Cookies & Sessions in an isolated sandbox using Burp Suite.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Requests, Responses, Cookies & Sessions.",
        "Practical workflow using Burp Suite in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m07-l01-task",
        "title": "Knowledge Checkpoint: HTTP(S) Architecture & Session Security",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m07-l01-q1",
            "question": "Which cookie attribute prevents client-side JavaScript from reading a session cookie?",
            "options": [
              "Secure",
              "HttpOnly",
              "Domain",
              "Max-Age"
            ],
            "correctAnswer": 1
          }
        ]
      }
    },
    {
      "id": "cs-m07-l02",
      "lessonNumber": 2,
      "title": "SQL & Command Injection Exploitation & Defense",
      "topicTitle": "Injection Attacks",
      "subtopicTitle": "SQL Injection, Command Injection & SQLmap",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand SQL Injection, Command Injection & SQLmap",
        "Apply SQLmap in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m07-l01"
      ],
      "sections": [
        {
          "id": "cs-m07-l02-s1",
          "type": "heading",
          "title": "Injection Attacks"
        },
        {
          "id": "cs-m07-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers SQL Injection, Command Injection & SQLmap. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m07-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m07-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using SQLmap must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m07-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# Authorized lab SQLi verification\nsqlmap -u \"http://192.168.56.101/item?id=1\" --batch --dbs"
        }
      ],
      "lab": {
        "labId": "lab-m07-l02",
        "title": "SQL & Command Injection Exploitation & Defense Lab",
        "tool": "SQLmap",
        "description": "Practice SQL Injection, Command Injection & SQLmap in an isolated sandbox using SQLmap.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of SQL Injection, Command Injection & SQLmap.",
        "Practical workflow using SQLmap in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m07-l02-task",
        "title": "Knowledge Checkpoint: SQL & Command Injection Exploitation & Defense",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m07-l02-q1",
            "question": "Which tool automates SQL injection detection and database enumeration in authorized labs?",
            "options": [
              "SQLmap",
              "Wireshark",
              "Ghidra",
              "Hashcat"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m07-l03",
      "lessonNumber": 3,
      "title": "Understanding & Mitigating XSS",
      "topicTitle": "Cross-Site Scripting (XSS)",
      "subtopicTitle": "Reflected, Stored, DOM XSS & CSP",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Reflected, Stored, DOM XSS & CSP",
        "Apply Burp Suite / OWASP ZAP in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m07-l02"
      ],
      "sections": [
        {
          "id": "cs-m07-l03-s1",
          "type": "heading",
          "title": "Cross-Site Scripting (XSS)"
        },
        {
          "id": "cs-m07-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers Reflected, Stored, DOM XSS & CSP. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m07-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m07-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Burp Suite / OWASP ZAP must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m07-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "Content-Security-Policy: default-src 'self'; script-src 'self'"
        }
      ],
      "lab": {
        "labId": "lab-m07-l03",
        "title": "Understanding & Mitigating XSS Lab",
        "tool": "Burp Suite / OWASP ZAP",
        "description": "Practice Reflected, Stored, DOM XSS & CSP in an isolated sandbox using Burp Suite / OWASP ZAP.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Reflected, Stored, DOM XSS & CSP.",
        "Practical workflow using Burp Suite / OWASP ZAP in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m07-l03-task",
        "title": "Knowledge Checkpoint: Understanding & Mitigating XSS",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m07-l03-q1",
            "question": "Which XSS type is persisted in a database and served to every user viewing that page?",
            "options": [
              "Reflected XSS",
              "Stored XSS",
              "Self XSS",
              "Blind SQLi"
            ],
            "correctAnswer": 1
          }
        ]
      }
    },
    {
      "id": "cs-m07-l04",
      "lessonNumber": 4,
      "title": "Intercepting & Testing with Burp Suite & ZAP",
      "topicTitle": "Web Testing Tools",
      "subtopicTitle": "Burp Suite Proxy, Repeater & OWASP ZAP",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Burp Suite Proxy, Repeater & OWASP ZAP",
        "Apply Burp Suite & OWASP ZAP in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m07-l03"
      ],
      "sections": [
        {
          "id": "cs-m07-l04-s1",
          "type": "heading",
          "title": "Web Testing Tools"
        },
        {
          "id": "cs-m07-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Burp Suite Proxy, Repeater & OWASP ZAP. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m07-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m07-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Burp Suite & OWASP ZAP must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m07-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# Burp Suite workflow:\n# 1. Configure browser proxy 127.0.0.1:8080\n# 2. Intercept request -> Send to Repeater"
        }
      ],
      "lab": {
        "labId": "lab-m07-l04",
        "title": "Intercepting & Testing with Burp Suite & ZAP Lab",
        "tool": "Burp Suite & OWASP ZAP",
        "description": "Practice Burp Suite Proxy, Repeater & OWASP ZAP in an isolated sandbox using Burp Suite & OWASP ZAP.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Burp Suite Proxy, Repeater & OWASP ZAP.",
        "Practical workflow using Burp Suite & OWASP ZAP in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m07-l04-task",
        "title": "Knowledge Checkpoint: Intercepting & Testing with Burp Suite & ZAP",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m07-l04-q1",
            "question": "Which Burp Suite tab lets you manually modify and resend an HTTP request?",
            "options": [
              "Repeater",
              "Decoder",
              "Logger",
              "Dashboard"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
