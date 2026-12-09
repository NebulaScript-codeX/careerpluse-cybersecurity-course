export const module17 = {
  "id": "cybersecurity-module-17",
  "courseId": "cybersecurity",
  "moduleNumber": 17,
  "title": "Cryptography & PKI",
  "description": "Master symmetric/asymmetric encryption (AES, RSA, ECC), hashing, HMAC, TLS handshakes, and Public Key Infrastructure.",
  "level": "Intermediate",
  "estimatedTime": "4.5 hours",
  "xp": 1050,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m17-l01",
      "lessonNumber": 1,
      "title": "Symmetric, Asymmetric & Hashing Foundations",
      "topicTitle": "Cryptography & Hashing",
      "subtopicTitle": "AES, RSA, ECC, SHA-256 & HMAC",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand AES, RSA, ECC, SHA-256 & HMAC",
        "Apply OpenSSL in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m17-l01-s1",
          "type": "heading",
          "title": "Cryptography & Hashing"
        },
        {
          "id": "cs-m17-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers AES, RSA, ECC, SHA-256 & HMAC. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m17-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m17-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using OpenSSL must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m17-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# Generate a 2048-bit RSA private key\nopenssl genrsa -out lab_private.pem 2048"
        }
      ],
      "lab": {
        "labId": "lab-m17-l01",
        "title": "Symmetric, Asymmetric & Hashing Foundations Lab",
        "tool": "OpenSSL",
        "description": "Practice AES, RSA, ECC, SHA-256 & HMAC in an isolated sandbox using OpenSSL.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of AES, RSA, ECC, SHA-256 & HMAC.",
        "Practical workflow using OpenSSL in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m17-l01-task",
        "title": "Knowledge Checkpoint: Symmetric, Asymmetric & Hashing Foundations",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m17-l01-q1",
            "question": "Which algorithm is a symmetric block cipher widely used for encrypting data at rest?",
            "options": [
              "AES",
              "RSA",
              "SHA-256",
              "Diffie-Hellman"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m17-l02",
      "lessonNumber": 2,
      "title": "SSL/TLS & Certificate Authorities",
      "topicTitle": "Public Key Infrastructure (PKI)",
      "subtopicTitle": "Certificates, CAs & TLS Handshake",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Certificates, CAs & TLS Handshake",
        "Apply OpenSSL in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m17-l01"
      ],
      "sections": [
        {
          "id": "cs-m17-l02-s1",
          "type": "heading",
          "title": "Public Key Infrastructure (PKI)"
        },
        {
          "id": "cs-m17-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers Certificates, CAs & TLS Handshake. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m17-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m17-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using OpenSSL must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m17-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# Inspect a TLS certificate\nopenssl x509 -in cert.pem -text -noout"
        }
      ],
      "lab": {
        "labId": "lab-m17-l02",
        "title": "SSL/TLS & Certificate Authorities Lab",
        "tool": "OpenSSL",
        "description": "Practice Certificates, CAs & TLS Handshake in an isolated sandbox using OpenSSL.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Certificates, CAs & TLS Handshake.",
        "Practical workflow using OpenSSL in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m17-l02-task",
        "title": "Knowledge Checkpoint: SSL/TLS & Certificate Authorities",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m17-l02-q1",
            "question": "What is the role of a Certificate Authority (CA) in PKI?",
            "options": [
              "Digitally sign and verify public key certificates",
              "Store user passwords",
              "Block ICMP packets",
              "Compile code"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m17-l03",
      "lessonNumber": 3,
      "title": "Common Cryptographic Pitfalls & Mitigations",
      "topicTitle": "Cryptanalysis & Weak Crypto",
      "subtopicTitle": "Padding Oracles, Weak Ciphers & Rainbow Tables",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Padding Oracles, Weak Ciphers & Rainbow Tables",
        "Apply OpenSSL in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m17-l02"
      ],
      "sections": [
        {
          "id": "cs-m17-l03-s1",
          "type": "heading",
          "title": "Cryptanalysis & Weak Crypto"
        },
        {
          "id": "cs-m17-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers Padding Oracles, Weak Ciphers & Rainbow Tables. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m17-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m17-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using OpenSSL must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m17-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "# Test supported TLS ciphers on lab server\nopenssl s_client -connect lab.local:443 -tls1_2"
        }
      ],
      "lab": {
        "labId": "lab-m17-l03",
        "title": "Common Cryptographic Pitfalls & Mitigations Lab",
        "tool": "OpenSSL",
        "description": "Practice Padding Oracles, Weak Ciphers & Rainbow Tables in an isolated sandbox using OpenSSL.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Padding Oracles, Weak Ciphers & Rainbow Tables.",
        "Practical workflow using OpenSSL in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m17-l03-task",
        "title": "Knowledge Checkpoint: Common Cryptographic Pitfalls & Mitigations",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m17-l03-q1",
            "question": "Why are MD5 and SHA-1 no longer recommended for digital signatures?",
            "options": [
              "They are vulnerable to collision attacks",
              "They are too slow",
              "They require 4096-bit keys",
              "They only work on Linux"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m17-l04",
      "lessonNumber": 4,
      "title": "Configuring TLS & Certificates in Practice",
      "topicTitle": "Applied Cryptography Labs",
      "subtopicTitle": "Generating Keys, CSRs & HTTPS Setup",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Generating Keys, CSRs & HTTPS Setup",
        "Apply OpenSSL in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m17-l03"
      ],
      "sections": [
        {
          "id": "cs-m17-l04-s1",
          "type": "heading",
          "title": "Applied Cryptography Labs"
        },
        {
          "id": "cs-m17-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Generating Keys, CSRs & HTTPS Setup. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m17-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m17-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using OpenSSL must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m17-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "openssl req -new -key lab.key -out lab.csr"
        }
      ],
      "lab": {
        "labId": "lab-m17-l04",
        "title": "Configuring TLS & Certificates in Practice Lab",
        "tool": "OpenSSL",
        "description": "Practice Generating Keys, CSRs & HTTPS Setup in an isolated sandbox using OpenSSL.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Generating Keys, CSRs & HTTPS Setup.",
        "Practical workflow using OpenSSL in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m17-l04-task",
        "title": "Knowledge Checkpoint: Configuring TLS & Certificates in Practice",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m17-l04-q1",
            "question": "What is a Certificate Signing Request (CSR) used for?",
            "options": [
              "Requesting a signed TLS certificate from a CA",
              "Cracking passwords",
              "Scanning ports",
              "Dumping RAM"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
