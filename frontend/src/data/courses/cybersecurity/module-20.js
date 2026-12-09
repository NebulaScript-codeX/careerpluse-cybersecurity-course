export const module20 = {
  "id": "cybersecurity-module-20",
  "courseId": "cybersecurity",
  "moduleNumber": 20,
  "title": "Digital Forensics & Incident Handling",
  "description": "Execute the SANS/NIST incident response lifecycle, disk/memory acquisition, Volatility RAM analysis, and IoC reporting.",
  "level": "Advanced",
  "estimatedTime": "5 hours",
  "xp": 1200,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m20-l01",
      "lessonNumber": 1,
      "title": "IR Lifecycle & Volatility Memory Analysis",
      "topicTitle": "Incident Response & Memory Forensics",
      "subtopicTitle": "IR Lifecycle, Chain of Custody & Volatility",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand IR Lifecycle, Chain of Custody & Volatility",
        "Apply Volatility in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m20-l01-s1",
          "type": "heading",
          "title": "Incident Response & Memory Forensics"
        },
        {
          "id": "cs-m20-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers IR Lifecycle, Chain of Custody & Volatility. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m20-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m20-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Volatility must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m20-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# List processes from a captured memory image\nvol -f memory.raw windows.pslist"
        }
      ],
      "lab": {
        "labId": "lab-m20-l01",
        "title": "IR Lifecycle & Volatility Memory Analysis Lab",
        "tool": "Volatility",
        "description": "Practice IR Lifecycle, Chain of Custody & Volatility in an isolated sandbox using Volatility.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of IR Lifecycle, Chain of Custody & Volatility.",
        "Practical workflow using Volatility in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m20-l01-task",
        "title": "Knowledge Checkpoint: IR Lifecycle & Volatility Memory Analysis",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m20-l01-q1",
            "question": "Which phase of the Incident Response lifecycle focuses on isolating affected systems to stop spread?",
            "options": [
              "Containment",
              "Preparation",
              "Lessons Learned",
              "Reconnaissance"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m20-l02",
      "lessonNumber": 2,
      "title": "Evidence Acquisition & Chain of Custody",
      "topicTitle": "Forensic Data Acquisition",
      "subtopicTitle": "Disk Imaging, RAM Capture & Chain of Custody",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Disk Imaging, RAM Capture & Chain of Custody",
        "Apply dd / FTK Imager in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m20-l01"
      ],
      "sections": [
        {
          "id": "cs-m20-l02-s1",
          "type": "heading",
          "title": "Forensic Data Acquisition"
        },
        {
          "id": "cs-m20-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers Disk Imaging, RAM Capture & Chain of Custody. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m20-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m20-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using dd / FTK Imager must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m20-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# Hash evidence immediately after acquisition\nsha256sum disk_image.dd > disk_image.sha256"
        }
      ],
      "lab": {
        "labId": "lab-m20-l02",
        "title": "Evidence Acquisition & Chain of Custody Lab",
        "tool": "dd / FTK Imager",
        "description": "Practice Disk Imaging, RAM Capture & Chain of Custody in an isolated sandbox using dd / FTK Imager.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Disk Imaging, RAM Capture & Chain of Custody.",
        "Practical workflow using dd / FTK Imager in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m20-l02-task",
        "title": "Knowledge Checkpoint: Evidence Acquisition & Chain of Custody",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m20-l02-q1",
            "question": "Why is hashing forensic evidence immediately after acquisition essential?",
            "options": [
              "To prove integrity and chain of custody",
              "To compress the file",
              "To delete malware",
              "To speed up boot"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m20-l03",
      "lessonNumber": 3,
      "title": "Disk Artifact & Timeline Analysis",
      "topicTitle": "Disk & Log Forensics",
      "subtopicTitle": "Deleted Files, Timeline Analysis & Autopsy",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Deleted Files, Timeline Analysis & Autopsy",
        "Apply Autopsy / Sleuth Kit in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m20-l02"
      ],
      "sections": [
        {
          "id": "cs-m20-l03-s1",
          "type": "heading",
          "title": "Disk & Log Forensics"
        },
        {
          "id": "cs-m20-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers Deleted Files, Timeline Analysis & Autopsy. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m20-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m20-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Autopsy / Sleuth Kit must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m20-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "# Always mount forensic images read-only\nmount -o ro,loop disk_image.dd /mnt/evidence"
        }
      ],
      "lab": {
        "labId": "lab-m20-l03",
        "title": "Disk Artifact & Timeline Analysis Lab",
        "tool": "Autopsy / Sleuth Kit",
        "description": "Practice Deleted Files, Timeline Analysis & Autopsy in an isolated sandbox using Autopsy / Sleuth Kit.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Deleted Files, Timeline Analysis & Autopsy.",
        "Practical workflow using Autopsy / Sleuth Kit in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m20-l03-task",
        "title": "Knowledge Checkpoint: Disk Artifact & Timeline Analysis",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m20-l03-q1",
            "question": "Why must forensic disk images be mounted read-only?",
            "options": [
              "To avoid altering timestamps or artifacts",
              "To enable writes",
              "To format the drive",
              "To run updates"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m20-l04",
      "lessonNumber": 4,
      "title": "Writing Executive & Technical IR Reports",
      "topicTitle": "Incident Documentation",
      "subtopicTitle": "Root Cause, Timeline & IoC Reporting",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Root Cause, Timeline & IoC Reporting",
        "Apply IR Playbook in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m20-l03"
      ],
      "sections": [
        {
          "id": "cs-m20-l04-s1",
          "type": "heading",
          "title": "Incident Documentation"
        },
        {
          "id": "cs-m20-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Root Cause, Timeline & IoC Reporting. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m20-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m20-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using IR Playbook must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m20-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# IR Report: Executive Summary, Timeline, Root Cause, IoCs, Lessons Learned"
        }
      ],
      "lab": {
        "labId": "lab-m20-l04",
        "title": "Writing Executive & Technical IR Reports Lab",
        "tool": "IR Playbook",
        "description": "Practice Root Cause, Timeline & IoC Reporting in an isolated sandbox using IR Playbook.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Root Cause, Timeline & IoC Reporting.",
        "Practical workflow using IR Playbook in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m20-l04-task",
        "title": "Knowledge Checkpoint: Writing Executive & Technical IR Reports",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m20-l04-q1",
            "question": "Which IR phase reviews what happened to improve future defenses?",
            "options": [
              "Lessons Learned",
              "Containment",
              "Eradication",
              "Identification"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
