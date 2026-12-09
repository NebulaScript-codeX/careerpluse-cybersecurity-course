/**
 * Backend-only assessment definition and grading key for Module 02, Lesson 01.
 * 14 questions totaling exactly 100 marks. Pass mark: 60%.
 * NEVER expose `correct`, `correctOrder`, `rubric`, or `explanation`
 * in pre-submission API responses or frontend bundles.
 */

export const M02_L1_ASSESSMENT = {
  lessonId: 'cs-m02-l01',
  courseId: 'cybersecurity',
  moduleId: '02',
  lessonNumber: 1,
  prerequisiteLessonIds: [
    'cs-m01-l01',
    'cs-m01-l02',
    'cs-m01-l03',
    'cs-m01-l04',
    'cs-m01-l05',
  ],
  title: 'Module 02 · Lesson 01 Assessment: Computer Networking Fundamentals',
  sourceStatus: 'complete',
  passPercent: 60,
  totalPoints: 100,
  xpReward: 150,
  minutesSpent: 90,
  questions: [
    // Q1 — 5 Marks (MCQ)
    {
      id: 'cs-m02-l01-q1',
      type: 'mcq',
      points: 5,
      prompt:
        'Which Protocol Data Unit (PDU) corresponds to the Network Layer (Layer 3) when forwarding IPv4/IPv6 traffic across routed hops?',
      options: [
        { id: 'a', label: 'TCP Segment' },
        { id: 'b', label: 'IP Packet' },
        { id: 'c', label: 'Ethernet Frame' },
        { id: 'd', label: 'Physical Bits' },
      ],
      correct: 'b',
      explanation:
        'Layer 4 uses TCP segments or UDP datagrams, Layer 3 uses IP packets, Layer 2 uses frames (e.g., Ethernet), and Layer 1 transmits physical bits.',
    },
    // Q2 — 5 Marks (MCQ)
    {
      id: 'cs-m02-l01-q2',
      type: 'mcq',
      points: 5,
      prompt:
        'A Windows/Linux workstation fails to reach a DHCP server and automatically assigns itself 169.254.42.18/16. What does this address indicate?',
      options: [
        { id: 'a', label: 'An IPv6 global unicast address' },
        { id: 'b', label: 'IPv4 APIPA (link-local) addressing used when DHCP configuration fails' },
        { id: 'c', label: 'A public routable Class A address' },
        { id: 'd', label: 'A hardware-burned permanent MAC address' },
      ],
      correct: 'b',
      explanation:
        'APIPA (169.254.0.0/16) is IPv4 link-local addressing commonly used when DHCP fails. It does not apply to IPv6.',
    },
    // Q3 — 6 Marks (Diagram Identification)
    {
      id: 'cs-m02-l01-q3',
      type: 'short_answer',
      points: 6,
      prompt:
        'Inspect the OSI & PDU Encapsulation diagram below. Identify Layer X (Layer 4) and Layer Y (Layer 3) along with their PDUs.',
      diagramSvg: `<svg viewBox="0 0 660 115" style="width:100%;max-width:640px;height:auto;display:block;margin:0 auto" xmlns="http://www.w3.org/2000/svg">
  <rect width="660" height="115" rx="10" fill="#0d1322" stroke="#334155"/>
  <rect x="14" y="32" width="118" height="50" rx="6" fill="#11192c" stroke="#22d3ee"/>
  <text x="73" y="54" text-anchor="middle" fill="#67e8f9" font-size="9.5" font-weight="700">L5–L7 App/Sess</text>
  <text x="73" y="69" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Data / Stream</text>
  <rect x="144" y="32" width="122" height="50" rx="6" fill="#11192c" stroke="#f59e0b" stroke-width="2"/>
  <text x="205" y="61" text-anchor="middle" fill="#fcd34d" font-size="10" font-weight="800">L4: [Layer X]</text>
  <rect x="278" y="32" width="122" height="50" rx="6" fill="#11192c" stroke="#f59e0b" stroke-width="2"/>
  <text x="339" y="61" text-anchor="middle" fill="#fcd34d" font-size="10" font-weight="800">L3: [Layer Y]</text>
  <rect x="412" y="32" width="114" height="50" rx="6" fill="#11192c" stroke="#10b981"/>
  <text x="469" y="54" text-anchor="middle" fill="#6ee7b7" font-size="9.5" font-weight="700">L2 Data Link</text>
  <text x="469" y="69" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Ethernet Frame</text>
  <rect x="538" y="32" width="108" height="50" rx="6" fill="#11192c" stroke="#94a3b8"/>
  <text x="592" y="54" text-anchor="middle" fill="#f1f5f9" font-size="9.5" font-weight="700">L1 Physical</text>
  <text x="592" y="69" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Bits / Signals</text>
</svg>`,
      placeholder: 'Identify Layer 4 (Transport + Segment/Datagram) and Layer 3 (Network + IP Packet)...',
      minLength: 25,
      rubric: {
        requiredConceptGroups: [
          ['transport', 'segment', 'datagram'],
          ['network', 'packet'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Layer 4 is Transport (TCP Segment / UDP Datagram) and Layer 3 is Network (IP Packet).',
    },
    // Q4 — 6 Marks (Matching — Conventional Default Ports)
    {
      id: 'cs-m02-l01-q4',
      type: 'match',
      points: 6,
      prompt: 'Match each networking protocol to its conventional default port and transport:',
      pairs: [
        { id: 'pr1', left: 'DNS', correctRight: 'UDP/TCP 53' },
        { id: 'pr2', left: 'DHCP', correctRight: 'UDP 67/68' },
        { id: 'pr3', left: 'SFTP (SSH-based, not FTP)', correctRight: 'TCP 22' },
        { id: 'pr4', left: 'NTP', correctRight: 'UDP 123' },
      ],
      rightOptions: ['TCP 22', 'UDP 123', 'UDP/TCP 53', 'UDP 67/68'],
      explanation:
        'Conventional defaults: DNS = UDP/TCP 53; DHCP = UDP 67/68; SFTP = TCP 22 (SSH-based, not FTP); NTP = UDP 123.',
    },
    // Q5 — 6 Marks (Ordering — Encapsulation)
    {
      id: 'cs-m02-l01-q5',
      type: 'order',
      points: 6,
      prompt: 'Order the data encapsulation steps from top (Application) down to the Physical wire:',
      items: [
        { id: 'frame', label: 'Data Link Layer: Ethernet Frame' },
        { id: 'app', label: 'Application Layer: User / Protocol Data' },
        { id: 'bits', label: 'Physical Layer: Bits on wire / fiber / RF' },
        { id: 'net', label: 'Network Layer: IP Packet' },
        { id: 'trans', label: 'Transport Layer: TCP Segment / UDP Datagram' },
      ],
      correctOrder: ['app', 'trans', 'net', 'frame', 'bits'],
      explanation:
        'Encapsulation proceeds: Application Data → Transport Segment/Datagram → Network IP Packet → Data Link Frame → Physical Bits.',
    },
    // Q6 — 8 Marks (TCP vs UDP vs HTTP/3 QUIC)
    {
      id: 'cs-m02-l01-q6',
      type: 'short_answer',
      points: 8,
      prompt:
        'Compare TCP and UDP delivery guarantees, describe the TCP three-way handshake, and explain why the statement "all HTTPS traffic uses TCP 443" is inaccurate.',
      placeholder: 'Compare TCP reliable ordered byte-stream vs UDP, SYN/SYN-ACK/ACK, and HTTP/3 QUIC over UDP 443...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['tcp', 'reliable', 'ordered', 'byte', 'syn', 'ack'],
          ['udp', 'guarantee', 'connectionless', 'ordering'],
          ['http/3', 'quic', 'udp 443', '443'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'TCP provides reliable, ordered byte-stream delivery established via SYN → SYN-ACK → ACK. UDP does not guarantee delivery or ordering. HTTP/3 uses QUIC over UDP (commonly UDP 443), so not all HTTPS traffic uses TCP.',
    },
    // Q7 — 8 Marks (ARP & Router Hop-by-Hop Framing)
    {
      id: 'cs-m02-l01-q7',
      type: 'short_answer',
      points: 8,
      prompt:
        'A host (192.168.10.25/24) sends an IP packet to a remote server (198.51.100.20). Why does the host use ARP to resolve its default gateway’s MAC address rather than the remote server’s MAC address, and what happens to link-layer framing at each routed hop?',
      placeholder: 'Explain ARP local-link IPv4 resolution, gateway MAC, and router link-layer frame rewriting...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['arp', 'local', 'link', 'gateway', 'router'],
          ['frame', 'framing', 'mac', 'hop', 'rewrite', 'change', 'forward'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'ARP is an IPv4 local-link resolution protocol—it cannot resolve MAC addresses across routed networks. The host ARPs for the default gateway’s MAC, and each router strips and rewrites link-layer framing for the next hop while forwarding the IP packet.',
    },
    // Q8 — 8 Marks (Topologies & Network Types)
    {
      id: 'cs-m02-l01-q8',
      type: 'short_answer',
      points: 8,
      prompt:
        'Contrast Star and Mesh network topologies in terms of fault tolerance and cabling/complexity, and distinguish a LAN from a WAN.',
      placeholder: 'Contrast Star (central switch SPOF) vs Mesh (redundant paths), and LAN (local) vs WAN (wide geographic)...',
      minLength: 45,
      rubric: {
        requiredConceptGroups: [
          ['star', 'switch', 'central', 'single point'],
          ['mesh', 'redundant', 'fault', 'cost', 'complexity'],
          ['lan', 'wan', 'local', 'geographic', 'wide'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Star topologies connect nodes to a central switch (easy to manage, but central switch is a single point of failure). Mesh topologies provide redundant paths and high fault tolerance at higher cost/complexity. LANs cover local sites; WANs interconnect geographically dispersed sites.',
    },
    // Q9 — 7 Marks (APIPA & Static IP Troubleshooting)
    {
      id: 'cs-m02-l01-q9',
      type: 'short_answer',
      points: 7,
      prompt:
        'A workstation shows 169.254.12.9/16 and cannot reach external resources. Diagnose the likely cause, state whether APIPA applies to IPv6, and explain two ways static IP addressing can be configured.',
      placeholder: 'Diagnose DHCP failure (APIPA), confirm IPv4-only (not IPv6), and explain manual vs DHCP reservation...',
      minLength: 45,
      rubric: {
        requiredConceptGroups: [
          ['dhcp', 'apipa', 'fail', 'link-local'],
          ['ipv6', 'not', 'only ipv4', 'does not apply'],
          ['manual', 'reservation'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        '169.254.x.x indicates IPv4 APIPA fallback after DHCP failure. APIPA does not apply to IPv6. Static IPs can be configured manually on the host or via DHCP reservations.',
    },
    // Q10 — 8 Marks (Protocols & Encrypted Mail/File Transfer)
    {
      id: 'cs-m02-l01-q10',
      type: 'short_answer',
      points: 8,
      prompt:
        'Explain the difference between FTP and SFTP (including default ports), and list the conventional plaintext vs. implicit-TLS ports for SMTP, POP3, and IMAP.',
      placeholder: 'Contrast FTP (TCP 21 control + active/passive) vs SFTP (SSH TCP 22, not FTP), and SMTP/POP3/IMAP ports...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['ftp', '21', 'sftp', '22', 'ssh'],
          ['smtp', '25', '587', '465'],
          ['pop3', '110', '995', 'imap', '143', '993'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'FTP uses TCP 21 for control (with active/passive data channels); SFTP is an SSH-based protocol commonly on TCP 22 (not FTP). Defaults: SMTP (25, 587, 465 implicit TLS), POP3 (110 / 995 implicit TLS), IMAP (143 / 993 implicit TLS).',
    },
    // Q11 — 8 Marks (OSI Conceptual Model & TLS/Caching)
    {
      id: 'cs-m02-l01-q11',
      type: 'short_answer',
      points: 8,
      prompt:
        'Explain why the OSI model is a conceptual reference rather than a strict implementation blueprint, why TLS should not be treated as exclusively an OSI Presentation Layer protocol, and how caching affects DNS, ARP, TCP, and TLS.',
      placeholder: 'Explain OSI conceptual nature, TLS spanning multiple layers/TCP-IP, and DNS/ARP/TCP/TLS caching/reuse...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['conceptual', 'reference', 'osi'],
          ['tls', 'presentation', 'exclusively', 'session', 'transport', 'application'],
          ['cache', 'cached', 'reuse', 'dns', 'arp', 'tcp'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'OSI is a conceptual reference model; real stacks (TCP/IP) do not map 1:1 to every OSI layer, and TLS spans encryption, session/handshake, and transport integration rather than living exclusively in Layer 6. DNS, ARP, TCP connections, and TLS sessions are frequently cached or reused.',
    },
    // Q12 — 7 Marks (MAC Addresses & Link-Layer Security)
    {
      id: 'cs-m02-l01-q12',
      type: 'short_answer',
      points: 7,
      prompt:
        'What does a MAC address identify, can it be changed or locally administered, and why is MAC-address allowlisting alone insufficient as a strong security control?',
      placeholder: 'Explain link-layer interface ID, locally administered/spoofable MACs, and why MAC allowlisting is weak...',
      minLength: 40,
      rubric: {
        requiredConceptGroups: [
          ['interface', 'link', 'layer 2', 'nic'],
          ['spoof', 'change', 'locally administered', 'modify'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'A MAC address identifies a network interface at the link layer, but it can be locally administered or changed in software—so MAC allowlisting alone is easily bypassed.',
    },
    // Q13 — 8 Marks (Troubleshooting vs Attack Triage)
    {
      id: 'cs-m02-l01-q13',
      type: 'short_answer',
      points: 8,
      prompt:
        'A workstation experiences intermittent DNS timeouts and an unfamiliar external DNS query. Explain why this alone does not prove a cyberattack and list three checks to distinguish benign network issues from malicious activity.',
      placeholder: 'Explain benign causes (resolver outage, CDN, cache miss) and list DNS/process/proxy/firewall checks...',
      minLength: 45,
      rubric: {
        requiredConceptGroups: [
          ['proof', 'benign', 'timeout', 'resolver', 'cache', 'false positive', 'not prove'],
          ['log', 'process', 'dns', 'firewall', 'edr', 'packet', 'check'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Timeouts and unfamiliar DNS queries can result from resolver outages, ISP/CDN routing, or normal updates—not automatically an attack. Correlate local process telemetry, DNS response codes, firewall/proxy logs, and destination reputation.',
    },
    // Q14 — 10 Marks (Integrated End-to-End Packet Journey)
    {
      id: 'cs-m02-l01-q14',
      type: 'short_answer',
      points: 10,
      prompt:
        'Trace the end-to-end journey when a user on 192.168.10.25/24 opens https://portal.example.test: cover DNS resolution, ARP for the default gateway, router hop-by-hop frame rewriting, TCP/QUIC transport, and TLS encryption.',
      placeholder: 'Trace DNS (UDP/TCP 53 or cache) → ARP for gateway MAC → Router frame rewrite per hop → TCP 3-way handshake or QUIC UDP 443 → TLS...',
      minLength: 65,
      rubric: {
        requiredConceptGroups: [
          ['dns', '53', 'resolve'],
          ['arp', 'gateway', 'mac'],
          ['router', 'frame', 'hop', 'packet'],
          ['tcp', 'syn', 'quic', '443', 'tls'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        '1) DNS resolves portal.example.test (UDP/TCP 53 or cache); 2) Host uses ARP on the local link to get the default gateway’s MAC; 3) Each router forwards the IP packet while rewriting link-layer framing; 4) Transport establishes TCP (SYN/SYN-ACK/ACK on TCP 443) or QUIC (UDP 443); 5) TLS encrypts the HTTP application exchange.',
    },
  ],
};
