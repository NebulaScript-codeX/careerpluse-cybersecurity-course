export const module08 = {
  "id": "cybersecurity-module-08",
  "courseId": "cybersecurity",
  "moduleNumber": 8,
  "title": "System & Network Hacking",
  "description": "Combine OS and network exploitation: service exploits (SMB/FTP), password cracking with Hashcat/John, pivoting, and evasion.",
  "level": "Intermediate",
  "estimatedTime": "5 hours",
  "xp": 1100,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m08-l01",
      "lessonNumber": 1,
      "title": "Exploiting Network Services Safely",
      "topicTitle": "Service Exploits",
      "subtopicTitle": "SMB, FTP & Remote Service Vulnerabilities",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand SMB, FTP & Remote Service Vulnerabilities",
        "Apply Metasploit / Nmap in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [],
      "sections": [
        {
          "id": "cs-m08-l01-s1",
          "type": "heading",
          "title": "Service Exploits"
        },
        {
          "id": "cs-m08-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers SMB, FTP & Remote Service Vulnerabilities. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m08-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m08-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Metasploit / Nmap must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m08-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "nmap --script smb-vuln* -p 445 192.168.56.101"
        }
      ],
      "lab": {
        "labId": "lab-m08-l01",
        "title": "Exploiting Network Services Safely Lab",
        "tool": "Metasploit / Nmap",
        "description": "Practice SMB, FTP & Remote Service Vulnerabilities in an isolated sandbox using Metasploit / Nmap.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of SMB, FTP & Remote Service Vulnerabilities.",
        "Practical workflow using Metasploit / Nmap in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m08-l01-task",
        "title": "Knowledge Checkpoint: Exploiting Network Services Safely",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m08-l01-q1",
            "question": "Which port is commonly used by SMB (Server Message Block) on Windows?",
            "options": [
              "22",
              "80",
              "445",
              "3306"
            ],
            "correctAnswer": 2
          }
        ]
      }
    },
    {
      "id": "cs-m08-l02",
      "lessonNumber": 2,
      "title": "Offline Hash Cracking & Credential Attacks",
      "topicTitle": "Password Attacks",
      "subtopicTitle": "John the Ripper, Hashcat & Pass-the-Hash",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand John the Ripper, Hashcat & Pass-the-Hash",
        "Apply Hashcat & John the Ripper in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m08-l01"
      ],
      "sections": [
        {
          "id": "cs-m08-l02-s1",
          "type": "heading",
          "title": "Password Attacks"
        },
        {
          "id": "cs-m08-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers John the Ripper, Hashcat & Pass-the-Hash. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m08-l02-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m08-l02-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Hashcat & John the Ripper must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m08-l02-s5",
          "type": "code",
          "language": "bash",
          "code": "hashcat -m 1000 hashes.txt /usr/share/wordlists/rockyou.txt"
        }
      ],
      "lab": {
        "labId": "lab-m08-l02",
        "title": "Offline Hash Cracking & Credential Attacks Lab",
        "tool": "Hashcat & John the Ripper",
        "description": "Practice John the Ripper, Hashcat & Pass-the-Hash in an isolated sandbox using Hashcat & John the Ripper.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of John the Ripper, Hashcat & Pass-the-Hash.",
        "Practical workflow using Hashcat & John the Ripper in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m08-l02-task",
        "title": "Knowledge Checkpoint: Offline Hash Cracking & Credential Attacks",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m08-l02-q1",
            "question": "Which Hashcat mode (-m) corresponds to Windows NTLM hashes?",
            "options": [
              "0",
              "1000",
              "1800",
              "3200"
            ],
            "correctAnswer": 1
          }
        ]
      }
    },
    {
      "id": "cs-m08-l03",
      "lessonNumber": 3,
      "title": "Network Pivoting & Tunneling",
      "topicTitle": "Lateral Movement",
      "subtopicTitle": "SSH Tunneling & Proxychains Pivoting",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand SSH Tunneling & Proxychains Pivoting",
        "Apply SSH & Proxychains in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m08-l02"
      ],
      "sections": [
        {
          "id": "cs-m08-l03-s1",
          "type": "heading",
          "title": "Lateral Movement"
        },
        {
          "id": "cs-m08-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers SSH Tunneling & Proxychains Pivoting. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m08-l03-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m08-l03-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using SSH & Proxychains must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m08-l03-s5",
          "type": "code",
          "language": "bash",
          "code": "ssh -D 9050 user@192.168.56.101"
        }
      ],
      "lab": {
        "labId": "lab-m08-l03",
        "title": "Network Pivoting & Tunneling Lab",
        "tool": "SSH & Proxychains",
        "description": "Practice SSH Tunneling & Proxychains Pivoting in an isolated sandbox using SSH & Proxychains.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of SSH Tunneling & Proxychains Pivoting.",
        "Practical workflow using SSH & Proxychains in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m08-l03-task",
        "title": "Knowledge Checkpoint: Network Pivoting & Tunneling",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m08-l03-q1",
            "question": "What does ssh -D 9050 create?",
            "options": [
              "A local SOCKS5 dynamic proxy",
              "A firewall block",
              "A DNS zone",
              "A new user"
            ],
            "correctAnswer": 0
          }
        ]
      }
    },
    {
      "id": "cs-m08-l04",
      "lessonNumber": 4,
      "title": "Evasion Concepts & Blue Team Detection",
      "topicTitle": "Evasion & Detection",
      "subtopicTitle": "IDS/AV Basics & Defender Visibility",
      "estimatedTime": "25 min",
      "xp": 150,
      "objectives": [
        "Understand IDS/AV Basics & Defender Visibility",
        "Apply Wireshark in an isolated, authorized lab environment",
        "Identify defensive controls and remediation steps"
      ],
      "prerequisites": [
        "cs-m08-l03"
      ],
      "sections": [
        {
          "id": "cs-m08-l04-s1",
          "type": "heading",
          "title": "Evasion & Detection"
        },
        {
          "id": "cs-m08-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers IDS/AV Basics & Defender Visibility. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m08-l04-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m08-l04-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Wireshark must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m08-l04-s5",
          "type": "code",
          "language": "bash",
          "code": "# Defenders monitor anomalous outbound tunnels\ntcpdump -i eth0 port 9050"
        }
      ],
      "lab": {
        "labId": "lab-m08-l04",
        "title": "Evasion Concepts & Blue Team Detection Lab",
        "tool": "Wireshark",
        "description": "Practice IDS/AV Basics & Defender Visibility in an isolated sandbox using Wireshark.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of IDS/AV Basics & Defender Visibility.",
        "Practical workflow using Wireshark in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": {
        "id": "cs-m08-l04-task",
        "title": "Knowledge Checkpoint: Evasion Concepts & Blue Team Detection",
        "description": "Verify your understanding before moving to the next lesson.",
        "type": "quiz",
        "questions": [
          {
            "id": "cs-m08-l04-q1",
            "question": "Why do defenders monitor for unusual outbound SSH or SOCKS traffic?",
            "options": [
              "To detect potential pivoting or C2 tunneling",
              "To speed up DNS",
              "To compress logs",
              "To disable TLS"
            ],
            "correctAnswer": 0
          }
        ]
      }
    }
  ]
};
