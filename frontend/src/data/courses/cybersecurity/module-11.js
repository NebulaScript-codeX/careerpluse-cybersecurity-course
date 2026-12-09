export const module11 = {
  "id": "cybersecurity-module-11",
  "courseId": "cybersecurity",
  "moduleNumber": 11,
  "title": "API Security",
  "description": "Secure and test REST/GraphQL APIs against the OWASP API Security Top 10, including BOLA, JWT flaws, and SSRF.",
  "level": "Intermediate",
  "estimatedTime": "4.5 hours",
  "xp": 1050,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m11-l01",
      "lessonNumber": 1,
      "title": "Modern API Architecture",
      "topicTitle": "API Fundamentals",
      "subtopicTitle": "REST, JSON, HTTP Methods & Status Codes",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand REST, JSON, HTTP Methods & Status Codes",
        "Apply Postman / curl in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m11-l01-s1",
          "type": "heading",
          "title": "API Fundamentals"
        },
        {
          "id": "cs-m11-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers REST, JSON, HTTP Methods & Status Codes. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m11-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m11-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Postman / curl must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m11-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "curl -i -H \"Authorization: Bearer <token>\" http://lab.local/api/v1/users/101"
        }
      ],
      "lab": {
        "labId": "lab-m11-l01",
        "title": "Modern API Architecture Lab",
        "tool": "Postman / curl",
        "description": "Practice REST, JSON, HTTP Methods & Status Codes in an isolated sandbox using Postman / curl.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of REST, JSON, HTTP Methods & Status Codes.",
        "Practical workflow using Postman / curl in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m11-l01-task",
        "title": "Knowledge Checkpoint: Modern API Architecture",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m11-l01-q1",
            "question": "Which HTTP status code indicates a request lacks valid authentication credentials?",
            "options": [
              "200 OK",
              "401 Unauthorized",
              "404 Not Found",
              "500 Server Error"
            ],
            "correctAnswer": 1
          }
        ]
      }
    },
    {
      "id": "cs-m11-l02",
      "lessonNumber": 2,
      "title": "Testing for BOLA & SSRF",
      "topicTitle": "OWASP API Security Top 10",
      "subtopicTitle": "BOLA, Broken Auth & SSRF",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand BOLA, Broken Auth & SSRF",
        "Apply Burp Suite & OWASP ZAP in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m11-l01"
      ],
      "sections": [
        {
          "id": "cs-m11-l02-s1",
          "type": "heading",
          "title": "OWASP API Security Top 10"
        },
        {
          "id": "cs-m11-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers BOLA, Broken Auth & SSRF. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m11-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m11-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Burp Suite & OWASP ZAP must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m11-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# BOLA test: changing /orders/101 to /orders/102\nGET /api/orders/102 HTTP/1.1"
        }
      ],
      "lab": {
        "labId": "lab-m11-l02",
        "title": "Testing for BOLA & SSRF Lab",
        "tool": "Burp Suite & OWASP ZAP",
        "description": "Practice BOLA, Broken Auth & SSRF in an isolated sandbox using Burp Suite & OWASP ZAP.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of BOLA, Broken Auth & SSRF.",
        "Practical workflow using Burp Suite & OWASP ZAP in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m11-l02-task",
        "title": "Knowledge Checkpoint: Testing for BOLA & SSRF",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m11-l02-q1",
            "question": "What is the #1 vulnerability in the OWASP API Security Top 10?",
            "options": [
              "Broken Object Level Authorization (BOLA)",
              "Cross-Site Scripting",
              "Clickjacking",
              "Open Redirect"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m11-l03",
      "lessonNumber": 3,
      "title": "Securing JWTs & API Endpoints",
      "topicTitle": "JWT & Secure API Development",
      "subtopicTitle": "JWT Validation, Rate Limiting & Least Privilege",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand JWT Validation, Rate Limiting & Least Privilege",
        "Apply Postman in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m11-l02"
      ],
      "sections": [
        {
          "id": "cs-m11-l03-s1",
          "type": "heading",
          "title": "JWT & Secure API Development"
        },
        {
          "id": "cs-m11-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers JWT Validation, Rate Limiting & Least Privilege. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m11-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m11-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Postman must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m11-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "# Always verify JWT signature algorithm on the server\njwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });"
        }
      ],
      "lab": {
        "labId": "lab-m11-l03",
        "title": "Securing JWTs & API Endpoints Lab",
        "tool": "Postman",
        "description": "Practice JWT Validation, Rate Limiting & Least Privilege in an isolated sandbox using Postman.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of JWT Validation, Rate Limiting & Least Privilege.",
        "Practical workflow using Postman in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m11-l03-task",
        "title": "Knowledge Checkpoint: Securing JWTs & API Endpoints",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m11-l03-q1",
            "question": "Why must servers explicitly enforce allowed JWT signing algorithms?",
            "options": [
              "To prevent alg:none or key-confusion attacks",
              "To shorten URLs",
              "To enable CORS",
              "To cache responses"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m11-l04",
      "lessonNumber": 4,
      "title": "Securing GraphQL & Enforcing Rate Limits",
      "topicTitle": "GraphQL & Rate Limiting",
      "subtopicTitle": "Introspection, Batching Attacks & Throttling",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Introspection, Batching Attacks & Throttling",
        "Apply Postman / Burp Suite in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m11-l03"
      ],
      "sections": [
        {
          "id": "cs-m11-l04-s1",
          "type": "heading",
          "title": "GraphQL & Rate Limiting"
        },
        {
          "id": "cs-m11-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Introspection, Batching Attacks & Throttling. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m11-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m11-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Postman / Burp Suite must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m11-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# Disable GraphQL introspection in production\nintrospection: process.env.NODE_ENV !== 'production'"
        }
      ],
      "lab": {
        "labId": "lab-m11-l04",
        "title": "Securing GraphQL & Enforcing Rate Limits Lab",
        "tool": "Postman / Burp Suite",
        "description": "Practice Introspection, Batching Attacks & Throttling in an isolated sandbox using Postman / Burp Suite.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Introspection, Batching Attacks & Throttling.",
        "Practical workflow using Postman / Burp Suite in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m11-l04-task",
        "title": "Knowledge Checkpoint: Securing GraphQL & Enforcing Rate Limits",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m11-l04-q1",
            "question": "Why should GraphQL introspection be disabled in production APIs?",
            "options": [
              "To prevent attackers from mapping the entire API schema",
              "To speed up CSS",
              "To enable SQLi",
              "To disable HTTPS"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
