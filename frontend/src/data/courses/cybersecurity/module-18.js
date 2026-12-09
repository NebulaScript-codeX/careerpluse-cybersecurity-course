export const module18 = {
  "id": "cybersecurity-module-18",
  "courseId": "cybersecurity",
  "moduleNumber": 18,
  "title": "Bug Bounty & Responsible Disclosure",
  "description": "Navigate bug bounty platforms, scope rules, Vulnerability Disclosure Policies (VDPs), and high-impact report writing.",
  "level": "Advanced",
  "estimatedTime": "3.5 hours",
  "xp": 900,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m18-l01",
      "lessonNumber": 1,
      "title": "Navigating Scopes & Writing Bounty Reports",
      "topicTitle": "Bug Bounty Ecosystem & VDPs",
      "subtopicTitle": "Scopes, Platforms & Responsible Disclosure",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Scopes, Platforms & Responsible Disclosure",
        "Apply Bug Bounty Simulation in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m18-l01-s1",
          "type": "heading",
          "title": "Bug Bounty Ecosystem & VDPs"
        },
        {
          "id": "cs-m18-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers Scopes, Platforms & Responsible Disclosure. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m18-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m18-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Bug Bounty Simulation must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m18-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# Good Report Structure:\n# 1. Summary & Severity\n# 2. Steps to Reproduce\n# 3. Impact & Remediation"
        }
      ],
      "lab": {
        "labId": "lab-m18-l01",
        "title": "Navigating Scopes & Writing Bounty Reports Lab",
        "tool": "Bug Bounty Simulation",
        "description": "Practice Scopes, Platforms & Responsible Disclosure in an isolated sandbox using Bug Bounty Simulation.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Scopes, Platforms & Responsible Disclosure.",
        "Practical workflow using Bug Bounty Simulation in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m18-l01-task",
        "title": "Knowledge Checkpoint: Navigating Scopes & Writing Bounty Reports",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m18-l01-q1",
            "question": "What should a researcher do if they discover a vulnerability outside the defined bug bounty scope?",
            "options": [
              "Stop testing immediately and do not exploit it",
              "Exploit it anyway",
              "Publish it on social media",
              "Sell it online"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m18-l02",
      "lessonNumber": 2,
      "title": "Understanding VDPs & Safe Harbor",
      "topicTitle": "Vulnerability Disclosure Policies",
      "subtopicTitle": "Safe Harbor, SLAs & Triage",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Safe Harbor, SLAs & Triage",
        "Apply HackerOne / Bugcrowd in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m18-l01"
      ],
      "sections": [
        {
          "id": "cs-m18-l02-s1",
          "type": "heading",
          "title": "Vulnerability Disclosure Policies"
        },
        {
          "id": "cs-m18-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers Safe Harbor, SLAs & Triage. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m18-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m18-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using HackerOne / Bugcrowd must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m18-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# VDP Key Elements: In-Scope Assets, Out-of-Scope, Safe Harbor"
        }
      ],
      "lab": {
        "labId": "lab-m18-l02",
        "title": "Understanding VDPs & Safe Harbor Lab",
        "tool": "HackerOne / Bugcrowd",
        "description": "Practice Safe Harbor, SLAs & Triage in an isolated sandbox using HackerOne / Bugcrowd.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Safe Harbor, SLAs & Triage.",
        "Practical workflow using HackerOne / Bugcrowd in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m18-l02-task",
        "title": "Knowledge Checkpoint: Understanding VDPs & Safe Harbor",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m18-l02-q1",
            "question": "What does \"Safe Harbor\" in a VDP protect?",
            "options": [
              "Researchers testing in good faith within scope",
              "Malicious ransomware",
              "Out-of-scope DDoS",
              "Data leaks"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m18-l03",
      "lessonNumber": 3,
      "title": "Crafting Clear PoCs & Impact Statements",
      "topicTitle": "Writing High-Impact Reports",
      "subtopicTitle": "PoC, CVSS & Remediation Guidance",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand PoC, CVSS & Remediation Guidance",
        "Apply Markdown / Burp Suite in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m18-l02"
      ],
      "sections": [
        {
          "id": "cs-m18-l03-s1",
          "type": "heading",
          "title": "Writing High-Impact Reports"
        },
        {
          "id": "cs-m18-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers PoC, CVSS & Remediation Guidance. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m18-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m18-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Markdown / Burp Suite must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m18-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "# Always include reproducible curl/HTTP steps and business impact"
        }
      ],
      "lab": {
        "labId": "lab-m18-l03",
        "title": "Crafting Clear PoCs & Impact Statements Lab",
        "tool": "Markdown / Burp Suite",
        "description": "Practice PoC, CVSS & Remediation Guidance in an isolated sandbox using Markdown / Burp Suite.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of PoC, CVSS & Remediation Guidance.",
        "Practical workflow using Markdown / Burp Suite in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m18-l03-task",
        "title": "Knowledge Checkpoint: Crafting Clear PoCs & Impact Statements",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m18-l03-q1",
            "question": "Why do triage teams reject vague vulnerability reports?",
            "options": [
              "Lack of reproducible steps and clear impact",
              "Too much detail",
              "Using Markdown",
              "Including screenshots"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m18-l04",
      "lessonNumber": 4,
      "title": "Mock Bug Bounty Target Assessment",
      "topicTitle": "Hands-on Bounty Simulation",
      "subtopicTitle": "Scope Verification & Responsible Submission",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Scope Verification & Responsible Submission",
        "Apply OWASP ZAP / Burp Suite in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m18-l03"
      ],
      "sections": [
        {
          "id": "cs-m18-l04-s1",
          "type": "heading",
          "title": "Hands-on Bounty Simulation"
        },
        {
          "id": "cs-m18-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Scope Verification & Responsible Submission. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m18-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m18-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using OWASP ZAP / Burp Suite must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m18-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# Verify target domain matches in-scope wildcard before testing"
        }
      ],
      "lab": {
        "labId": "lab-m18-l04",
        "title": "Mock Bug Bounty Target Assessment Lab",
        "tool": "OWASP ZAP / Burp Suite",
        "description": "Practice Scope Verification & Responsible Submission in an isolated sandbox using OWASP ZAP / Burp Suite.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Scope Verification & Responsible Submission.",
        "Practical workflow using OWASP ZAP / Burp Suite in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m18-l04-task",
        "title": "Knowledge Checkpoint: Mock Bug Bounty Target Assessment",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m18-l04-q1",
            "question": "What is the first step before testing any bug bounty target?",
            "options": [
              "Verify exact in-scope assets and rules",
              "Run aggressive DoS",
              "Brute-force admin",
              "Share on Twitter"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
