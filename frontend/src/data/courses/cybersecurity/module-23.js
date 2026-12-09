export const module23 = {
  "id": "cybersecurity-module-23",
  "courseId": "cybersecurity",
  "moduleNumber": 23,
  "title": "Governance, Risk & Compliance",
  "description": "Master security governance frameworks (ISO 27001, NIST CSF), qualitative/quantitative risk assessment, and compliance (GDPR, HIPAA, PCI-DSS).",
  "level": "Intermediate",
  "estimatedTime": "4 hours",
  "xp": 950,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m23-l01",
      "lessonNumber": 1,
      "title": "Frameworks, Risk Assessments & Compliance",
      "topicTitle": "GRC Frameworks & Compliance",
      "subtopicTitle": "ISO 27001, NIST CSF, Risk & Audits",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand ISO 27001, NIST CSF, Risk & Audits",
        "Apply GRC Matrix in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m23-l01-s1",
          "type": "heading",
          "title": "GRC Frameworks & Compliance"
        },
        {
          "id": "cs-m23-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers ISO 27001, NIST CSF, Risk & Audits. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m23-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m23-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using GRC Matrix must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m23-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# Risk Formula:\n# ALE (Annualized Loss Expectancy) = SLE x ARO"
        }
      ],
      "lab": {
        "labId": "lab-m23-l01",
        "title": "Frameworks, Risk Assessments & Compliance Lab",
        "tool": "GRC Matrix",
        "description": "Practice ISO 27001, NIST CSF, Risk & Audits in an isolated sandbox using GRC Matrix.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of ISO 27001, NIST CSF, Risk & Audits.",
        "Practical workflow using GRC Matrix in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m23-l01-task",
        "title": "Knowledge Checkpoint: Frameworks, Risk Assessments & Compliance",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m23-l01-q1",
            "question": "Which standard provides a widely adopted international framework for Information Security Management Systems (ISMS)?",
            "options": [
              "ISO 27001",
              "HTTP/2",
              "WPA3",
              "ICMP"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m23-l02",
      "lessonNumber": 2,
      "title": "Designing Enterprise Security Policies",
      "topicTitle": "Security Policies & Governance",
      "subtopicTitle": "COBIT, Leadership & Policy Lifecycle",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand COBIT, Leadership & Policy Lifecycle",
        "Apply Policy Framework in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m23-l01"
      ],
      "sections": [
        {
          "id": "cs-m23-l02-s1",
          "type": "heading",
          "title": "Security Policies & Governance"
        },
        {
          "id": "cs-m23-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers COBIT, Leadership & Policy Lifecycle. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m23-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m23-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Policy Framework must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m23-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# Hierarchy: Policies -> Standards -> Procedures -> Guidelines"
        }
      ],
      "lab": {
        "labId": "lab-m23-l02",
        "title": "Designing Enterprise Security Policies Lab",
        "tool": "Policy Framework",
        "description": "Practice COBIT, Leadership & Policy Lifecycle in an isolated sandbox using Policy Framework.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of COBIT, Leadership & Policy Lifecycle.",
        "Practical workflow using Policy Framework in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m23-l02-task",
        "title": "Knowledge Checkpoint: Designing Enterprise Security Policies",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m23-l02-q1",
            "question": "Which document defines mandatory high-level security rules for an organization?",
            "options": [
              "Security Policy",
              "Blog Post",
              "User Manual",
              "Marketing Flyer"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m23-l03",
      "lessonNumber": 3,
      "title": "Qualitative & Quantitative Risk Analysis",
      "topicTitle": "Risk Assessment Methodologies",
      "subtopicTitle": "Qualitative vs Quantitative Risk & Treatments",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Qualitative vs Quantitative Risk & Treatments",
        "Apply Risk Matrix in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m23-l02"
      ],
      "sections": [
        {
          "id": "cs-m23-l03-s1",
          "type": "heading",
          "title": "Risk Assessment Methodologies"
        },
        {
          "id": "cs-m23-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers Qualitative vs Quantitative Risk & Treatments. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m23-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m23-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Risk Matrix must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m23-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "# Risk Treatments: Mitigate, Transfer, Accept, Avoid"
        }
      ],
      "lab": {
        "labId": "lab-m23-l03",
        "title": "Qualitative & Quantitative Risk Analysis Lab",
        "tool": "Risk Matrix",
        "description": "Practice Qualitative vs Quantitative Risk & Treatments in an isolated sandbox using Risk Matrix.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Qualitative vs Quantitative Risk & Treatments.",
        "Practical workflow using Risk Matrix in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m23-l03-task",
        "title": "Knowledge Checkpoint: Qualitative & Quantitative Risk Analysis",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m23-l03-q1",
            "question": "Purchasing cyber insurance is an example of which risk treatment?",
            "options": [
              "Risk Transfer",
              "Risk Avoidance",
              "Risk Acceptance",
              "Risk Ignoring"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m23-l04",
      "lessonNumber": 4,
      "title": "Navigating GDPR, HIPAA & PCI-DSS",
      "topicTitle": "Compliance & Privacy Regulations",
      "subtopicTitle": "GDPR, HIPAA, PCI-DSS & Audits",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand GDPR, HIPAA, PCI-DSS & Audits",
        "Apply Compliance Checklist in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m23-l03"
      ],
      "sections": [
        {
          "id": "cs-m23-l04-s1",
          "type": "heading",
          "title": "Compliance & Privacy Regulations"
        },
        {
          "id": "cs-m23-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers GDPR, HIPAA, PCI-DSS & Audits. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m23-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m23-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Compliance Checklist must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m23-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# PCI-DSS applies to organizations handling payment card data"
        }
      ],
      "lab": {
        "labId": "lab-m23-l04",
        "title": "Navigating GDPR, HIPAA & PCI-DSS Lab",
        "tool": "Compliance Checklist",
        "description": "Practice GDPR, HIPAA, PCI-DSS & Audits in an isolated sandbox using Compliance Checklist.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of GDPR, HIPAA, PCI-DSS & Audits.",
        "Practical workflow using Compliance Checklist in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m23-l04-task",
        "title": "Knowledge Checkpoint: Navigating GDPR, HIPAA & PCI-DSS",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m23-l04-q1",
            "question": "Which regulation governs data protection and privacy for individuals in the EU?",
            "options": [
              "GDPR",
              "HIPAA",
              "PCI-DSS",
              "SOX"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
