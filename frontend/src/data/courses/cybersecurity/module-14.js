export const module14 = {
  "id": "cybersecurity-module-14",
  "courseId": "cybersecurity",
  "moduleNumber": 14,
  "title": "DevSecOps & Secured SDLC",
  "description": "Embed security into every SDLC phase using threat modeling (STRIDE), SAST/DAST automation, SCA, and CI/CD security gates.",
  "level": "Intermediate",
  "estimatedTime": "4.5 hours",
  "xp": 1050,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m14-l01",
      "lessonNumber": 1,
      "title": "Threat Modeling with STRIDE",
      "topicTitle": "Secure SDLC & Threat Modeling",
      "subtopicTitle": "Shift-Left Security & STRIDE",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Shift-Left Security & STRIDE",
        "Apply Git / CI Pipeline in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m14-l01-s1",
          "type": "heading",
          "title": "Secure SDLC & Threat Modeling"
        },
        {
          "id": "cs-m14-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers Shift-Left Security & STRIDE. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m14-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m14-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Git / CI Pipeline must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m14-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# STRIDE Categories:\n# Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation of Privilege"
        }
      ],
      "lab": {
        "labId": "lab-m14-l01",
        "title": "Threat Modeling with STRIDE Lab",
        "tool": "Git / CI Pipeline",
        "description": "Practice Shift-Left Security & STRIDE in an isolated sandbox using Git / CI Pipeline.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Shift-Left Security & STRIDE.",
        "Practical workflow using Git / CI Pipeline in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m14-l01-task",
        "title": "Knowledge Checkpoint: Threat Modeling with STRIDE",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m14-l01-q1",
            "question": "What does \"Shift-Left\" mean in DevSecOps?",
            "options": [
              "Integrating security early in the development lifecycle",
              "Moving servers to another region",
              "Deleting old branches",
              "Delaying testing until production"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m14-l02",
      "lessonNumber": 2,
      "title": "Automating SAST, DAST & Dependency Checks",
      "topicTitle": "CI/CD Security Automation",
      "subtopicTitle": "SAST, DAST, SCA & Container Scanning",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand SAST, DAST, SCA & Container Scanning",
        "Apply OWASP ZAP & Docker in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m14-l01"
      ],
      "sections": [
        {
          "id": "cs-m14-l02-s1",
          "type": "heading",
          "title": "CI/CD Security Automation"
        },
        {
          "id": "cs-m14-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers SAST, DAST, SCA & Container Scanning. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m14-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m14-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using OWASP ZAP & Docker must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m14-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# Audit npm dependencies for known CVEs\nnpm audit --audit-level=high"
        }
      ],
      "lab": {
        "labId": "lab-m14-l02",
        "title": "Automating SAST, DAST & Dependency Checks Lab",
        "tool": "OWASP ZAP & Docker",
        "description": "Practice SAST, DAST, SCA & Container Scanning in an isolated sandbox using OWASP ZAP & Docker.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of SAST, DAST, SCA & Container Scanning.",
        "Practical workflow using OWASP ZAP & Docker in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m14-l02-task",
        "title": "Knowledge Checkpoint: Automating SAST, DAST & Dependency Checks",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m14-l02-q1",
            "question": "Which type of testing analyzes source code without executing the application?",
            "options": [
              "SAST (Static Application Security Testing)",
              "DAST",
              "Penetration Testing",
              "Social Engineering"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m14-l03",
      "lessonNumber": 3,
      "title": "Automated Secret Scanning & Code Reviews",
      "topicTitle": "Code Review & Dependency Scanning",
      "subtopicTitle": "SCA, Secret Scanning & Pre-commit Hooks",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand SCA, Secret Scanning & Pre-commit Hooks",
        "Apply Git / Gitleaks in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m14-l02"
      ],
      "sections": [
        {
          "id": "cs-m14-l03-s1",
          "type": "heading",
          "title": "Code Review & Dependency Scanning"
        },
        {
          "id": "cs-m14-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers SCA, Secret Scanning & Pre-commit Hooks. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m14-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m14-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Git / Gitleaks must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m14-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "gitleaks detect --source . --verbose"
        }
      ],
      "lab": {
        "labId": "lab-m14-l03",
        "title": "Automated Secret Scanning & Code Reviews Lab",
        "tool": "Git / Gitleaks",
        "description": "Practice SCA, Secret Scanning & Pre-commit Hooks in an isolated sandbox using Git / Gitleaks.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of SCA, Secret Scanning & Pre-commit Hooks.",
        "Practical workflow using Git / Gitleaks in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m14-l03-task",
        "title": "Knowledge Checkpoint: Automated Secret Scanning & Code Reviews",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m14-l03-q1",
            "question": "What does secret scanning in CI/CD prevent?",
            "options": [
              "Accidental commits of API keys and credentials",
              "Slow CSS",
              "Missing images",
              "DNS propagation"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m14-l04",
      "lessonNumber": 4,
      "title": "Securing Containers & Infrastructure as Code",
      "topicTitle": "Container & IaC Security",
      "subtopicTitle": "Dockerfile Hardening & Terraform Checks",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Dockerfile Hardening & Terraform Checks",
        "Apply Docker Bench / Trivy in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m14-l03"
      ],
      "sections": [
        {
          "id": "cs-m14-l04-s1",
          "type": "heading",
          "title": "Container & IaC Security"
        },
        {
          "id": "cs-m14-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Dockerfile Hardening & Terraform Checks. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m14-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m14-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Docker Bench / Trivy must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m14-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "trivy image myapp:latest"
        }
      ],
      "lab": {
        "labId": "lab-m14-l04",
        "title": "Securing Containers & Infrastructure as Code Lab",
        "tool": "Docker Bench / Trivy",
        "description": "Practice Dockerfile Hardening & Terraform Checks in an isolated sandbox using Docker Bench / Trivy.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Dockerfile Hardening & Terraform Checks.",
        "Practical workflow using Docker Bench / Trivy in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m14-l04-task",
        "title": "Knowledge Checkpoint: Securing Containers & Infrastructure as Code",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m14-l04-q1",
            "question": "Which tool scans container images for known OS and library vulnerabilities?",
            "options": [
              "Trivy",
              "Wireshark",
              "John the Ripper",
              "Aircrack-ng"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
