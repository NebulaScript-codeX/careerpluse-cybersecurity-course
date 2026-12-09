export const module13 = {
  "id": "cybersecurity-module-13",
  "courseId": "cybersecurity",
  "moduleNumber": 13,
  "title": "Cloud Security",
  "description": "Master cloud shared responsibility, IAM least-privilege policies, storage/KMS encryption, and container/Kubernetes security.",
  "level": "Intermediate",
  "estimatedTime": "5 hours",
  "xp": 1100,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m13-l01",
      "lessonNumber": 1,
      "title": "Cloud Architecture & Shared Responsibility",
      "topicTitle": "Cloud Models & Shared Responsibility",
      "subtopicTitle": "IaaS, PaaS, SaaS & Responsibility Boundaries",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand IaaS, PaaS, SaaS & Responsibility Boundaries",
        "Apply AWS / Azure Sandbox in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m13-l01-s1",
          "type": "heading",
          "title": "Cloud Models & Shared Responsibility"
        },
        {
          "id": "cs-m13-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers IaaS, PaaS, SaaS & Responsibility Boundaries. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m13-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m13-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using AWS / Azure Sandbox must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m13-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# Customer is always responsible for:\n# - IAM & Access Control\n# - Data Encryption & Misconfigurations"
        }
      ],
      "lab": {
        "labId": "lab-m13-l01",
        "title": "Cloud Architecture & Shared Responsibility Lab",
        "tool": "AWS / Azure Sandbox",
        "description": "Practice IaaS, PaaS, SaaS & Responsibility Boundaries in an isolated sandbox using AWS / Azure Sandbox.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of IaaS, PaaS, SaaS & Responsibility Boundaries.",
        "Practical workflow using AWS / Azure Sandbox in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m13-l01-task",
        "title": "Knowledge Checkpoint: Cloud Architecture & Shared Responsibility",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m13-l01-q1",
            "question": "In IaaS, who is responsible for patching the guest operating system and configuring IAM?",
            "options": [
              "The Customer",
              "The Cloud Provider only",
              "The ISP",
              "The Browser Vendor"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m13-l02",
      "lessonNumber": 2,
      "title": "Securing Cloud IAM & Storage",
      "topicTitle": "Cloud Threats & IAM",
      "subtopicTitle": "Open Buckets, Least-Privilege IAM & KMS",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Open Buckets, Least-Privilege IAM & KMS",
        "Apply AWS CLI in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m13-l01"
      ],
      "sections": [
        {
          "id": "cs-m13-l02-s1",
          "type": "heading",
          "title": "Cloud Threats & IAM"
        },
        {
          "id": "cs-m13-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers Open Buckets, Least-Privilege IAM & KMS. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m13-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m13-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using AWS CLI must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m13-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# Block public access on an S3 bucket\naws s3api put-public-access-block --bucket my-lab-bucket --public-access-block-configuration BlockPublicAcls=true"
        }
      ],
      "lab": {
        "labId": "lab-m13-l02",
        "title": "Securing Cloud IAM & Storage Lab",
        "tool": "AWS CLI",
        "description": "Practice Open Buckets, Least-Privilege IAM & KMS in an isolated sandbox using AWS CLI.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Open Buckets, Least-Privilege IAM & KMS.",
        "Practical workflow using AWS CLI in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m13-l02-task",
        "title": "Knowledge Checkpoint: Securing Cloud IAM & Storage",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m13-l02-q1",
            "question": "What is one of the most common causes of cloud data breaches?",
            "options": [
              "Publicly misconfigured storage buckets",
              "Too much RAM",
              "Dark mode UI",
              "Static HTML"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m13-l03",
      "lessonNumber": 3,
      "title": "Securing Docker & Kubernetes Workloads",
      "topicTitle": "Container & Kubernetes Security",
      "subtopicTitle": "Docker Hardening & Pod Security",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Docker Hardening & Pod Security",
        "Apply Docker & Kubernetes in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m13-l02"
      ],
      "sections": [
        {
          "id": "cs-m13-l03-s1",
          "type": "heading",
          "title": "Container & Kubernetes Security"
        },
        {
          "id": "cs-m13-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers Docker Hardening & Pod Security. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m13-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m13-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Docker & Kubernetes must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m13-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "# Run container as non-root user in Dockerfile\nUSER node"
        }
      ],
      "lab": {
        "labId": "lab-m13-l03",
        "title": "Securing Docker & Kubernetes Workloads Lab",
        "tool": "Docker & Kubernetes",
        "description": "Practice Docker Hardening & Pod Security in an isolated sandbox using Docker & Kubernetes.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Docker Hardening & Pod Security.",
        "Practical workflow using Docker & Kubernetes in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m13-l03-task",
        "title": "Knowledge Checkpoint: Securing Docker & Kubernetes Workloads",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m13-l03-q1",
            "question": "Why should containers avoid running as the root user?",
            "options": [
              "To minimize impact if a container escape occurs",
              "To increase image size",
              "To disable networking",
              "To skip builds"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m13-l04",
      "lessonNumber": 4,
      "title": "Cloud Monitoring, Logging & Serverless Security",
      "topicTitle": "Serverless & Cloud Logging",
      "subtopicTitle": "CloudTrail, GuardDuty & Serverless Permissions",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand CloudTrail, GuardDuty & Serverless Permissions",
        "Apply AWS CloudTrail in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m13-l03"
      ],
      "sections": [
        {
          "id": "cs-m13-l04-s1",
          "type": "heading",
          "title": "Serverless & Cloud Logging"
        },
        {
          "id": "cs-m13-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers CloudTrail, GuardDuty & Serverless Permissions. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m13-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m13-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using AWS CloudTrail must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m13-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# Verify CloudTrail logging status\naws cloudtrail describe-trails"
        }
      ],
      "lab": {
        "labId": "lab-m13-l04",
        "title": "Cloud Monitoring, Logging & Serverless Security Lab",
        "tool": "AWS CloudTrail",
        "description": "Practice CloudTrail, GuardDuty & Serverless Permissions in an isolated sandbox using AWS CloudTrail.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of CloudTrail, GuardDuty & Serverless Permissions.",
        "Practical workflow using AWS CloudTrail in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m13-l04-task",
        "title": "Knowledge Checkpoint: Cloud Monitoring, Logging & Serverless Security",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m13-l04-q1",
            "question": "Which AWS service records API calls and account activity for security auditing?",
            "options": [
              "CloudTrail",
              "S3",
              "Route53",
              "EC2"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
