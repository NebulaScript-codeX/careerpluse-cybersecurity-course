export const module10 = {
  "id": "cybersecurity-module-10",
  "courseId": "cybersecurity",
  "moduleNumber": 10,
  "title": "Wireless & Mobile Security",
  "description": "Explore 802.11 Wi-Fi protocols (WPA2/WPA3), wireless attack vectors, Bluetooth/BLE security, and Android/iOS mobile app security.",
  "level": "Intermediate",
  "estimatedTime": "4.5 hours",
  "xp": 1000,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m10-l01",
      "lessonNumber": 1,
      "title": "Wireless Standards & Encryption",
      "topicTitle": "Wi-Fi Technologies & Security Protocols",
      "subtopicTitle": "WEP, WPA2, WPA3 & 802.11x",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand WEP, WPA2, WPA3 & 802.11x",
        "Apply Aircrack-ng in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m10-l01-s1",
          "type": "heading",
          "title": "Wi-Fi Technologies & Security Protocols"
        },
        {
          "id": "cs-m10-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers WEP, WPA2, WPA3 & 802.11x. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m10-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m10-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Aircrack-ng must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m10-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# Inspect wireless interfaces in an isolated lab\niwconfig"
        }
      ],
      "lab": {
        "labId": "lab-m10-l01",
        "title": "Wireless Standards & Encryption Lab",
        "tool": "Aircrack-ng",
        "description": "Practice WEP, WPA2, WPA3 & 802.11x in an isolated sandbox using Aircrack-ng.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of WEP, WPA2, WPA3 & 802.11x.",
        "Practical workflow using Aircrack-ng in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m10-l01-task",
        "title": "Knowledge Checkpoint: Wireless Standards & Encryption",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m10-l01-q1",
            "question": "Which Wi-Fi security protocol introduced Simultaneous Authentication of Equals (SAE)?",
            "options": [
              "WEP",
              "WPA",
              "WPA2",
              "WPA3"
            ],
            "correctAnswer": 3
          }
        ]
      }
    },
    {
      "id": "cs-m10-l02",
      "lessonNumber": 2,
      "title": "Auditing WPA2 Handshakes in Lab",
      "topicTitle": "Wireless Attacks & Defenses",
      "subtopicTitle": "Handshake Capture, Evil Twin & Deauth",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Handshake Capture, Evil Twin & Deauth",
        "Apply Aircrack-ng & Hashcat in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m10-l01"
      ],
      "sections": [
        {
          "id": "cs-m10-l02-s1",
          "type": "heading",
          "title": "Wireless Attacks & Defenses"
        },
        {
          "id": "cs-m10-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers Handshake Capture, Evil Twin & Deauth. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m10-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m10-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Aircrack-ng & Hashcat must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m10-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "# Convert capture and test against lab wordlist\naircrack-ng -w wordlist.txt capture.cap"
        }
      ],
      "lab": {
        "labId": "lab-m10-l02",
        "title": "Auditing WPA2 Handshakes in Lab Lab",
        "tool": "Aircrack-ng & Hashcat",
        "description": "Practice Handshake Capture, Evil Twin & Deauth in an isolated sandbox using Aircrack-ng & Hashcat.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Handshake Capture, Evil Twin & Deauth.",
        "Practical workflow using Aircrack-ng & Hashcat in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m10-l02-task",
        "title": "Knowledge Checkpoint: Auditing WPA2 Handshakes in Lab",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m10-l02-q1",
            "question": "Which wireless attack tricks clients into connecting to a rogue access point?",
            "options": [
              "Evil Twin",
              "SQL Injection",
              "ARP Cache",
              "Buffer Overflow"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m10-l03",
      "lessonNumber": 3,
      "title": "Mobile App Security & Permissions",
      "topicTitle": "Mobile Device Security",
      "subtopicTitle": "Android/iOS Sandboxing & Emulator Testing",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand Android/iOS Sandboxing & Emulator Testing",
        "Apply Android Emulator / ADB in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m10-l02"
      ],
      "sections": [
        {
          "id": "cs-m10-l03-s1",
          "type": "heading",
          "title": "Mobile Device Security"
        },
        {
          "id": "cs-m10-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers Android/iOS Sandboxing & Emulator Testing. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m10-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m10-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Android Emulator / ADB must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m10-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "# Inspect installed packages on a test emulator\nadb shell pm list packages"
        }
      ],
      "lab": {
        "labId": "lab-m10-l03",
        "title": "Mobile App Security & Permissions Lab",
        "tool": "Android Emulator / ADB",
        "description": "Practice Android/iOS Sandboxing & Emulator Testing in an isolated sandbox using Android Emulator / ADB.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of Android/iOS Sandboxing & Emulator Testing.",
        "Practical workflow using Android Emulator / ADB in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m10-l03-task",
        "title": "Knowledge Checkpoint: Mobile App Security & Permissions",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m10-l03-q1",
            "question": "Why is mobile application testing performed on emulators or dedicated test devices?",
            "options": [
              "To ensure safe, isolated analysis without risking personal data",
              "To bypass hardware",
              "To disable Wi-Fi",
              "To speed up charging"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m10-l04",
      "lessonNumber": 4,
      "title": "Bluetooth Low Energy (BLE) & IoT Wireless",
      "topicTitle": "Bluetooth & IoT Wireless",
      "subtopicTitle": "BLE Sniffing, Pairing Flaws & Zigbee",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand BLE Sniffing, Pairing Flaws & Zigbee",
        "Apply Ubertooth / Wireshark in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m10-l03"
      ],
      "sections": [
        {
          "id": "cs-m10-l04-s1",
          "type": "heading",
          "title": "Bluetooth & IoT Wireless"
        },
        {
          "id": "cs-m10-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers BLE Sniffing, Pairing Flaws & Zigbee. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m10-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m10-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Ubertooth / Wireshark must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m10-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# Inspect Bluetooth adapters in lab\nhciconfig -a"
        }
      ],
      "lab": {
        "labId": "lab-m10-l04",
        "title": "Bluetooth Low Energy (BLE) & IoT Wireless Lab",
        "tool": "Ubertooth / Wireshark",
        "description": "Practice BLE Sniffing, Pairing Flaws & Zigbee in an isolated sandbox using Ubertooth / Wireshark.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of BLE Sniffing, Pairing Flaws & Zigbee.",
        "Practical workflow using Ubertooth / Wireshark in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m10-l04-task",
        "title": "Knowledge Checkpoint: Bluetooth Low Energy (BLE) & IoT Wireless",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m10-l04-q1",
            "question": "Which short-range wireless protocol is commonly audited for weak pairing in IoT devices?",
            "options": [
              "Bluetooth Low Energy (BLE)",
              "BGP",
              "OSPF",
              "SMTP"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
