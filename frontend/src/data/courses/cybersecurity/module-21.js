export const module21 = {
  "id": "cybersecurity-module-21",
  "courseId": "cybersecurity",
  "moduleNumber": 21,
  "title": "IoT, OT & Hardware Hacking",
  "description": "Explore OWASP IoT Top 10, hardware debugging interfaces (UART/JTAG), firmware extraction with binwalk, and ICS/SCADA security.",
  "level": "Advanced",
  "estimatedTime": "4.5 hours",
  "xp": 1100,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m21-l01",
      "lessonNumber": 1,
      "title": "Firmware Extraction & Embedded Security",
      "topicTitle": "IoT Firmware & OT Security",
      "subtopicTitle": "Binwalk, UART/JTAG & ICS/SCADA",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Binwalk, UART/JTAG & ICS/SCADA",
        "Apply Binwalk in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m21-l01-s1",
          "type": "heading",
          "title": "IoT Firmware & OT Security"
        },
        {
          "id": "cs-m21-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers Binwalk, UART/JTAG & ICS/SCADA. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m21-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m21-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Binwalk must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m21-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# Inspect and extract an IoT firmware image\nbinwalk -e firmware.bin"
        }
      ],
      "lab": {
        "labId": "lab-m21-l01",
        "title": "Firmware Extraction & Embedded Security Lab",
        "tool": "Binwalk",
        "description": "Practice Binwalk, UART/JTAG & ICS/SCADA in an isolated sandbox using Binwalk.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Binwalk, UART/JTAG & ICS/SCADA.",
        "Practical workflow using Binwalk in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m21-l01-task",
        "title": "Knowledge Checkpoint: Firmware Extraction & Embedded Security",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m21-l01-q1",
            "question": "Which tool is commonly used to analyze and extract embedded filesystems from IoT firmware?",
            "options": [
              "binwalk",
              "sqlmap",
              "hashcat",
              "nikto"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m21-l02",
      "lessonNumber": 2,
      "title": "IoT Threat Landscape & OWASP IoT Top 10",
      "topicTitle": "IoT Fundamentals & OWASP IoT Top 10",
      "subtopicTitle": "Weak Passwords, Insecure Services & Update Flaws",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Weak Passwords, Insecure Services & Update Flaws",
        "Apply OWASP IoT Guide in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m21-l01"
      ],
      "sections": [
        {
          "id": "cs-m21-l02-s1",
          "type": "heading",
          "title": "IoT Fundamentals & OWASP IoT Top 10"
        },
        {
          "id": "cs-m21-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers Weak Passwords, Insecure Services & Update Flaws. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m21-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m21-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using OWASP IoT Guide must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m21-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# Common IoT Flaws: Default credentials, unencrypted updates, exposed UART"
        }
      ],
      "lab": {
        "labId": "lab-m21-l02",
        "title": "IoT Threat Landscape & OWASP IoT Top 10 Lab",
        "tool": "OWASP IoT Guide",
        "description": "Practice Weak Passwords, Insecure Services & Update Flaws in an isolated sandbox using OWASP IoT Guide.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Weak Passwords, Insecure Services & Update Flaws.",
        "Practical workflow using OWASP IoT Guide in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m21-l02-task",
        "title": "Knowledge Checkpoint: IoT Threat Landscape & OWASP IoT Top 10",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m21-l02-q1",
            "question": "What is a leading cause of large-scale IoT botnets like Mirai?",
            "options": [
              "Default or hardcoded credentials",
              "Too much RAM",
              "HTTPS everywhere",
              "2FA"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m21-l03",
      "lessonNumber": 3,
      "title": "Hardware Interfaces, RF & SDR Basics",
      "topicTitle": "Hardware Hacking & RF Basics",
      "subtopicTitle": "UART, JTAG, SDR & Proxmark",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand UART, JTAG, SDR & Proxmark",
        "Apply JTAGulator / Proxmark in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m21-l02"
      ],
      "sections": [
        {
          "id": "cs-m21-l03-s1",
          "type": "heading",
          "title": "Hardware Hacking & RF Basics"
        },
        {
          "id": "cs-m21-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers UART, JTAG, SDR & Proxmark. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m21-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m21-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using JTAGulator / Proxmark must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m21-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "# Connect to UART serial console in lab\nscreen /dev/ttyUSB0 115200"
        }
      ],
      "lab": {
        "labId": "lab-m21-l03",
        "title": "Hardware Interfaces, RF & SDR Basics Lab",
        "tool": "JTAGulator / Proxmark",
        "description": "Practice UART, JTAG, SDR & Proxmark in an isolated sandbox using JTAGulator / Proxmark.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of UART, JTAG, SDR & Proxmark.",
        "Practical workflow using JTAGulator / Proxmark in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m21-l03-task",
        "title": "Knowledge Checkpoint: Hardware Interfaces, RF & SDR Basics",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m21-l03-q1",
            "question": "What is UART commonly used for on embedded IoT boards?",
            "options": [
              "Serial debugging console access",
              "Cloud billing",
              "CSS rendering",
              "SQL queries"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m21-l04",
      "lessonNumber": 4,
      "title": "Securing ICS/SCADA & OT Networks",
      "topicTitle": "Operational Technology (ICS/SCADA)",
      "subtopicTitle": "PLCs, Modbus & OT Network Segmentation",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand PLCs, Modbus & OT Network Segmentation",
        "Apply Wireshark (Modbus) in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m21-l03"
      ],
      "sections": [
        {
          "id": "cs-m21-l04-s1",
          "type": "heading",
          "title": "Operational Technology (ICS/SCADA)"
        },
        {
          "id": "cs-m21-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers PLCs, Modbus & OT Network Segmentation. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m21-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m21-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Wireshark (Modbus) must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m21-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# Filter Modbus/TCP traffic in Wireshark\nmodbus"
        }
      ],
      "lab": {
        "labId": "lab-m21-l04",
        "title": "Securing ICS/SCADA & OT Networks Lab",
        "tool": "Wireshark (Modbus)",
        "description": "Practice PLCs, Modbus & OT Network Segmentation in an isolated sandbox using Wireshark (Modbus).",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of PLCs, Modbus & OT Network Segmentation.",
        "Practical workflow using Wireshark (Modbus) in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m21-l04-task",
        "title": "Knowledge Checkpoint: Securing ICS/SCADA & OT Networks",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m21-l04-q1",
            "question": "Why do OT/ICS networks prioritize availability and safety alongside security?",
            "options": [
              "Disrupting PLCs can impact physical industrial processes",
              "They use no electricity",
              "They run only browsers",
              "They have no sensors"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
