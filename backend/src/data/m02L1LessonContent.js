/**
 * Student-facing lesson content for Module 02, Lesson 01 (cs-m02-l01),
 * stored in MongoDB `Lesson` collection via seedDatabase.js and served via
 * GET /api/progress/lesson/:lessonId/content.
 * Contains ZERO answer keys or grading rubrics.
 */

export const M02_L1_LESSON_CONTENT = {
  lessonSlug: 'cs-m02-l01',
  lessonNumber: 1,
  title: 'Computer Networking Fundamentals: How Networks Communicate',
  estimatedTime: '75–100 min',
  difficulty: 'Beginner to Intermediate',
  xp: 150,
  prerequisites: [
    'M01 L1 — What is Cybersecurity? Scope, Domains & Threat Landscape',
    'M01 L2 — The CIA Triad & Core Security Principles',
    'M01 L3 — Threats, Vulnerabilities, Exploits & Risk',
    'M01 L4 — Cybersecurity Kill Chain & Attack Lifecycle',
    'M01 L5 — Defense-in-Depth, Zero Trust & Security Controls',
  ],
  objectives: [
    'Compare network types (LAN, WAN, MAN, PAN) and physical/logical topologies (Star, Mesh, Bus, Ring).',
    'Explain the 7-layer OSI conceptual reference model and 4-layer TCP/IP model, distinguishing segments, datagrams, packets, frames, and bits.',
    'Distinguish private IPv4 ranges, APIPA (169.254.0.0/16), 128-bit IPv6 addressing, and locally administrable MAC addresses.',
    'Identify conventional default ports for DNS, DHCP, HTTP/HTTPS (including HTTP/3 QUIC over UDP), FTP, SFTP, SSH, SMTP, POP3, IMAP, and NTP.',
    'Trace end-to-end packet encapsulation, ARP IPv4 local-link resolution, router hop-by-hop frame rewriting, and caching behavior.',
  ],
  slides: [
    {
      id: 1,
      eyebrow: 'Slide 01 · Networking Basics',
      title: 'Why Networking Matters in Cybersecurity',
      subtitle: 'Every packet, socket, and DNS query leaves forensic and defensive signals.',
      badge: 'Module 02 · L01',
      narration:
        'Modern cyberattacks traverse networks. Understanding how hosts discover peers, encapsulate data, and route packets across hops lets defenders spot anomalies and design segmentation.',
      keyPoints: [
        'Networking connects hosts, services, and trust boundaries',
        'Every protocol layer adds headers and defensive visibility',
        'Timeouts or unusual queries alone do not prove an attack',
      ],
    },
    {
      id: 2,
      eyebrow: 'Slide 02 · Scope & Topologies',
      title: 'Network Types & Topologies',
      subtitle: 'PAN, LAN, MAN, WAN and Star, Mesh, Bus, and Ring layouts.',
      badge: 'Topologies',
      narration:
        'LANs serve local sites, while WANs connect geographically dispersed networks. Star topologies centralize switching; Mesh topologies trade cabling/complexity for high redundancy.',
      keyPoints: [
        'LAN (local) vs. WAN (wide geographic) vs. MAN vs. PAN',
        'Star: central switch SPOF; Mesh: redundant fault-tolerant paths',
        'VLANs and subnets logically partition broadcast domains',
      ],
    },
    {
      id: 3,
      eyebrow: 'Slide 03 · OSI Reference Model',
      title: 'The 7-Layer OSI Conceptual Model',
      subtitle: 'A conceptual reference framework—not a rigid implementation blueprint.',
      badge: 'OSI 7 Layers',
      narration:
        'OSI separates networking into Physical, Data Link, Network, Transport, Session, Presentation, and Application. Real protocols like TLS span multiple concerns rather than living exclusively in Layer 6.',
      keyPoints: [
        'PDU mapping: Bits (L1), Frame (L2), IP Packet (L3), Segment/Datagram (L4)',
        'ARP resolves IPv4 addresses on the local link (not a universal L2 protocol)',
        'OSI is a conceptual reference model for reasoning & troubleshooting',
      ],
    },
    {
      id: 4,
      eyebrow: 'Slide 04 · TCP/IP & Transport',
      title: 'TCP/IP Model, TCP Handshake & UDP / QUIC',
      subtitle: 'Reliable ordered byte-streams (TCP) vs. connectionless datagrams (UDP & HTTP/3).',
      badge: 'TCP · UDP · QUIC',
      narration:
        'TCP establishes connections via SYN → SYN-ACK → ACK for reliable, ordered byte-stream delivery. UDP provides no delivery or ordering guarantees, and HTTP/3 runs over QUIC on UDP.',
      keyPoints: [
        'TCP: Reliable ordered byte-stream (SYN → SYN-ACK → ACK)',
        'UDP: Connectionless; no delivery or ordering guarantees',
        'HTTP/3 uses QUIC over UDP (commonly UDP 443), so not all HTTPS is TCP',
      ],
    },
    {
      id: 5,
      eyebrow: 'Slide 05 · Addressing',
      title: 'IPv4, IPv6, APIPA & MAC Addresses',
      subtitle: 'Logical network addressing vs. link-layer interface identifiers.',
      badge: 'IPv4 · IPv6 · MAC',
      narration:
        'Private IPv4 ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) require NAT for internet routing. APIPA (169.254.0.0/16) is IPv4-only link-local fallback when DHCP fails. IPv6 uses 128-bit addresses.',
      keyPoints: [
        'Private IPv4: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16',
        'APIPA (169.254.0.0/16) is IPv4-only when DHCP fails (not IPv6)',
        'MAC addresses identify interfaces on the local link and can be changed',
      ],
    },
    {
      id: 6,
      eyebrow: 'Slide 06 · Infrastructure',
      title: 'Switches, Routers, Firewalls & Gateways',
      subtitle: 'How Layer 2 switches and Layer 3 routers forward traffic.',
      badge: 'Devices',
      narration:
        'Switches forward frames within a local link using MAC tables. Routers forward IP packets across networks—stripping and rewriting link-layer framing at every routed hop.',
      keyPoints: [
        'Switch: Forwards Layer 2 frames inside a LAN segment',
        'Router: Forwards IP packets and rewrites Layer 2 framing per hop',
        'Firewall: Enforces stateful/application policy across zones',
      ],
    },
    {
      id: 7,
      eyebrow: 'Slide 07 · Protocols & Ports',
      title: 'Essential Protocols & Conventional Default Ports',
      subtitle: 'Default ports are conventions, not guarantees.',
      badge: 'Ports & Services',
      narration:
        'Know conventional defaults: DNS (UDP/TCP 53), DHCP (UDP 67/68), HTTP (TCP 80), HTTPS (TCP 443 / UDP 443 HTTP/3), FTP (TCP 21 control), SFTP (TCP 22 via SSH), SSH (TCP 22), SMTP (25/587/465), POP3 (110/995), IMAP (143/993), NTP (UDP 123).',
      keyPoints: [
        'SFTP is SSH-based on TCP 22—it is NOT FTP',
        'Email TLS: SMTP 465/587, POP3 995, IMAP 993',
        'Services can run on non-standard ports; verify protocol behavior',
      ],
    },
    {
      id: 8,
      eyebrow: 'Slide 08 · End-to-End Flow',
      title: 'How Data Travels Across a Network',
      subtitle: 'DNS, local ARP for the gateway, hop-by-hop routing, transport, and caching.',
      badge: 'Packet Journey',
      narration:
        'A host resolves the domain via DNS (or cache), ARPs for its default gateway’s MAC (not the remote server’s MAC), and routers rewrite link-layer frames at each hop. DNS, ARP, TCP, and TLS may be cached or reused.',
      keyPoints: [
        'ARP resolves local-link IPv4 targets (e.g., default gateway MAC)',
        'Routers rewrite Layer 2 frames at each hop while forwarding IP',
        'DNS, ARP, TCP, and TLS sessions are commonly cached/reused',
      ],
    },
    {
      id: 9,
      eyebrow: 'Slide 09 · Mastery Target',
      title: 'Commands, Lab & 14-Question Assessment',
      subtitle: 'Read-only network inspection, local lab, and 100-mark assessment.',
      badge: '+150 XP',
      narration:
        'Inspect local interfaces, routes, ARP tables, and sockets using safe read-only commands, mark the lesson as read, and pass the 14-question assessment (≥ 60%) to earn +150 XP and unlock M02 L2.',
      keyPoints: [
        'Practice ip addr, ip route, ip neigh, ss -tuln, and dig/nslookup',
        'Pass the 100-mark assessment (≥ 60%) to earn +150 XP',
        'Unlock Module 02 – Lesson 02',
      ],
    },
  ],
  topics: [
    {
      id: 't1',
      badge: 'Topic 1',
      title: 'Introduction to Computer Networking',
      paragraphs: [
        'A computer network interconnects endpoints, servers, and infrastructure devices to exchange data reliably and securely. For cybersecurity practitioners, networking is the foundation for firewall policy design, packet analysis, incident investigation, and Zero Trust segmentation.',
        'Every network communication involves rules (protocols), addressing (who is sending and receiving), and layered encapsulation. Importantly, abnormal network behavior—such as a DNS timeout or an unfamiliar query—is a diagnostic signal that requires correlation rather than automatic proof of a cyberattack.',
      ],
      diagram: {
        title: 'Figure 1: Host-to-Service Communication Overview',
        caption: 'Endpoints communicate through local switching, gateway routing, and transport/application protocols.',
        svg: `<svg viewBox="0 0 660 115" role="img" aria-label="Host to service communication overview" xmlns="http://www.w3.org/2000/svg">
  <rect width="660" height="115" rx="10" fill="#070b14"/>
  <rect x="16" y="30" width="130" height="54" rx="8" fill="#11192c" stroke="#22d3ee"/>
  <text x="81" y="54" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700">Workstation</text>
  <text x="81" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9">192.168.10.25</text>
  <line x1="146" y1="57" x2="178" y2="57" stroke="#64748b" stroke-width="2"/>
  <rect x="178" y="30" width="130" height="54" rx="8" fill="#11192c" stroke="#10b981"/>
  <text x="243" y="54" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">L2 Switch</text>
  <text x="243" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9">MAC Forwarding</text>
  <line x1="308" y1="57" x2="340" y2="57" stroke="#64748b" stroke-width="2"/>
  <rect x="340" y="30" width="135" height="54" rx="8" fill="#11192c" stroke="#f59e0b"/>
  <text x="407" y="54" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">L3 Router / FW</text>
  <text x="407" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9">IP Route + Frame Rewrite</text>
  <line x1="475" y1="57" x2="507" y2="57" stroke="#64748b" stroke-width="2"/>
  <rect x="507" y="30" width="135" height="54" rx="8" fill="#11192c" stroke="#22d3ee"/>
  <text x="574" y="54" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700">Remote Server</text>
  <text x="574" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9">198.51.100.20</text>
</svg>`,
      },
    },
    {
      id: 't2',
      badge: 'Topic 2',
      title: 'Types of Networks and Network Topologies',
      paragraphs: [
        'Networks are categorized by geographic scope: PAN (Personal Area Network, e.g., Bluetooth), LAN (Local Area Network within an office or campus), MAN (Metropolitan Area Network), and WAN (Wide Area Network connecting distant sites across leased lines or the internet).',
        'Topologies define how nodes connect: Star (devices connect to a central switch—simple management, but the switch is a single point of failure), Mesh (redundant links—high resilience at higher cost/complexity), Bus (shared backbone), and Ring (closed-loop token/ring path).',
      ],
      table: {
        headers: ['Topology', 'Strengths', 'Limitations'],
        rows: [
          ['Star', 'Easy troubleshooting; isolating one cable does not break peers', 'Central switch is a single point of failure unless redundant'],
          ['Mesh (Full/Partial)', 'High fault tolerance with multiple paths', 'Higher cabling, configuration, and cost'],
          ['Bus / Ring', 'Simple legacy cabling concepts', 'Shared media / break sensitivity in classic designs'],
        ],
      },
      diagram: {
        title: 'Figure 2: Star vs. Mesh Topology Comparison',
        caption: 'Star topologies centralize traffic at a switch; Mesh topologies add redundant peer paths for resilience.',
        svg: `<svg viewBox="0 0 660 140" role="img" aria-label="Star vs Mesh topology" xmlns="http://www.w3.org/2000/svg">
  <rect width="660" height="140" rx="10" fill="#070b14"/>
  <rect x="20" y="18" width="295" height="104" rx="8" fill="#11192c" stroke="#22d3ee"/>
  <text x="167" y="42" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="700">Star Topology</text>
  <circle cx="167" cy="78" r="16" fill="#0d1322" stroke="#f59e0b"/>
  <text x="167" y="82" text-anchor="middle" fill="#fcd34d" font-size="9" font-weight="700">SW</text>
  <line x1="90" y1="62" x2="152" y2="74" stroke="#64748b" stroke-width="2"/>
  <line x1="244" y1="62" x2="182" y2="74" stroke="#64748b" stroke-width="2"/>
  <line x1="90" y1="102" x2="152" y2="82" stroke="#64748b" stroke-width="2"/>
  <line x1="244" y1="102" x2="182" y2="82" stroke="#64748b" stroke-width="2"/>
  <rect x="345" y="18" width="295" height="104" rx="8" fill="#11192c" stroke="#10b981"/>
  <text x="492" y="42" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700">Mesh Topology</text>
  <line x1="420" y1="62" x2="564" y2="62" stroke="#10b981" stroke-width="1.8"/>
  <line x1="420" y1="102" x2="564" y2="102" stroke="#10b981" stroke-width="1.8"/>
  <line x1="420" y1="62" x2="420" y2="102" stroke="#10b981" stroke-width="1.8"/>
  <line x1="564" y1="62" x2="564" y2="102" stroke="#10b981" stroke-width="1.8"/>
  <line x1="420" y1="62" x2="564" y2="102" stroke="#10b981" stroke-width="1.8"/>
  <line x1="564" y1="62" x2="420" y2="102" stroke="#10b981" stroke-width="1.8"/>
</svg>`,
      },
    },
    {
      id: 't3',
      badge: 'Topic 3',
      title: 'OSI Reference Model',
      paragraphs: [
        'The Open Systems Interconnection (OSI) model is a conceptual 7-layer reference framework: (7) Application, (6) Presentation, (5) Session, (4) Transport, (3) Network, (2) Data Link, and (1) Physical. It is a conceptual reference model—real-world stacks do not map cleanly 1:1 to every OSI layer, and protocols such as TLS span session negotiation, encryption, and transport integration rather than being exclusively Layer 6.',
        'Each layer uses distinct Protocol Data Units (PDUs): Layer 4 uses TCP segments or UDP datagrams, Layer 3 uses IP packets, Layer 2 uses frames (such as Ethernet frames), and Layer 1 transmits physical bits. Note also that ARP is an IPv4 address-resolution protocol operating on the local link rather than a universal Layer 2 protocol across all network architectures.',
      ],
      table: {
        headers: ['Layer', 'Name', 'PDU / Unit', 'Core Responsibility'],
        rows: [
          ['7', 'Application', 'Data', 'User-facing protocols (HTTP, DNS, SMTP, SSH)'],
          ['6', 'Presentation', 'Data', 'Encoding, formatting, compression concepts'],
          ['5', 'Session', 'Data', 'Dialogue/session establishment and teardown concepts'],
          ['4', 'Transport', 'TCP Segment / UDP Datagram', 'Port addressing, reliability/ordering (TCP) or best-effort (UDP)'],
          ['3', 'Network', 'IP Packet', 'Logical IP addressing and hop-by-hop routing'],
          ['2', 'Data Link', 'Frame (e.g., Ethernet)', 'Local-link framing, MAC addressing, switching'],
          ['1', 'Physical', 'Bits', 'Electrical, optical, or RF bit transmission'],
        ],
      },
      diagram: {
        title: 'Figure 3: OSI 7-Layer Conceptual Model & PDU Encapsulation',
        caption: 'Data is encapsulated with Transport, Network, and Data Link headers as it moves down the stack.',
        svg: `<svg viewBox="0 0 660 120" role="img" aria-label="OSI 7-layer PDU encapsulation" xmlns="http://www.w3.org/2000/svg">
  <rect width="660" height="120" rx="10" fill="#070b14"/>
  <rect x="14" y="34" width="118" height="50" rx="6" fill="#11192c" stroke="#22d3ee"/>
  <text x="73" y="56" text-anchor="middle" fill="#67e8f9" font-size="9.5" font-weight="700">L5–L7 Data</text>
  <text x="73" y="71" text-anchor="middle" fill="#cbd5e1" font-size="8.5">App / Payload</text>
  <rect x="144" y="34" width="122" height="50" rx="6" fill="#11192c" stroke="#f59e0b"/>
  <text x="205" y="56" text-anchor="middle" fill="#fcd34d" font-size="9.5" font-weight="700">L4 Transport</text>
  <text x="205" y="71" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Segment / Datagram</text>
  <rect x="278" y="34" width="122" height="50" rx="6" fill="#11192c" stroke="#22d3ee"/>
  <text x="339" y="56" text-anchor="middle" fill="#67e8f9" font-size="9.5" font-weight="700">L3 Network</text>
  <text x="339" y="71" text-anchor="middle" fill="#cbd5e1" font-size="8.5">IP Packet</text>
  <rect x="412" y="34" width="114" height="50" rx="6" fill="#11192c" stroke="#10b981"/>
  <text x="469" y="56" text-anchor="middle" fill="#6ee7b7" font-size="9.5" font-weight="700">L2 Data Link</text>
  <text x="469" y="71" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Ethernet Frame</text>
  <rect x="538" y="34" width="108" height="50" rx="6" fill="#11192c" stroke="#94a3b8"/>
  <text x="592" y="56" text-anchor="middle" fill="#f1f5f9" font-size="9.5" font-weight="700">L1 Physical</text>
  <text x="592" y="71" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Bits</text>
</svg>`,
      },
    },
    {
      id: 't4',
      badge: 'Topic 4',
      title: 'TCP/IP Model, TCP Handshake & UDP / QUIC',
      paragraphs: [
        'The practical internet runs on the 4-layer TCP/IP model: Application, Transport, Internet, and Network Access (Link). At the Transport layer, TCP provides reliable, ordered byte-stream delivery using sequence numbers, acknowledgments, and flow/congestion control, initialized via the three-way handshake: SYN → SYN-ACK → ACK.',
        'UDP is connectionless and does not guarantee delivery or ordering, making it ideal for low-latency DNS queries, NTP, streaming, and modern transports built atop UDP. Specifically, HTTP/3 uses QUIC over UDP (commonly UDP port 443), so not all HTTPS traffic uses TCP.',
      ],
      diagram: {
        title: 'Figure 4: TCP Three-Way Handshake (SYN → SYN-ACK → ACK)',
        caption: 'TCP establishes reliable, ordered byte-stream state before exchanging application bytes.',
        svg: `<svg viewBox="0 0 660 135" role="img" aria-label="TCP three-way handshake" xmlns="http://www.w3.org/2000/svg">
  <rect width="660" height="135" rx="10" fill="#070b14"/>
  <rect x="30" y="20" width="120" height="95" rx="8" fill="#11192c" stroke="#22d3ee"/>
  <text x="90" y="68" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="700">Client</text>
  <rect x="510" y="20" width="120" height="95" rx="8" fill="#11192c" stroke="#10b981"/>
  <text x="570" y="68" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700">Server</text>
  <line x1="150" y1="38" x2="505" y2="38" stroke="#22d3ee" stroke-width="2"/>
  <text x="330" y="31" text-anchor="middle" fill="#67e8f9" font-size="10.5" font-weight="700">1. SYN (seq=x) &rarr;</text>
  <line x1="510" y1="68" x2="155" y2="68" stroke="#f59e0b" stroke-width="2"/>
  <text x="330" y="61" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="700">&larr; 2. SYN-ACK (seq=y, ack=x+1)</text>
  <line x1="150" y1="98" x2="505" y2="98" stroke="#10b981" stroke-width="2"/>
  <text x="330" y="91" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-weight="700">3. ACK (ack=y+1) &rarr;</text>
</svg>`,
      },
    },
    {
      id: 't5',
      badge: 'Topic 5',
      title: 'IP Addressing and MAC Addressing',
      paragraphs: [
        'IPv4 uses 32-bit addresses, including RFC 1918 private ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) used inside LANs with NAT. When an IPv4 host fails to receive a DHCP lease, it may fall back to APIPA (169.254.0.0/16)—an IPv4 link-local mechanism that does not apply to IPv6. IPv6 uses 128-bit addressing to provide vast address space and native link-local (fe80::/10) discovery.',
        'Static IP configuration can be manual on the host or reservation-based on a DHCP server. At the link layer, a 48-bit MAC address identifies a network interface on the local segment; MAC addresses can be locally administered or changed in software, so MAC filtering alone is not a strong security boundary.',
      ],
      table: {
        headers: ['Address Type', 'Format / Range', 'Scope & Key Property'],
        rows: [
          ['Private IPv4 (RFC 1918)', '10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16', 'Internal LANs; not globally routed on public internet'],
          ['APIPA (IPv4 Link-Local)', '169.254.0.0/16', 'IPv4 fallback when DHCP fails (does not apply to IPv6)'],
          ['IPv6', '128-bit (e.g., 2001:db8::/32 doc)', 'Vast address space; uses NDP instead of IPv4 ARP'],
          ['MAC Address', '48-bit hex (e.g., 02:42:ac:11:00:02)', 'Local-link interface ID; can be locally administered/changed'],
        ],
      },
    },
    {
      id: 't6',
      badge: 'Topic 6',
      title: 'Networking Devices',
      paragraphs: [
        'Layer 2 switches learn MAC addresses per port and forward Ethernet frames within a local broadcast domain (or VLAN). Layer 3 routers inspect destination IP addresses, consult routing tables, and forward IP packets across subnets—rewriting link-layer framing at each routed hop (subject to normal routing and NAT behavior).',
        'Firewalls inspect traffic across network boundaries using stateful connection tracking and application/identity rules, while wireless access points bridge RF clients onto switched Ethernet infrastructure.',
      ],
    },
    {
      id: 't7',
      badge: 'Topic 7',
      title: 'Essential Networking Protocols and Services',
      paragraphs: [
        'Port numbers below are conventional defaults—not absolute guarantees—because services can be configured on non-standard ports.',
      ],
      table: {
        headers: ['Protocol', 'Conventional Default Port(s)', 'Notes'],
        rows: [
          ['DNS', 'UDP / TCP 53', 'Domain name resolution; responses may be cached'],
          ['DHCP', 'UDP 67 (server) / UDP 68 (client)', 'Dynamic IPv4 lease assignment (or reservations)'],
          ['HTTP / HTTPS', 'TCP 80 / TCP 443 (HTTP/3 uses UDP 443)', 'Not all HTTPS uses TCP; HTTP/3 runs QUIC over UDP'],
          ['SSH', 'TCP 22', 'Encrypted remote shell and tunneling'],
          ['FTP', 'TCP 21 (control)', 'Data channel behavior depends on active/passive mode'],
          ['SFTP', 'TCP 22 (conventional)', 'SSH-based file transfer; it is NOT FTP'],
          ['SMTP', 'TCP 25, 587 (submission), 465 (implicit TLS)', 'Mail transfer and authenticated submission'],
          ['POP3 / IMAP', 'POP3: 110 / 995 (TLS) · IMAP: 143 / 993 (TLS)', 'Mailbox retrieval protocols'],
          ['NTP', 'UDP 123', 'Time synchronization critical for log/TLS accuracy'],
        ],
      },
    },
    {
      id: 't8',
      badge: 'Topic 8',
      title: 'How Data Travels Across a Network',
      paragraphs: [
        'When a host (192.168.10.25/24) accesses https://portal.example.test (198.51.100.20): (1) It checks its DNS cache or queries DNS (UDP/TCP 53). (2) Because the destination IP is outside its local subnet, it uses ARP on the local link to resolve the default gateway’s MAC address (not the remote server’s MAC). (3) Each router along the path forwards the IP packet and rewrites the link-layer frame for the next hop. (4) Transport establishes TCP (SYN/SYN-ACK/ACK) or QUIC over UDP, and TLS protects the HTTP exchange. DNS, ARP, TCP, and TLS state may be cached or reused.',
      ],
      diagram: {
        title: 'Figure 5: End-to-End Packet Journey (ARP for Gateway + Hop-by-Hop Frame Rewrite)',
        caption: 'ARP resolves the local default gateway MAC; routers rewrite link-layer frames at every routed hop.',
        svg: `<svg viewBox="0 0 660 120" role="img" aria-label="End-to-end packet journey" xmlns="http://www.w3.org/2000/svg">
  <rect width="660" height="120" rx="10" fill="#070b14"/>
  <rect x="14" y="30" width="142" height="56" rx="8" fill="#11192c" stroke="#22d3ee"/>
  <text x="85" y="54" text-anchor="middle" fill="#67e8f9" font-size="10" font-weight="700">1. DNS Lookup</text>
  <text x="85" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9">UDP/TCP 53 or Cache</text>
  <line x1="156" y1="58" x2="178" y2="58" stroke="#64748b" stroke-width="2"/>
  <rect x="178" y="30" width="148" height="56" rx="8" fill="#11192c" stroke="#f59e0b"/>
  <text x="252" y="54" text-anchor="middle" fill="#fcd34d" font-size="10" font-weight="700">2. ARP Gateway MAC</text>
  <text x="252" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9">Local-Link IPv4 Only</text>
  <line x1="326" y1="58" x2="348" y2="58" stroke="#64748b" stroke-width="2"/>
  <rect x="348" y="30" width="148" height="56" rx="8" fill="#11192c" stroke="#10b981"/>
  <text x="422" y="54" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="700">3. Routed Hops</text>
  <text x="422" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9">L2 Frame Rewritten</text>
  <line x1="496" y1="58" x2="518" y2="58" stroke="#64748b" stroke-width="2"/>
  <rect x="518" y="30" width="128" height="56" rx="8" fill="#11192c" stroke="#22d3ee"/>
  <text x="582" y="54" text-anchor="middle" fill="#67e8f9" font-size="10" font-weight="700">4. TCP/QUIC + TLS</text>
  <text x="582" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9">HTTPS Session</text>
</svg>`,
      },
    },
  ],
  lab: {
    title: 'Guided Hands-On Lab: Safe Read-Only Network Inspection (Linux / WSL)',
    objectives: [
      'Inspect local IPv4/IPv6 addresses, default gateway routes, ARP/neighbor cache, and listening sockets.',
      'Observe how DNS resolution and local routing tables work without scanning external targets.',
    ],
    prerequisites: ['Local Linux VM or WSL terminal with iproute2 and dnsutils/bind-utils.'],
    commands: `# 1. Inspect local interfaces (IPv4, IPv6, MAC addresses)
ip addr show

# 2. Inspect routing table and default gateway
ip route show

# 3. Inspect IPv4 ARP / IPv6 Neighbor cache
ip neigh show

# 4. Inspect local listening TCP/UDP sockets
ss -tuln

# 5. Query DNS for documentation/test domain (never scan external unauthorized hosts)
dig example.com A +short`,
    expectedObservations:
      'You will see your local interface MAC address, private IPv4 or 169.254.x.x APIPA address if DHCP failed, default gateway IP, cached neighbor MACs, and listening ports (e.g., 53, 22).',
    reflectionQuestions: [
      'Why does ip neigh show the MAC address of your default gateway rather than remote internet web servers?',
      'If a host displays 169.254.x.x, what service failed and how would you verify it?',
    ],
  },
  connections: [
    { name: 'Practice Labs', desc: 'Inspect local interfaces, sockets, and packet captures in isolated sandboxes.' },
    { name: 'Investigations', desc: 'Correlate DNS, ARP, proxy, and firewall logs without over-claiming from timeouts.' },
    { name: 'Security Tools', desc: 'Use Wireshark, ss, ip, and dig to validate network posture.' },
    { name: 'CTF Arena', desc: 'Analyze PCAPs, HTTP/TCP streams, and non-standard service ports.' },
    { name: 'Projects', desc: 'Design segmented VLAN/subnet topologies with least-privilege firewall rules.' },
    { name: 'Career Kit', desc: 'Walk interviewers through end-to-end packet flow from DNS and ARP to TLS.' },
  ],
  revisionNotes: [
    'OSI is a conceptual 7-layer reference model; TLS spans multiple layers rather than exclusively Layer 6.',
    'TCP = reliable ordered byte-stream (SYN → SYN-ACK → ACK); UDP = connectionless; HTTP/3 uses QUIC over UDP.',
    'APIPA (169.254.0.0/16) is IPv4-only when DHCP fails; IPv6 uses 128-bit addressing.',
    'ARP resolves IPv4 on the local link; routers rewrite link-layer frames at each hop.',
  ],
  glossary: [
    { term: 'PDU', definition: 'Protocol Data Unit: Segment/Datagram (L4), Packet (L3), Frame (L2), Bits (L1).' },
    { term: 'ARP', definition: 'Address Resolution Protocol: resolves IPv4 addresses to MAC addresses on the local link.' },
    { term: 'APIPA', definition: 'Automatic Private IP Addressing (169.254.0.0/16) for IPv4 when DHCP fails.' },
    { term: 'QUIC', definition: 'Encrypted multiplexed transport protocol over UDP used by HTTP/3.' },
  ],
  exercises: [
    'Identify the private IPv4 range containing 172.20.14.5.',
    'Explain why SFTP (TCP 22) is unrelated to FTP (TCP 21).',
    'Trace the 3 steps of a TCP handshake and explain what happens if SYN-ACK is dropped.',
  ],
  references: [
    { label: 'RFC 1918: Address Allocation for Private Internets', url: 'https://datatracker.ietf.org/doc/html/rfc1918' },
    { label: 'RFC 3927: Dynamic Configuration of IPv4 Link-Local Addresses (APIPA)', url: 'https://datatracker.ietf.org/doc/html/rfc3927' },
    { label: 'RFC 9293: Transmission Control Protocol (TCP)', url: 'https://datatracker.ietf.org/doc/html/rfc9293' },
    { label: 'RFC 9114: HTTP/3 (QUIC over UDP)', url: 'https://datatracker.ietf.org/doc/html/rfc9114' },
    { label: 'IANA Service Name and Transport Protocol Port Number Registry', url: 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml' },
  ],
};
