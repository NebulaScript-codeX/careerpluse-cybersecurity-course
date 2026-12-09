export const module12 = {
  "id": "cybersecurity-module-12",
  "courseId": "cybersecurity",
  "moduleNumber": 12,
  "title": "Database Security",
  "description": "Protect relational and NoSQL databases through RBAC, encryption, SQL/NoSQL injection defense, and query auditing.",
  "level": "Intermediate",
  "estimatedTime": "4.5 hours",
  "xp": 1000,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m12-l01",
      "lessonNumber": 1,
      "title": "Database Architecture & Access Models",
      "topicTitle": "DB Basics & Architecture",
      "subtopicTitle": "RDBMS vs NoSQL & ACID Properties",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand RDBMS vs NoSQL & ACID Properties",
        "Apply PostgreSQL / MongoDB in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m12-l01-s1",
          "type": "heading",
          "title": "DB Basics & Architecture"
        },
        {
          "id": "cs-m12-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers RDBMS vs NoSQL & ACID Properties. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m12-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m12-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using PostgreSQL / MongoDB must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m12-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "-- Grant least-privilege read-only role\nGRANT SELECT ON app.reports TO readonly_analyst;"
        }
      ],
      "lab": {
        "labId": "lab-m12-l01",
        "title": "Database Architecture & Access Models Lab",
        "tool": "PostgreSQL / MongoDB",
        "description": "Practice RDBMS vs NoSQL & ACID Properties in an isolated sandbox using PostgreSQL / MongoDB.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of RDBMS vs NoSQL & ACID Properties.",
        "Practical workflow using PostgreSQL / MongoDB in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m12-l01-task",
        "title": "Knowledge Checkpoint: Database Architecture & Access Models",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m12-l01-q1",
            "question": "Which principle ensures database users only receive the minimum permissions required?",
            "options": [
              "Least Privilege",
              "Open Access",
              "Security by Obscurity",
              "Default Admin"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m12-l02",
      "lessonNumber": 2,
      "title": "Defending SQL & NoSQL Databases",
      "topicTitle": "Injection Attacks & Defense",
      "subtopicTitle": "SQLi, NoSQL Injection & Remediation",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand SQLi, NoSQL Injection & Remediation",
        "Apply SQLmap in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m12-l01"
      ],
      "sections": [
        {
          "id": "cs-m12-l02-s1",
          "type": "heading",
          "title": "Injection Attacks & Defense"
        },
        {
          "id": "cs-m12-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers SQLi, NoSQL Injection & Remediation. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m12-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m12-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using SQLmap must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m12-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "// Safe MongoDB query: cast input to String\nconst user = await User.findOne({ username: String(req.body.username) });"
        }
      ],
      "lab": {
        "labId": "lab-m12-l02",
        "title": "Defending SQL & NoSQL Databases Lab",
        "tool": "SQLmap",
        "description": "Practice SQLi, NoSQL Injection & Remediation in an isolated sandbox using SQLmap.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of SQLi, NoSQL Injection & Remediation.",
        "Practical workflow using SQLmap in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m12-l02-task",
        "title": "Knowledge Checkpoint: Defending SQL & NoSQL Databases",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m12-l02-q1",
            "question": "Why can passing raw JSON objects into MongoDB queries cause NoSQL injection?",
            "options": [
              "Attackers can inject query operators like $ne or $gt",
              "It slows down indexes",
              "It deletes collections",
              "It disables TLS"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m12-l03",
      "lessonNumber": 3,
      "title": "Database Encryption & Audit Logging",
      "topicTitle": "Hardening & Monitoring",
      "subtopicTitle": "Encryption at Rest/Transit & Query Auditing",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Encryption at Rest/Transit & Query Auditing",
        "Apply PostgreSQL / MongoDB in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m12-l02"
      ],
      "sections": [
        {
          "id": "cs-m12-l03-s1",
          "type": "heading",
          "title": "Hardening & Monitoring"
        },
        {
          "id": "cs-m12-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers Encryption at Rest/Transit & Query Auditing. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m12-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m12-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using PostgreSQL / MongoDB must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m12-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "-- Enable TLS connections in PostgreSQL\nSHOW ssl;"
        }
      ],
      "lab": {
        "labId": "lab-m12-l03",
        "title": "Database Encryption & Audit Logging Lab",
        "tool": "PostgreSQL / MongoDB",
        "description": "Practice Encryption at Rest/Transit & Query Auditing in an isolated sandbox using PostgreSQL / MongoDB.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Encryption at Rest/Transit & Query Auditing.",
        "Practical workflow using PostgreSQL / MongoDB in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m12-l03-task",
        "title": "Knowledge Checkpoint: Database Encryption & Audit Logging",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m12-l03-q1",
            "question": "What protects database backups if storage media is stolen?",
            "options": [
              "Encryption at rest",
              "Plaintext dumps",
              "Open ports",
              "Shared passwords"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m12-l04",
      "lessonNumber": 4,
      "title": "Preventing Data Leakage & Securing Backups",
      "topicTitle": "Backup Security & Data Leakage",
      "subtopicTitle": "Encrypted Backups, Masking & DLP",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Encrypted Backups, Masking & DLP",
        "Apply PostgreSQL / MongoDB in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m12-l03"
      ],
      "sections": [
        {
          "id": "cs-m12-l04-s1",
          "type": "heading",
          "title": "Backup Security & Data Leakage"
        },
        {
          "id": "cs-m12-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Encrypted Backups, Masking & DLP. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m12-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m12-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using PostgreSQL / MongoDB must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m12-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# Create an encrypted database backup\npg_dump mydb | gpg --symmetric --cipher-algo AES256 -o backup.sql.gpg"
        }
      ],
      "lab": {
        "labId": "lab-m12-l04",
        "title": "Preventing Data Leakage & Securing Backups Lab",
        "tool": "PostgreSQL / MongoDB",
        "description": "Practice Encrypted Backups, Masking & DLP in an isolated sandbox using PostgreSQL / MongoDB.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Encrypted Backups, Masking & DLP.",
        "Practical workflow using PostgreSQL / MongoDB in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m12-l04-task",
        "title": "Knowledge Checkpoint: Preventing Data Leakage & Securing Backups",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m12-l04-q1",
            "question": "What prevents unauthorized users from reading sensitive PII in non-production databases?",
            "options": [
              "Data masking & anonymization",
              "Open ports",
              "Plaintext CSVs",
              "Default passwords"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
