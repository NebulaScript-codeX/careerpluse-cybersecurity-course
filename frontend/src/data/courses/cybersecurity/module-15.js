export const module15 = {
  "id": "cybersecurity-module-15",
  "courseId": "cybersecurity",
  "moduleNumber": 15,
  "title": "Malware Analysis & Reverse Engineering",
  "description": "Safely analyze suspicious binaries using isolated labs, static/dynamic analysis, Ghidra disassembly, and Volatility memory forensics.",
  "level": "Advanced",
  "estimatedTime": "6 hours",
  "xp": 1300,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m15-l01",
      "lessonNumber": 1,
      "title": "Building an Isolated Malware Lab",
      "topicTitle": "Malware Basics & Safe Lab Setup",
      "subtopicTitle": "Malware Types & Isolated Sandboxes",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Malware Types & Isolated Sandboxes",
        "Apply VirtualBox / FlareVM in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m15-l01-s1",
          "type": "heading",
          "title": "Malware Basics & Safe Lab Setup"
        },
        {
          "id": "cs-m15-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers Malware Types & Isolated Sandboxes. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m15-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m15-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using VirtualBox / FlareVM must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m15-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# Always disconnect host-only/internal lab adapters from the Internet\nsha256sum sample.bin"
        }
      ],
      "lab": {
        "labId": "lab-m15-l01",
        "title": "Building an Isolated Malware Lab Lab",
        "tool": "VirtualBox / FlareVM",
        "description": "Practice Malware Types & Isolated Sandboxes in an isolated sandbox using VirtualBox / FlareVM.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Malware Types & Isolated Sandboxes.",
        "Practical workflow using VirtualBox / FlareVM in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m15-l01-task",
        "title": "Knowledge Checkpoint: Building an Isolated Malware Lab",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m15-l01-q1",
            "question": "Why must malware analysis VMs use isolated host-only networks?",
            "options": [
              "To prevent malware from spreading or contacting real C2 servers",
              "To speed up downloads",
              "To share printers",
              "To update Windows"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m15-l02",
      "lessonNumber": 2,
      "title": "Disassembly with Ghidra & Memory Forensics",
      "topicTitle": "Static & Dynamic Analysis",
      "subtopicTitle": "Strings, Hashing, Ghidra & Volatility",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Strings, Hashing, Ghidra & Volatility",
        "Apply Ghidra & Volatility in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m15-l01"
      ],
      "sections": [
        {
          "id": "cs-m15-l02-s1",
          "type": "heading",
          "title": "Static & Dynamic Analysis"
        },
        {
          "id": "cs-m15-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers Strings, Hashing, Ghidra & Volatility. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m15-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m15-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Ghidra & Volatility must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m15-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# Extract readable ASCII strings from a sample binary\nstrings -n 6 sample.bin"
        }
      ],
      "lab": {
        "labId": "lab-m15-l02",
        "title": "Disassembly with Ghidra & Memory Forensics Lab",
        "tool": "Ghidra & Volatility",
        "description": "Practice Strings, Hashing, Ghidra & Volatility in an isolated sandbox using Ghidra & Volatility.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Strings, Hashing, Ghidra & Volatility.",
        "Practical workflow using Ghidra & Volatility in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m15-l02-task",
        "title": "Knowledge Checkpoint: Disassembly with Ghidra & Memory Forensics",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m15-l02-q1",
            "question": "Which open-source reverse engineering tool was developed by the NSA for binary decompilation?",
            "options": [
              "Ghidra",
              "Nmap",
              "Burp Suite",
              "SQLmap"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m15-l03",
      "lessonNumber": 3,
      "title": "Behavioral Malware Analysis in Sandboxes",
      "topicTitle": "Dynamic Analysis & Sandboxing",
      "subtopicTitle": "ProcMon, API Monitoring & Network Behavior",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand ProcMon, API Monitoring & Network Behavior",
        "Apply ProcMon & Wireshark in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m15-l02"
      ],
      "sections": [
        {
          "id": "cs-m15-l03-s1",
          "type": "heading",
          "title": "Dynamic Analysis & Sandboxing"
        },
        {
          "id": "cs-m15-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers ProcMon, API Monitoring & Network Behavior. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m15-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m15-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using ProcMon & Wireshark must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m15-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "# Monitor DNS & HTTP callbacks in isolated lab\ntcpdump -i vboxnet0 -w malware_lab.pcap"
        }
      ],
      "lab": {
        "labId": "lab-m15-l03",
        "title": "Behavioral Malware Analysis in Sandboxes Lab",
        "tool": "ProcMon & Wireshark",
        "description": "Practice ProcMon, API Monitoring & Network Behavior in an isolated sandbox using ProcMon & Wireshark.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of ProcMon, API Monitoring & Network Behavior.",
        "Practical workflow using ProcMon & Wireshark in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m15-l03-task",
        "title": "Knowledge Checkpoint: Behavioral Malware Analysis in Sandboxes",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m15-l03-q1",
            "question": "What is the main advantage of dynamic analysis over static analysis?",
            "options": [
              "Observes actual runtime behavior and network callbacks",
              "Requires no VM",
              "Modifies source code",
              "Skips hashing"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m15-l04",
      "lessonNumber": 4,
      "title": "Extracting IoCs & Writing YARA Rules",
      "topicTitle": "IoC Extraction & Reporting",
      "subtopicTitle": "Hashes, C2 Domains & YARA Rules",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Hashes, C2 Domains & YARA Rules",
        "Apply YARA in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m15-l03"
      ],
      "sections": [
        {
          "id": "cs-m15-l04-s1",
          "type": "heading",
          "title": "IoC Extraction & Reporting"
        },
        {
          "id": "cs-m15-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers Hashes, C2 Domains & YARA Rules. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m15-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m15-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using YARA must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m15-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "rule Suspicious_Dropper {\n  strings: $a = \"cmd.exe /c\"\n  condition: $a\n}"
        }
      ],
      "lab": {
        "labId": "lab-m15-l04",
        "title": "Extracting IoCs & Writing YARA Rules Lab",
        "tool": "YARA",
        "description": "Practice Hashes, C2 Domains & YARA Rules in an isolated sandbox using YARA.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Hashes, C2 Domains & YARA Rules.",
        "Practical workflow using YARA in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m15-l04-task",
        "title": "Knowledge Checkpoint: Extracting IoCs & Writing YARA Rules",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m15-l04-q1",
            "question": "What are YARA rules primarily used for?",
            "options": [
              "Identifying and classifying malware families by patterns",
              "Routing packets",
              "Encrypting disks",
              "Managing users"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
