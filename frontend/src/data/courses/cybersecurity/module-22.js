export const module22 = {
  "id": "cybersecurity-module-22",
  "courseId": "cybersecurity",
  "moduleNumber": 22,
  "title": "Advanced Attack & Defense",
  "description": "Synthesize Red Team adversary emulation, MITRE ATT&CK mapping, Blue Team EDR/SOAR defenses, and Purple Team exercises.",
  "level": "Expert",
  "estimatedTime": "5.5 hours",
  "xp": 1350,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m22-l01",
      "lessonNumber": 1,
      "title": "MITRE ATT&CK & Purple Team Operations",
      "topicTitle": "Adversary Emulation & Purple Teaming",
      "subtopicTitle": "MITRE ATT&CK, Red Team & Blue Team",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand MITRE ATT&CK, Red Team & Blue Team",
        "Apply MITRE ATT&CK / EDR in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m22-l01-s1",
          "type": "heading",
          "title": "Adversary Emulation & Purple Teaming"
        },
        {
          "id": "cs-m22-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers MITRE ATT&CK, Red Team & Blue Team. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m22-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m22-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using MITRE ATT&CK / EDR must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m22-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# Map detection rule to MITRE ATT&CK Technique:\n# T1059.001 - Command and Scripting Interpreter: PowerShell"
        }
      ],
      "lab": {
        "labId": "lab-m22-l01",
        "title": "MITRE ATT&CK & Purple Team Operations Lab",
        "tool": "MITRE ATT&CK / EDR",
        "description": "Practice MITRE ATT&CK, Red Team & Blue Team in an isolated sandbox using MITRE ATT&CK / EDR.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of MITRE ATT&CK, Red Team & Blue Team.",
        "Practical workflow using MITRE ATT&CK / EDR in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m22-l01-task",
        "title": "Knowledge Checkpoint: MITRE ATT&CK & Purple Team Operations",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m22-l01-q1",
            "question": "What is the goal of Purple Teaming?",
            "options": [
              "Combine Red and Blue teams to improve detection and response",
              "Eliminate logging",
              "Disable EDR",
              "Skip reporting"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m22-l02",
      "lessonNumber": 2,
      "title": "Planning & Executing Red Team Operations",
      "topicTitle": "Red Team Methodologies",
      "subtopicTitle": "Full-Scope Adversary Simulation & OpSec",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Full-Scope Adversary Simulation & OpSec",
        "Apply C2 Framework (Lab) in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m22-l01"
      ],
      "sections": [
        {
          "id": "cs-m22-l02-s1",
          "type": "heading",
          "title": "Red Team Methodologies"
        },
        {
          "id": "cs-m22-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers Full-Scope Adversary Simulation & OpSec. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m22-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m22-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using C2 Framework (Lab) must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m22-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# Red Team Phases: Recon -> Initial Access -> Lateral Movement -> Objective"
        }
      ],
      "lab": {
        "labId": "lab-m22-l02",
        "title": "Planning & Executing Red Team Operations Lab",
        "tool": "C2 Framework (Lab)",
        "description": "Practice Full-Scope Adversary Simulation & OpSec in an isolated sandbox using C2 Framework (Lab).",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Full-Scope Adversary Simulation & OpSec.",
        "Practical workflow using C2 Framework (Lab) in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m22-l02-task",
        "title": "Knowledge Checkpoint: Planning & Executing Red Team Operations",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m22-l02-q1",
            "question": "How does Red Teaming differ from a standard vulnerability scan?",
            "options": [
              "It simulates real-world multi-stage adversary TTPs",
              "It only checks open ports",
              "It skips authorization",
              "It uses no tools"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m22-l03",
      "lessonNumber": 3,
      "title": "Blue Team Detection & SOAR Automation",
      "topicTitle": "Blue Team Defenses & SOAR",
      "subtopicTitle": "EDR, Detection Engineering & Automated Playbooks",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand EDR, Detection Engineering & Automated Playbooks",
        "Apply EDR & SOAR in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m22-l02"
      ],
      "sections": [
        {
          "id": "cs-m22-l03-s1",
          "type": "heading",
          "title": "Blue Team Defenses & SOAR"
        },
        {
          "id": "cs-m22-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers EDR, Detection Engineering & Automated Playbooks. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m22-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m22-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using EDR & SOAR must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m22-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "# SOAR Playbook: Alert -> Enrich IP -> Isolate Host -> Notify Analyst"
        }
      ],
      "lab": {
        "labId": "lab-m22-l03",
        "title": "Blue Team Detection & SOAR Automation Lab",
        "tool": "EDR & SOAR",
        "description": "Practice EDR, Detection Engineering & Automated Playbooks in an isolated sandbox using EDR & SOAR.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of EDR, Detection Engineering & Automated Playbooks.",
        "Practical workflow using EDR & SOAR in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m22-l03-task",
        "title": "Knowledge Checkpoint: Blue Team Detection & SOAR Automation",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m22-l03-q1",
            "question": "What does SOAR stand for in modern security operations?",
            "options": [
              "Security Orchestration, Automation, and Response",
              "System Output and Recovery",
              "Secure Open Access Routing",
              "Static Object Analysis"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m22-l04",
      "lessonNumber": 4,
      "title": "Disrupting Complex APT Attack Chains",
      "topicTitle": "Attack Chains & Defense Strategies",
      "subtopicTitle": "Breaking Multi-Stage APT Chains",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Breaking Multi-Stage APT Chains",
        "Apply MITRE ATT&CK in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m22-l03"
      ],
      "sections": [
        {
          "id": "cs-m22-l04-s1",
          "type": "heading",
          "title": "Attack Chains & Defense Strategies"
        },
        {
          "id": "cs-m22-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Breaking Multi-Stage APT Chains. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m22-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m22-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using MITRE ATT&CK must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m22-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# Defense-in-Depth breaks attack chains at multiple stages"
        }
      ],
      "lab": {
        "labId": "lab-m22-l04",
        "title": "Disrupting Complex APT Attack Chains Lab",
        "tool": "MITRE ATT&CK",
        "description": "Practice Breaking Multi-Stage APT Chains in an isolated sandbox using MITRE ATT&CK.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Breaking Multi-Stage APT Chains.",
        "Practical workflow using MITRE ATT&CK in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m22-l04-task",
        "title": "Knowledge Checkpoint: Disrupting Complex APT Attack Chains",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m22-l04-q1",
            "question": "Why is Defense-in-Depth effective against APTs?",
            "options": [
              "Multiple independent controls slow and expose attackers",
              "It relies on a single firewall",
              "It disables logging",
              "It removes passwords"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
