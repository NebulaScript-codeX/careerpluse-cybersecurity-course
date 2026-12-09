export const module02 = {
  "id": "cybersecurity-module-02",
  "courseId": "cybersecurity",
  "moduleNumber": 2,
  "title": "Computer Networking",
  "description": "Master OSI & TCP/IP models, IPv4/IPv6 subnetting, core protocols, packet analysis with Wireshark, and network attack/defense fundamentals.",
  "level": "Beginner",
  "estimatedTime": "4 hours",
  "xp": 900,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m02-l01",
      "lessonNumber": 1,
      "title": "Computer Networking Fundamentals: How Networks Communicate",
      "topicTitle": "Network Basics (Models & Protocols)",
      "subtopicTitle": "OSI, TCP/IP, Addressing, Devices, Protocols & Packet Flow",
      "estimatedTime": "75–100 min",
      "difficulty": "Beginner to Intermediate",
      "xp": 150,
      "objectives": [
        "Compare network types (LAN, WAN, MAN, PAN) and topologies (Star, Mesh, Bus, Ring).",
        "Explain the 7-layer OSI conceptual reference model and 4-layer TCP/IP model.",
        "Distinguish private IPv4 ranges, APIPA (169.254.0.0/16), 128-bit IPv6, and locally administrable MAC addresses.",
        "Identify conventional default ports for DNS, DHCP, HTTP/HTTPS (including HTTP/3 QUIC), FTP, SFTP, SSH, SMTP, POP3, IMAP, and NTP.",
        "Trace end-to-end packet encapsulation, ARP local-link resolution, and router hop-by-hop frame rewriting."
      ],
      "prerequisites": ["cs-m01-l01", "cs-m01-l02", "cs-m01-l03", "cs-m01-l04", "cs-m01-l05"],
      "sections": [
        {
          "id": "cs-m02-l01-s1",
          "type": "heading",
          "title": "Network Basics (Models & Protocols)"
        },
        {
          "id": "cs-m02-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers OSI & TCP/IP Layers, IPv4/IPv6 & Subnetting. You will learn both how attackers leverage weaknesses in this area and how security engineers harden systems against them."
        },
        {
          "id": "cs-m02-l01-s3",
          "type": "subheading",
          "title": "Hands-On Lab & Tooling"
        },
        {
          "id": "cs-m02-l01-s4",
          "type": "callout",
          "variant": "info",
          "title": "Authorized Practice Only",
          "content": "All exercises using Wireshark must be executed strictly inside isolated lab VMs or explicitly authorized test environments."
        },
        {
          "id": "cs-m02-l01-s5",
          "type": "code",
          "language": "bash",
          "code": "# Inspect local network interfaces and routing table\nip addr show\nip route show"
        }
      ],
      "lab": {
        "labId": "lab-m02-l01",
        "title": "OSI vs TCP/IP Models & IP Addressing Lab",
        "tool": "Wireshark",
        "description": "Practice OSI & TCP/IP Layers, IPv4/IPv6 & Subnetting in an isolated sandbox using Wireshark.",
        "deliverable": "Lab verification log & remediation summary"
      },
      "keyTakeaways": [
        "Core concepts of OSI & TCP/IP Layers, IPv4/IPv6 & Subnetting.",
        "Practical workflow using Wireshark in isolated labs.",
        "Defensive hardening and remediation best practices."
      ],
      "task": null
    },
    {
      "id": "cs-m02-l02",
      "lessonNumber": 2,
      "title": "IP Addressing, Subnetting, Routing & Switching",
      "topicTitle": "Addressing, Subnetting & Routing",
      "subtopicTitle": "CIDR, Subnetting, Switching, ARP, Routing & Security",
      "estimatedTime": "80–110 min",
      "difficulty": "Beginner to Intermediate",
      "xp": 150,
      "objectives": [
        "Distinguish network prefix bits from host bits in CIDR notation and compare IPv4 with IPv6 (no broadcast addressing).",
        "Calculate network addresses, usable host ranges, and broadcast addresses, and explain /31 and /32 exceptions.",
        "Explain Layer 2 switch source-MAC learning, VLAN-scoped unknown unicast flooding, and local-link ARP resolution.",
        "Trace Layer 3 longest-prefix match, default gateways, hop-by-hop L2 frame rewriting, and IPv4 TTL vs. IPv6 Hop Limit.",
        "Apply segmentation controls (ACLs, firewalls, monitoring) and read-only host inspection safely."
      ],
      "prerequisites": [
        "cs-m02-l01"
      ],
      "sections": [
        {
          "id": "cs-m02-l02-s1",
          "type": "heading",
          "title": "IP Addressing, Subnetting, Routing & Switching"
        },
        {
          "id": "cs-m02-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers CIDR prefixes, IPv4/IPv6 differences, subnet boundaries, Layer 2 switching & ARP, Layer 3 longest-prefix match & frame rewriting, and network segmentation controls."
        }
      ],
      "lab": {
        "labId": "lab-m02-l02",
        "title": "Local Interface, Subnet, ARP & Route Inspection Lab",
        "tool": "ip / ipconfig / route / arp / traceroute",
        "description": "Perform safe read-only host inspection of CIDR prefixes, routing tables, neighbor caches, and path hops on your own device or isolated lab VM.",
        "deliverable": "Lab inspection observations"
      },
      "keyTakeaways": [
        "192.168.10.24/24 has network 192.168.10.0/24 and host .24; IPv6 has no broadcast addressing.",
        "ARP resolves only the local-link next-hop IPv4 address; routers rewrite L2 MAC headers per hop.",
        "Subnetting alone does not enforce security isolation—ACLs, firewalls, and monitoring are required."
      ],
      "task": null
    },
    {
      "id": "cs-m02-l03",
      "lessonNumber": 3,
      "title": "Network Protocols, Ports & Application Services",
      "topicTitle": "Protocols, Ports & Services",
      "subtopicTitle": "Sockets, DNS, HTTP/TLS, SSH/SFTP, Email & NTP",
      "estimatedTime": "85–115 min",
      "difficulty": "Beginner to Intermediate",
      "xp": 150,
      "objectives": [
        "Distinguish independent TCP/UDP port namespaces, OS-dependent ephemeral ports, 5-tuples, and socket permission limits.",
        "Trace DNS resolution (stub, recursive, root, TLD, authoritative), DNS TTL vs. IP TTL, TCP/UDP 53, and DoH/DoT/DoQ.",
        "Explain HTTP statelessness, status classes, HTTPS/TLS guarantees, and HTTP/3 over QUIC (UDP 443).",
        "Compare SSH, SFTP (over SSH), FTP (separate control/data), and FTPS.",
        "Differentiate email ports (SMTP 25/587/465, IMAP 143/993, POP3 110/995), SPF/DKIM/DMARC, and NTP (UDP 123)."
      ],
      "prerequisites": [
        "cs-m02-l02"
      ],
      "sections": [
        {
          "id": "cs-m02-l03-s1",
          "type": "heading",
          "title": "Network Protocols, Ports & Application Services"
        },
        {
          "id": "cs-m02-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers TCP/UDP port namespaces, DNS hierarchy & DoH/DoT/DoQ, HTTP/HTTPS/TLS, SSH/SFTP vs. FTP/FTPS, email authentication (SPF, DKIM, DMARC), and NTP."
        }
      ],
      "lab": {
        "labId": "lab-m02-l03",
        "title": "Local Sockets, DNS, HTTP HEAD & Time Sync Lab",
        "tool": "ss / netstat / dig / curl / ping",
        "description": "Inspect local listening sockets, loopback health, DNS TTL caching, HTTP HEAD headers, and NTP status safely on your own device.",
        "deliverable": "Lab inspection observations"
      },
      "keyTakeaways": [
        "TCP and UDP have independent port namespaces; ss -tulnp process visibility depends on OS privileges.",
        "DNS TTL controls cache lifetime (not packet TTL); TCP/53 handles zone transfers and truncated responses.",
        "TLS protects transit only; SFTP runs over SSH (not FTPS); NTP supports log correlation."
      ],
      "task": null
    },
    {
      "id": "cs-m02-l04",
      "lessonNumber": 4,
      "title": "Network Traffic Analysis, Packet Capture & Wireshark",
      "topicTitle": "Traffic Analysis & Wireshark",
      "subtopicTitle": "Capture Visibility, TCP/UDP, Filters, TLS 1.3 & SOC Triage",
      "estimatedTime": "90–120 min",
      "difficulty": "Beginner to Intermediate",
      "status": "Proposed",
      "xp": 150,
      "objectives": [
        "Explain switched NIC capture visibility limits, SPAN/mirror ports, network TAPs, and packet drops.",
        "Trace Ethernet → IP → TCP segment / UDP datagram → Application encapsulation accurately.",
        "Analyze TCP handshakes, retransmissions, duplicate ACKs, and RST behavior without overclaiming root causes.",
        "Distinguish BPF capture filters from Wireshark display filters (including dual-valid expressions like icmp).",
        "Apply TLS 1.3 visibility realities and evidence-correlation workflows during SOC investigations."
      ],
      "prerequisites": [
        "cs-m02-l03"
      ],
      "sections": [
        {
          "id": "cs-m02-l04-s1",
          "type": "heading",
          "title": "Network Traffic Analysis, Packet Capture & Wireshark"
        },
        {
          "id": "cs-m02-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers switched capture visibility, packet encapsulation, TCP/UDP analysis, Wireshark panes & filters, TLS 1.3 visibility limits, and defensive SOC traffic correlation."
        }
      ],
      "lab": {
        "labId": "lab-m02-l04",
        "title": "Controlled Local Capture & Filter Analysis Lab",
        "tool": "Wireshark & tcpdump",
        "description": "Capture controlled local/loopback traffic, practice BPF capture filters vs. display filters, and inspect TLS 1.3 behavior safely.",
        "deliverable": "Lab inspection observations"
      },
      "keyTakeaways": [
        "Switched NICs see local interface traffic only; SPAN ports/TAPs broaden visibility.",
        "TLS 1.3 encrypts certificates and more handshake fields; ECH can conceal SNI.",
        "Packet anomalies are investigation leads—correlate DNS, proxy, firewall, and EDR logs."
      ],
      "task": null
    },
    {
      "id": "cs-m02-l05",
      "lessonNumber": 5,
      "title": "Network Security Fundamentals: Firewalls, Network Segmentation, VPNs, IDS & IPS",
      "topicTitle": "Network Security Controls",
      "subtopicTitle": "Firewalls, Segmentation, DMZ, IDS/IPS, VPNs & NSM",
      "estimatedTime": "95–120 min",
      "difficulty": "Beginner to Intermediate",
      "xp": 150,
      "objectives": [
        "Compare stateful vs. stateless firewalls, first-match rule precedence, rule shadowing, and default policies.",
        "Design segmented architectures separating Layer 2 VLANs, Layer 3 subnets, and DMZ security zones.",
        "Distinguish passive IDS (detect/alert) from inline IPS (detect/block) and false positives vs. false negatives.",
        "Differentiate IPsec, TLS-based VPNs, and WireGuard, plus full-tunnel vs. split-tunnel routing.",
        "Apply network security monitoring and multi-source SOC correlation without treating single indicators as proof."
      ],
      "prerequisites": [
        "cs-m02-l04"
      ],
      "sections": [
        {
          "id": "cs-m02-l05-s1",
          "type": "heading",
          "title": "Network Security Fundamentals"
        },
        {
          "id": "cs-m02-l05-s2",
          "type": "paragraph",
          "content": "This lesson covers stateful vs. stateless firewalls, rule precedence, VLAN/subnet/DMZ segmentation, IDS vs. IPS deployment, IPsec/TLS/WireGuard VPNs, and SOC correlation."
        }
      ],
      "lab": {
        "labId": "lab-m02-l05",
        "title": "Local Socket Auditing & Safe Rule-Order Verification Lab",
        "tool": "ss / ufw / netstat",
        "description": "Audit local listening sockets and inspect firewall rule order in an isolated local lab VM without modifying production rules.",
        "deliverable": "Lab inspection observations"
      },
      "keyTakeaways": [
        "In first-match firewalls, broad ALLOW rules above specific DENY rules shadow the DENY rules.",
        "VLANs and subnets alone do not enforce security isolation—firewalls/ACLs and DMZ zones are required.",
        "VPN encryption protects transit only; pair with MFA, endpoint posture, least privilege, and SOC correlation."
      ],
      "task": null
    }
  ]
};
