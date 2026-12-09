export const module19 = {
  "id": "cybersecurity-module-19",
  "courseId": "cybersecurity",
  "moduleNumber": 19,
  "title": "Security Operations & SOC",
  "description": "Learn SOC workflows, log aggregation, SIEM querying with Splunk and ELK, alert triage, and incident escalation.",
  "level": "Intermediate",
  "estimatedTime": "5 hours",
  "xp": 1150,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m19-l01",
      "lessonNumber": 1,
      "title": "Log Management & SIEM Triage with Splunk/ELK",
      "topicTitle": "SOC Roles, SIEM & Alert Triage",
      "subtopicTitle": "Splunk, ELK Stack & True vs False Positives",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Splunk, ELK Stack & True vs False Positives",
        "Apply Splunk & ELK in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m19-l01-s1",
          "type": "heading",
          "title": "SOC Roles, SIEM & Alert Triage"
        },
        {
          "id": "cs-m19-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers Splunk, ELK Stack & True vs False Positives. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m19-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m19-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Splunk & ELK must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m19-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "index=security sourcetype=auth_logs action=failure | stats count by src_ip | where count > 10"
        }
      ],
      "lab": {
        "labId": "lab-m19-l01",
        "title": "Log Management & SIEM Triage with Splunk/ELK Lab",
        "tool": "Splunk & ELK",
        "description": "Practice Splunk, ELK Stack & True vs False Positives in an isolated sandbox using Splunk & ELK.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Splunk, ELK Stack & True vs False Positives.",
        "Practical workflow using Splunk & ELK in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m19-l01-task",
        "title": "Knowledge Checkpoint: Log Management & SIEM Triage with Splunk/ELK",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m19-l01-q1",
            "question": "What is the primary purpose of a SIEM in a Security Operations Center?",
            "options": [
              "Centralize logs, correlate events, and alert on threats",
              "Host websites",
              "Compile binaries",
              "Replace firewalls"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m19-l02",
      "lessonNumber": 2,
      "title": "SOC Structure & Incident Playbooks",
      "topicTitle": "SOC Roles & Playbooks",
      "subtopicTitle": "Tier 1/2/3 Analysts & Escalation",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Tier 1/2/3 Analysts & Escalation",
        "Apply Splunk / ELK in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m19-l01"
      ],
      "sections": [
        {
          "id": "cs-m19-l02-s1",
          "type": "heading",
          "title": "SOC Roles & Playbooks"
        },
        {
          "id": "cs-m19-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers Tier 1/2/3 Analysts & Escalation. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m19-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m19-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Splunk / ELK must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m19-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# Tier 1: Triage -> Tier 2: Deep Investigation -> Tier 3: Threat Hunting"
        }
      ],
      "lab": {
        "labId": "lab-m19-l02",
        "title": "SOC Structure & Incident Playbooks Lab",
        "tool": "Splunk / ELK",
        "description": "Practice Tier 1/2/3 Analysts & Escalation in an isolated sandbox using Splunk / ELK.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Tier 1/2/3 Analysts & Escalation.",
        "Practical workflow using Splunk / ELK in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m19-l02-task",
        "title": "Knowledge Checkpoint: SOC Structure & Incident Playbooks",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m19-l02-q1",
            "question": "Which SOC tier typically performs initial alert triage and false-positive filtering?",
            "options": [
              "Tier 1 Analyst",
              "CISO",
              "External Auditor",
              "Database Admin"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m19-l03",
      "lessonNumber": 3,
      "title": "Writing SIEM Correlation Rules & Hunting",
      "topicTitle": "Alerting & Threat Hunting",
      "subtopicTitle": "Correlation Rules, UEBA & Dashboards",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Correlation Rules, UEBA & Dashboards",
        "Apply Splunk & ELK in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m19-l02"
      ],
      "sections": [
        {
          "id": "cs-m19-l03-s1",
          "type": "heading",
          "title": "Alerting & Threat Hunting"
        },
        {
          "id": "cs-m19-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers Correlation Rules, UEBA & Dashboards. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m19-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m19-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Splunk & ELK must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m19-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "sourcetype=firewall action=blocked | top 10 dst_port"
        }
      ],
      "lab": {
        "labId": "lab-m19-l03",
        "title": "Writing SIEM Correlation Rules & Hunting Lab",
        "tool": "Splunk & ELK",
        "description": "Practice Correlation Rules, UEBA & Dashboards in an isolated sandbox using Splunk & ELK.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Correlation Rules, UEBA & Dashboards.",
        "Practical workflow using Splunk & ELK in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m19-l03-task",
        "title": "Knowledge Checkpoint: Writing SIEM Correlation Rules & Hunting",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m19-l03-q1",
            "question": "What is Threat Hunting in a SOC?",
            "options": [
              "Proactively searching for hidden threats before alerts fire",
              "Waiting for user tickets",
              "Deleting old logs",
              "Disabling SIEM"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m19-l04",
      "lessonNumber": 4,
      "title": "Investigating Real-World SOC Alerts",
      "topicTitle": "SOC Case Studies",
      "subtopicTitle": "Brute-Force, Phishing & Lateral Movement Triage",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Brute-Force, Phishing & Lateral Movement Triage",
        "Apply Splunk / ELK in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m19-l03"
      ],
      "sections": [
        {
          "id": "cs-m19-l04-s1",
          "type": "heading",
          "title": "SOC Case Studies"
        },
        {
          "id": "cs-m19-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Brute-Force, Phishing & Lateral Movement Triage. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m19-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m19-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Splunk / ELK must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m19-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "index=auth status=failed | stats count by user, src_ip"
        }
      ],
      "lab": {
        "labId": "lab-m19-l04",
        "title": "Investigating Real-World SOC Alerts Lab",
        "tool": "Splunk / ELK",
        "description": "Practice Brute-Force, Phishing & Lateral Movement Triage in an isolated sandbox using Splunk / ELK.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Brute-Force, Phishing & Lateral Movement Triage.",
        "Practical workflow using Splunk / ELK in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m19-l04-task",
        "title": "Knowledge Checkpoint: Investigating Real-World SOC Alerts",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m19-l04-q1",
            "question": "A spike in failed logins from 50 countries for one user likely indicates:",
            "options": [
              "Credential stuffing or brute-force attack",
              "Normal backup",
              "DNS caching",
              "Printer jam"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
