export const module05 = {
  "id": "cybersecurity-module-05",
  "courseId": "cybersecurity",
  "moduleNumber": 5,
  "title": "Information Gathering (Recon)",
  "description": "Master passive OSINT, DNS/WHOIS enumeration, active Nmap scanning, web reconnaissance, and professional recon reporting.",
  "level": "Intermediate",
  "estimatedTime": "4.5 hours",
  "xp": 1000,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m05-l01",
      "lessonNumber": 1,
      "title": "Passive Intelligence & OSINT",
      "topicTitle": "OSINT Techniques",
      "subtopicTitle": "Google Dorking, Shodan & theHarvester",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Google Dorking, Shodan & theHarvester",
        "Apply theHarvester / Shodan in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m05-l01-s1",
          "type": "heading",
          "title": "OSINT Techniques"
        },
        {
          "id": "cs-m05-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers Google Dorking, Shodan & theHarvester. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m05-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m05-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using theHarvester / Shodan must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m05-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# Gather public emails and subdomains for authorized scope\ntheHarvester -d example.local -b all"
        }
      ],
      "lab": {
        "labId": "lab-m05-l01",
        "title": "Passive Intelligence & OSINT Lab",
        "tool": "theHarvester / Shodan",
        "description": "Practice Google Dorking, Shodan & theHarvester in an isolated sandbox using theHarvester / Shodan.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Google Dorking, Shodan & theHarvester.",
        "Practical workflow using theHarvester / Shodan in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m05-l01-task",
        "title": "Knowledge Checkpoint: Passive Intelligence & OSINT",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m05-l01-q1",
            "question": "Which type of reconnaissance gathers target data without sending packets directly to the target?",
            "options": [
              "Active Scanning",
              "Passive OSINT",
              "Brute Forcing",
              "Exploitation"
            ],
            "correctAnswer": 1
          }
        ]
      }
    },
    {
      "id": "cs-m05-l02",
      "lessonNumber": 2,
      "title": "DNS Enumeration & Certificate Transparency",
      "topicTitle": "DNS and WHOIS",
      "subtopicTitle": "Registration Data, Reverse DNS & CT Logs",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Registration Data, Reverse DNS & CT Logs",
        "Apply dig & whois in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m05-l01"
      ],
      "sections": [
        {
          "id": "cs-m05-l02-s1",
          "type": "heading",
          "title": "DNS and WHOIS"
        },
        {
          "id": "cs-m05-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers Registration Data, Reverse DNS & CT Logs. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m05-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m05-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using dig & whois must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m05-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "whois example.local\ndig +short MX example.local"
        }
      ],
      "lab": {
        "labId": "lab-m05-l02",
        "title": "DNS Enumeration & Certificate Transparency Lab",
        "tool": "dig & whois",
        "description": "Practice Registration Data, Reverse DNS & CT Logs in an isolated sandbox using dig & whois.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Registration Data, Reverse DNS & CT Logs.",
        "Practical workflow using dig & whois in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m05-l02-task",
        "title": "Knowledge Checkpoint: DNS Enumeration & Certificate Transparency",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m05-l02-q1",
            "question": "What do Certificate Transparency (CT) logs help defenders and pentesters discover?",
            "options": [
              "Root passwords",
              "Issued TLS subdomains",
              "Firewall rules",
              "CPU usage"
            ],
            "correctAnswer": 1
          }
        ]
      }
    },
    {
      "id": "cs-m05-l03",
      "lessonNumber": 3,
      "title": "Active Enumeration with Nmap",
      "topicTitle": "Network Scanning",
      "subtopicTitle": "Host Discovery, Port Scanning & NSE Scripts",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Host Discovery, Port Scanning & NSE Scripts",
        "Apply Nmap in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m05-l02"
      ],
      "sections": [
        {
          "id": "cs-m05-l03-s1",
          "type": "heading",
          "title": "Network Scanning"
        },
        {
          "id": "cs-m05-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers Host Discovery, Port Scanning & NSE Scripts. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m05-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m05-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Nmap must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m05-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "nmap -sC -sV -p- 192.168.56.101"
        }
      ],
      "lab": {
        "labId": "lab-m05-l03",
        "title": "Active Enumeration with Nmap Lab",
        "tool": "Nmap",
        "description": "Practice Host Discovery, Port Scanning & NSE Scripts in an isolated sandbox using Nmap.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Host Discovery, Port Scanning & NSE Scripts.",
        "Practical workflow using Nmap in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m05-l03-task",
        "title": "Knowledge Checkpoint: Active Enumeration with Nmap",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m05-l03-q1",
            "question": "Which Nmap flag enables default NSE scripts?",
            "options": [
              "-sV",
              "-sC",
              "-Pn",
              "-O"
            ],
            "correctAnswer": 1
          }
        ]
      }
    },
    {
      "id": "cs-m05-l04",
      "lessonNumber": 4,
      "title": "Directory Discovery & Recon Reporting",
      "topicTitle": "Web Reconnaissance & Reporting",
      "subtopicTitle": "robots.txt, gobuster & Recon Reports",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand robots.txt, gobuster & Recon Reports",
        "Apply Gobuster in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m05-l03"
      ],
      "sections": [
        {
          "id": "cs-m05-l04-s1",
          "type": "heading",
          "title": "Web Reconnaissance & Reporting"
        },
        {
          "id": "cs-m05-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers robots.txt, gobuster & Recon Reports. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m05-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m05-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Gobuster must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m05-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "gobuster dir -u http://192.168.56.101 -w /usr/share/wordlists/dirb/common.txt"
        }
      ],
      "lab": {
        "labId": "lab-m05-l04",
        "title": "Directory Discovery & Recon Reporting Lab",
        "tool": "Gobuster",
        "description": "Practice robots.txt, gobuster & Recon Reports in an isolated sandbox using Gobuster.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of robots.txt, gobuster & Recon Reports.",
        "Practical workflow using Gobuster in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m05-l04-task",
        "title": "Knowledge Checkpoint: Directory Discovery & Recon Reporting",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m05-l04-q1",
            "question": "Which file on a web server often reveals paths excluded from search engine crawlers?",
            "options": [
              "robots.txt",
              "index.css",
              "favicon.ico",
              "package.json"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
