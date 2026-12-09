/**
 * Student-facing lesson content for Module 02, Lesson 04 (cs-m02-l04),
 * stored in MongoDB `Lesson` collection via seedDatabase.js and served via
 * GET /api/progress/lesson/:lessonId/content.
 * Contains ZERO answer keys or grading rubrics.
 */

export const M02_L4_LESSON_CONTENT = {
  lessonSlug: 'cs-m02-l04',
  lessonNumber: 4,
  title: 'Network Traffic Analysis, Packet Capture & Wireshark',
  estimatedTime: '90–120 min',
  difficulty: 'Beginner to Intermediate',
  xp: 150,
  status: 'Proposed',
  prerequisites: [
    'M02 L1 — Computer Networking Fundamentals: How Networks Communicate',
    'M02 L2 — IP Addressing, Subnetting, Routing & Switching',
    'M02 L3 — Network Protocols, Ports & Application Services',
  ],
  objectives: [
    'Explain packet capture visibility limits on switched networks (NIC scope, SPAN/mirror ports, network TAPs, and packet drops).',
    'Trace Ethernet → IP → TCP segment / UDP datagram → Application encapsulation accurately.',
    'Analyze TCP three-way handshakes, sequence/acknowledgment numbers, retransmissions, duplicate ACKs, and RST behavior without overclaiming root causes.',
    'Distinguish Capture Filters (libpcap/BPF) from Display Filters in Wireshark, including expressions like icmp that are valid in both contexts.',
    'Apply TLS 1.3 visibility realities and evidence-correlation workflows (Packet List/Details/Bytes, Protocol Hierarchy, Conversations, Follow TCP Stream) during SOC investigations.',
  ],
  slides: [
    {
      id: 1,
      eyebrow: 'Slide 01 · Traffic Visibility',
      title: 'What a Packet Capture Actually Sees',
      subtitle: 'Switched NICs, SPAN ports, TAPs, and capture-buffer drops.',
      badge: 'Module 02 · L04',
      narration:
        'A switched network interface normally captures only traffic delivered to that interface—not every packet on the wire. Broader visibility requires SPAN/mirror ports or network TAPs, and high volume or buffer/CPU limits can still cause packet drops.',
      keyPoints: [
        'Switched NICs see local unicast, broadcast, and subscribed multicast only',
        'SPAN/mirror ports & TAPs provide wider segment visibility',
        'Capture visibility ≠ full payload interpretability (e.g., TLS encryption)',
      ],
    },
    {
      id: 2,
      eyebrow: 'Slide 02 · Encapsulation',
      title: 'Packet Structure & Encapsulation',
      subtitle: 'Frames carry IP packets; IP packets carry TCP segments or UDP datagrams.',
      badge: 'Encapsulation',
      narration:
        'In Wireshark, each captured frame nests headers from Layer 2 outward-in: Ethernet Frame → IP Packet → TCP Segment (or UDP Datagram) → Application Payload. Transport headers always precede application data.',
      keyPoints: [
        'Ethernet frame encapsulates the IP packet',
        'TCP uses segments; UDP uses datagrams (never "UDP segments")',
        'Wireshark Packet Details decodes each header layer top-to-bottom',
      ],
    },
    {
      id: 3,
      eyebrow: 'Slide 03 · TCP & UDP Analysis',
      title: 'Handshakes, Retransmissions, Duplicate ACKs & RST',
      subtitle: 'Reading transport-layer state without jumping to conclusions.',
      badge: 'TCP · UDP',
      narration:
        'TCP establishes sessions via SYN → SYN-ACK → ACK and tracks reliability with sequence and acknowledgment numbers. Retransmissions and duplicate ACKs can arise from packet loss, reordering, or congestion, while a TCP RST signals an abrupt reset/rejection/termination—not automatic proof of a closed port or attack.',
      keyPoints: [
        'SYN → SYN-ACK → ACK establishes sequence numbers & windowing',
        'Retransmissions/Dup ACKs: loss, reordering, or congestion (multiple causes)',
        'UDP has no handshake, sequencing, or built-in retransmission',
      ],
    },
    {
      id: 4,
      eyebrow: 'Slide 04 · TLS 1.3 Visibility',
      title: 'What Wireshark Sees in HTTPS / TLS 1.3 Traffic',
      subtitle: 'Why Wireshark cannot automatically read encrypted HTTPS payloads.',
      badge: 'TLS 1.3',
      narration:
        'Wireshark does not automatically decrypt HTTPS. IP addresses, ports, and some handshake metadata remain visible, but TLS 1.3 encrypts more of the handshake—including certificates—than older TLS versions. SNI may appear in ClientHello unless Encrypted Client Hello (ECH) conceals it.',
      keyPoints: [
        'TLS 1.3 encrypts certificates and more handshake fields than TLS 1.2',
        'SNI may be visible in ClientHello unless ECH is enabled',
        'Decryption requires authorized session secrets; SOCs correlate DNS/proxy/EDR logs',
      ],
    },
    {
      id: 5,
      eyebrow: 'Slide 05 · Wireshark Panes',
      title: 'Packet List, Packet Details & Packet Bytes',
      subtitle: 'Plus Protocol Hierarchy, Conversations, Endpoints & Follow TCP Stream.',
      badge: 'Wireshark UI',
      narration:
        'Wireshark pairs three synchronized panes (Packet List, Packet Details, Packet Bytes) with summary statistics (Protocol Hierarchy, Conversations, Endpoints). Follow TCP Stream reconstructs the byte stream—though encrypted TLS streams remain unreadable without authorized keys.',
      keyPoints: [
        'Packet List (summary) · Packet Details (headers) · Packet Bytes (hex/ASCII)',
        'Protocol Hierarchy, Conversations & Endpoints summarize who talked to whom',
        'Follow TCP Stream reconstructs streams; encrypted payloads stay encrypted',
      ],
    },
    {
      id: 6,
      eyebrow: 'Slide 06 · Capture vs Display Filters',
      title: 'BPF Capture Filters vs. Wireshark Display Filters',
      subtitle: 'Filtering at capture time vs. filtering an existing capture.',
      badge: 'Filters',
      narration:
        'Capture filters use libpcap/BPF syntax (host 192.168.1.10, port 53, tcp port 443) to drop unwanted packets before writing to disk. Display filters use Wireshark syntax (dns, tls, tcp.port == 443, ip.addr == 192.168.1.10) on already captured packets. Notably, "icmp" is valid in BOTH syntaxes.',
      keyPoints: [
        'Capture (BPF): host 192.168.1.10 · port 53 · tcp port 443',
        'Display: tcp.port == 443 · ip.addr == 192.168.1.10 · dns.qry.name contains "example"',
        '"icmp" is valid in BOTH capture-filter and display-filter contexts',
      ],
    },
    {
      id: 7,
      eyebrow: 'Slide 07 · CLI Tools',
      title: 'Passive Capture vs. Active Traffic-Generating Commands',
      subtitle: 'tcpdump, ss -tuln, ip addr vs. ping, dig, nslookup, and curl -I.',
      badge: 'CLI',
      narration:
        'Interface names vary across systems (not every Linux host uses eth0—many use ens33, enp0s3, or wlan0). Also remember: tcpdump and ss observe traffic/sockets passively, whereas ping, dig, and curl -I actively generate network traffic.',
      keyPoints: [
        'Linux interface names vary (eth0, ens33, enp0s3, wlan0)',
        'tcpdump & ss observe; ping, dig & curl -I generate traffic',
        'Capture only on your own host or authorized lab segments',
      ],
    },
    {
      id: 8,
      eyebrow: 'Slide 08 · Defensive Investigation',
      title: 'Evidence, Indicators, Hypotheses & Confirmed Findings',
      subtitle: 'Why packet anomalies are investigation leads—not automatic proof.',
      badge: 'SOC Workflow',
      narration:
        'Unusual DNS queries, non-standard ports, outbound flows, and TCP resets are investigation leads. Analysts must distinguish raw observable evidence from suspicious indicators, form hypotheses, and correlate host, identity, firewall, DNS, proxy, and EDR logs before confirming a finding.',
      keyPoints: [
        'Observable evidence → Suspicious indicator → Hypothesis → Confirmed finding',
        'Correlate packet captures with DNS, proxy, firewall & EDR logs',
        'Retransmissions and RSTs alone do not prove an attack',
      ],
    },
    {
      id: 9,
      eyebrow: 'Slide 09 · Guided Lab',
      title: 'Safe Local Capture & Filter Practice',
      subtitle: 'Generating controlled loopback/DNS/HTTP traffic and inspecting it in Wireshark.',
      badge: 'Hands-On Lab',
      narration:
        'In an isolated lab VM or on your own loopback/local interface, capture a small controlled trace while running ping, dig, and curl -I, then apply display filters, inspect TCP handshakes, and observe TLS metadata.',
      keyPoints: [
        'Verify your actual interface name with ip addr first',
        'Practice capture filters vs. display filters safely',
        'Observe encrypted TLS 1.3 behavior firsthand',
      ],
    },
  ],
  topics: [
    {
      id: 'topic-1',
      badge: 'T1',
      title: 'Introduction to Network Traffic Analysis & Capture Visibility',
      subtitle: 'Switched interfaces, SPAN/mirror ports, TAPs, and packet drops',
      paragraphs: [
        'Network Traffic Analysis (NTA) examines packets and flow metadata moving across a network to troubleshoot performance, verify security controls, and investigate incidents. Before analyzing a single packet, however, an engineer must understand capture visibility—what the capture point can and cannot see.',
        'On a modern switched Ethernet network, a host’s network interface card (NIC) normally receives only unicast frames addressed to its own MAC address, plus local broadcast and subscribed multicast frames. It does not automatically see unicast traffic between two other hosts on the same switch. To gain broader segment visibility, defenders deploy switch SPAN (Switched Port Analyzer / mirror) ports or dedicated hardware network TAPs (Test Access Points) at strategic chokepoints.',
        'Even with a mirror port or TAP, captures can suffer packet drops due to ring-buffer limits, CPU saturation, NIC driver constraints, or burst traffic volume. Furthermore, capture visibility is distinct from payload interpretability: seeing every encrypted TLS 1.3 packet on the wire does not mean you can read the application data inside.',
      ],
      callout: {
        variant: 'amber',
        title: 'Visibility Check Before Analysis',
        text: 'Always verify where a PCAP was collected (endpoint NIC, SPAN port, or TAP) and check capture statistics for dropped packets before concluding that missing traffic never occurred.',
      },
    },
    {
      id: 'topic-2',
      badge: 'T2',
      title: 'Packet Structure & Encapsulation',
      subtitle: 'Ethernet frames, IP packets, TCP segments vs. UDP datagrams',
      paragraphs: [
        'As data descends the protocol stack on a sending host, each layer wraps the upper-layer payload with its own header. An Ethernet frame (Layer 2) encapsulates an IPv4 or IPv6 packet (Layer 3), which in turn carries a Transport-layer PDU (Layer 4) whose header precedes the application-layer data.',
        'Use precise Layer 4 terminology: TCP encapsulates application data into TCP segments, whereas UDP encapsulates application data into UDP datagrams. Referring to every transport-layer PDU as a "TCP segment" is incorrect when analyzing DNS, QUIC, NTP, or DHCP traffic running over UDP.',
      ],
      svgDiagram: {
        title: 'Encapsulation Flow and Packet Header Structure',
        caption:
          'Ethernet headers wrap the IP packet, which wraps either a TCP segment or UDP datagram ahead of the application payload.',
        svg: `<svg viewBox="0 0 760 210" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Encapsulation flow and packet header structure">
  <rect width="760" height="210" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="28" fill="#e2e8f0" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Wire-Level Encapsulation: Ethernet → IP → TCP Segment / UDP Datagram → Data</text>

  <rect x="24" y="54" width="145" height="72" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="96" y="82" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Ethernet Header</text>
  <text x="96" y="102" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">Src/Dst MAC · Type</text>

  <rect x="175" y="54" width="155" height="72" rx="8" fill="#172554" stroke="#22d3ee" stroke-width="1.5"/>
  <text x="252" y="82" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="700" font-family="system-ui, sans-serif">IPv4 / IPv6 Header</text>
  <text x="252" y="102" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">Src/Dst IP · TTL/HL</text>

  <rect x="336" y="54" width="190" height="72" rx="8" fill="#3b0764" fill-opacity="0.55" stroke="#a855f7" stroke-width="1.5"/>
  <text x="431" y="79" text-anchor="middle" fill="#d8b4fe" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Transport Header (L4)</text>
  <text x="431" y="98" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="monospace">TCP Segment (Ports, Seq/Ack)</text>
  <text x="431" y="114" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="monospace">OR UDP Datagram (Ports, Len)</text>

  <rect x="532" y="54" width="204" height="72" rx="8" fill="#064e3b" fill-opacity="0.45" stroke="#34d399" stroke-width="1.5"/>
  <text x="634" y="82" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Application Payload</text>
  <text x="634" y="102" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">DNS · HTTP · TLS · SSH</text>

  <text x="24" y="160" fill="#94a3b8" font-size="11.5" font-family="system-ui, sans-serif">• Transport headers always precede application data.</text>
  <text x="24" y="180" fill="#94a3b8" font-size="11.5" font-family="system-ui, sans-serif">• TCP carries segments; UDP carries datagrams (no connection handshake or retransmission).</text>
</svg>`,
      },
    },
    {
      id: 'topic-3',
      badge: 'T3',
      title: 'TCP and UDP Traffic Analysis',
      subtitle: 'Handshakes, sequence/ACK tracking, retransmissions, duplicate ACKs, and RSTs',
      paragraphs: [
        'TCP is a connection-oriented, reliable byte-stream protocol. A normal session opens with a three-way handshake: the client sends SYN (with an initial sequence number), the server replies SYN-ACK (acknowledging the client’s sequence + 1 and providing its own sequence number), and the client sends ACK. During data transfer, sequence and acknowledgment numbers track ordered byte delivery while window sizes regulate flow control.',
        'When packets are delayed, dropped, or reordered, Wireshark highlights Duplicate ACKs and TCP Retransmissions. Importantly, retransmissions and duplicate ACKs do not establish a single root cause—they can stem from packet loss, out-of-order delivery, network congestion, or endpoint/path conditions. Similarly, a TCP RST (Reset) indicates an abrupt reset, rejection, or termination condition; it does not independently prove a closed port or malicious scanning.',
        'By contrast, UDP does not provide TCP-style connection establishment, sequence/acknowledgment tracking, or retransmission guarantees. Reliability, if needed by an application using UDP (such as QUIC/HTTP/3), must be implemented above UDP.',
      ],
      svgDiagram: {
        title: 'TCP Three-Way Handshake and Connection Termination',
        caption:
          'SYN → SYN-ACK → ACK establishes ordered sequencing; FIN/ACK closes gracefully while RST signals abrupt reset/termination.',
        svg: `<svg viewBox="0 0 760 225" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TCP three-way handshake and termination">
  <rect width="760" height="225" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="28" fill="#e2e8f0" font-size="14" font-weight="700" font-family="system-ui, sans-serif">TCP Three-Way Handshake &amp; Termination States</text>

  <line x1="150" y1="52" x2="150" y2="205" stroke="#22d3ee" stroke-width="2"/>
  <text x="150" y="46" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Client</text>
  <line x1="470" y1="52" x2="470" y2="205" stroke="#34d399" stroke-width="2"/>
  <text x="470" y="46" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Server</text>

  <line x1="152" y1="74" x2="464" y2="90" stroke="#38bdf8" stroke-width="2"/>
  <polygon points="468,90 459,85 459,95" fill="#38bdf8"/>
  <text x="310" y="75" text-anchor="middle" fill="#e2e8f0" font-size="11" font-family="monospace">1. SYN (Seq=x)</text>

  <line x1="468" y1="108" x2="156" y2="124" stroke="#34d399" stroke-width="2"/>
  <polygon points="152,124 161,119 161,129" fill="#34d399"/>
  <text x="310" y="109" text-anchor="middle" fill="#e2e8f0" font-size="11" font-family="monospace">2. SYN-ACK (Seq=y, Ack=x+1)</text>

  <line x1="152" y1="142" x2="464" y2="158" stroke="#38bdf8" stroke-width="2"/>
  <polygon points="468,158 459,153 459,163" fill="#38bdf8"/>
  <text x="310" y="143" text-anchor="middle" fill="#e2e8f0" font-size="11" font-family="monospace">3. ACK (Seq=x+1, Ack=y+1)</text>

  <line x1="152" y1="184" x2="464" y2="196" stroke="#fb923c" stroke-width="2" stroke-dasharray="5,4"/>
  <text x="310" y="180" text-anchor="middle" fill="#fdba74" font-size="11" font-family="monospace">Graceful: FIN/ACK   |   Abrupt reset/reject: RST</text>

  <rect x="515" y="60" width="220" height="136" rx="8" fill="#111827" stroke="#334155"/>
  <text x="530" y="84" fill="#e2e8f0" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Analysis Notes:</text>
  <text x="530" y="106" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">• Retransmissions / Dup ACKs:</text>
  <text x="538" y="122" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">loss, reordering, or congestion</text>
  <text x="530" y="146" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">• TCP RST:</text>
  <text x="538" y="162" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">abrupt reset/termination only;</text>
  <text x="538" y="177" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">not automatic proof of attack</text>
</svg>`,
      },
    },
    {
      id: 'topic-4',
      badge: 'T4',
      title: 'Wireshark Fundamentals, Filters & TLS 1.3 Visibility',
      subtitle: 'Panes, statistics, BPF Capture Filters vs. Display Filters, and TLS realities',
      paragraphs: [
        'Wireshark organizes packet inspection across three core panes: Packet List (one-line summary with timestamp, source, destination, protocol, and info), Packet Details (expandable protocol tree for Ethernet, IP, TCP/UDP, and Application headers), and Packet Bytes (raw hexadecimal and ASCII payload). Beyond individual frames, Statistics → Protocol Hierarchy, Conversations, and Endpoints summarize traffic volume and top talkers. Right-clicking a packet and selecting Follow → TCP Stream reconstructs the TCP byte stream—though encrypted TLS streams remain ciphertext unless authorized decryption keys are configured.',
        'Wireshark uses two distinct filter languages. Capture filters use libpcap/BPF syntax (such as host 192.168.1.10, port 53, or tcp port 443) and discard non-matching packets before they are saved. Display filters use Wireshark display syntax (such as dns, tls, tcp.port == 443, ip.addr == 192.168.1.10, or dns.qry.name contains "example") to narrow down already captured packets non-destructively. Note that the expression icmp is valid in BOTH capture-filter and display-filter contexts.',
        'A critical rule for modern HTTPS analysis: Wireshark cannot automatically read encrypted HTTPS payloads. While IP addresses, ports, and initial handshake metadata may be visible, TLS 1.3 encrypts significantly more handshake information than older TLS versions—meaning server certificates are NOT universally visible in a normal TLS 1.3 capture. Server Name Indication (SNI) may appear in ClientHello in many connections, but Encrypted Client Hello (ECH) can conceal it too. Authorized decryption requires configured session secrets (such as SSLKEYLOGFILE); otherwise, SOC analysts rely on flow metadata, DNS, proxy logs, and endpoint telemetry.',
      ],
      table: {
        headers: ['Context', 'Syntax Family', 'Examples', 'Behavior'],
        rows: [
          ['Capture Filter (BPF)', 'libpcap / BPF', 'host 192.168.1.10 · port 53 · tcp port 443', 'Applied during capture; non-matching packets are not saved'],
          ['Display Filter', 'Wireshark', 'dns · tls · tcp.port == 443 · ip.addr == 192.168.1.10 · dns.qry.name contains "example"', 'Applied after capture; hides packets without deleting them'],
          ['Dual-Valid Expression', 'Both BPF & Display', 'icmp', 'Valid in BOTH capture-filter and display-filter boxes'],
        ],
      },
      svgDiagram: {
        title: 'Wireshark Inspection Workflow & Capture vs. Display Filter Boundary',
        caption:
          'Capture filters (BPF) filter packets entering the capture buffer; Display filters and Follow Stream analyze the saved PCAP.',
        svg: `<svg viewBox="0 0 760 190" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wireshark capture filter vs display filter workflow">
  <rect width="760" height="190" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="28" fill="#e2e8f0" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Wireshark Workflow: Capture Filter (BPF) → PCAP → Display Filter → Analysis</text>

  <rect x="24" y="54" width="150" height="72" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="99" y="80" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Capture Filter (BPF)</text>
  <text x="99" y="100" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">tcp port 443</text>
  <text x="99" y="116" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Drops unmatched pkts</text>

  <rect x="210" y="54" width="140" height="72" rx="8" fill="#0f172a" stroke="#38bdf8"/>
  <text x="280" y="82" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Saved PCAP Buffer</text>
  <text x="280" y="102" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Packet List / Details / Bytes</text>

  <rect x="386" y="54" width="170" height="72" rx="8" fill="#111827" stroke="#a855f7"/>
  <text x="471" y="80" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Display Filter</text>
  <text x="471" y="100" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">tcp.port == 443</text>
  <text x="471" y="116" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Non-destructive view</text>

  <rect x="592" y="54" width="144" height="72" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="664" y="80" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Stats &amp; Streams</text>
  <text x="664" y="100" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Hierarchy · Conversations</text>
  <text x="664" y="116" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Follow TCP Stream</text>

  <line x1="174" y1="90" x2="208" y2="90" stroke="#22d3ee" stroke-width="2"/>
  <line x1="350" y1="90" x2="384" y2="90" stroke="#38bdf8" stroke-width="2"/>
  <line x1="556" y1="90" x2="590" y2="90" stroke="#a855f7" stroke-width="2"/>

  <text x="24" y="160" fill="#94a3b8" font-size="11" font-family="system-ui, sans-serif">Note: "icmp" is valid in BOTH Capture Filter and Display Filter syntax.</text>
</svg>`,
      },
    },
    {
      id: 'topic-5',
      badge: 'T5',
      title: 'Defensive Traffic Analysis & CLI Commands',
      subtitle: 'Distinguishing evidence, indicators, hypotheses, and findings + CLI limits',
      paragraphs: [
        'In defensive SOC operations, DNS anomalies, non-standard ports, unexpected outbound connections, retransmissions, and repeated connection attempts are investigation leads—never automatic proof of compromise. Effective analysts separate raw observable evidence (what the PCAP shows) from suspicious indicators, form testable hypotheses, and correlate host, identity, firewall, DNS, proxy, and EDR logs before declaring a confirmed finding.',
        'When using CLI tools alongside Wireshark, remember two practical details: first, Linux interface names vary by distribution and hardware (eth0 is not universal—modern hosts often use ens33, enp0s3, or wlan0, so always check ip addr first). Second, tcpdump and ss -tuln passively observe packets or sockets, whereas ping, dig, nslookup, and curl -I actively generate network traffic.',
      ],
      svgDiagram: {
        title: 'Defensive Traffic Investigation Workflow',
        caption:
          'Correlate packet evidence with host, DNS, proxy, firewall, and identity logs before confirming a security finding.',
        svg: `<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Defensive traffic investigation workflow">
  <rect width="760" height="155" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="28" fill="#e2e8f0" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Defensive SOC Triage: Evidence → Indicator → Correlation → Confirmed Finding</text>

  <rect x="24" y="52" width="160" height="68" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="104" y="78" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">1. Observable Evidence</text>
  <text x="104" y="98" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">PCAP timestamps, IPs, ports</text>

  <rect x="208" y="52" width="160" height="68" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="288" y="78" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">2. Indicator &amp; Hypothesis</text>
  <text x="288" y="98" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Lead only (not proof)</text>

  <rect x="392" y="52" width="168" height="68" rx="8" fill="#111827" stroke="#818cf8"/>
  <text x="476" y="78" text-anchor="middle" fill="#a5b4fc" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">3. Log Correlation</text>
  <text x="476" y="98" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">EDR, DNS, Proxy, Firewall, IAM</text>

  <rect x="584" y="52" width="152" height="68" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="660" y="78" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">4. Confirmed Finding</text>
  <text x="660" y="98" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Benign vs. Incident</text>

  <line x1="184" y1="86" x2="206" y2="86" stroke="#22d3ee" stroke-width="2"/>
  <line x1="368" y1="86" x2="390" y2="86" stroke="#fb923c" stroke-width="2"/>
  <line x1="560" y1="86" x2="582" y2="86" stroke="#818cf8" stroke-width="2"/>
</svg>`,
      },
      codeBlocks: [
        {
          title: 'Passive Capture vs. Active Traffic Generation (Illustrative)',
          code: `# Discover actual interface name first (varies: eth0, ens33, enp0s3, lo)
$ ip addr

# Passive socket & packet observation
$ ss -tuln
$ sudo tcpdump -i lo -c 10 "port 53 or icmp"

# Active traffic-generating commands (create packets on the wire)
$ ping -c 2 127.0.0.1
$ dig example.com A
$ curl -I https://example.com`,
        },
      ],
    },
  ],
  lab: {
    title: 'Guided Wireshark & tcpdump Lab: Controlled Local Capture & Filter Analysis',
    environment: 'Your own workstation or an isolated authorized Linux/Windows lab VM',
    safetyNote:
      'Capture ONLY on your own local interface/loopback or an explicitly authorized lab VM. Never capture unauthorized third-party network traffic.',
    steps: [
      {
        step: 1,
        title: 'Identify your active interface name',
        command: 'ip addr   # Windows: ipconfig',
        explanation:
          'Do not assume eth0 exists; note your actual interface name (e.g., ens33, enp0s3, lo, or Wi-Fi).',
      },
      {
        step: 2,
        title: 'Start a controlled capture with a BPF capture filter',
        command: 'sudo tcpdump -i lo -c 12 -w local_lab.pcap "icmp or port 53"   # Or Wireshark Capture Filter: icmp or port 53',
        explanation:
          'Capture filters use libpcap/BPF syntax and drop unmatched packets before saving.',
      },
      {
        step: 3,
        title: 'Generate safe controlled traffic and inspect in Wireshark',
        command: 'ping -c 2 127.0.0.1 && dig example.com A && curl -I https://example.com',
        explanation:
          'Remember that ping, dig, and curl -I actively generate packets. Open the trace in Wireshark and test display filters: icmp, dns, tls, tcp.port == 443, and dns.qry.name contains "example".',
      },
      {
        step: 4,
        title: 'Inspect TLS 1.3 visibility and clean up',
        command: 'rm -f local_lab.pcap   # Close Wireshark without saving if not needed',
        explanation:
          'Notice that Follow TCP Stream on TLS 1.3 shows ciphertext (and certificates are encrypted in TLS 1.3) unless authorized session secrets are configured.',
      },
    ],
  },
  connections: [
    {
      title: 'SOC Tier-1 & Tier-2 Packet Triage',
      description:
        'Separating raw packet evidence from hypotheses and correlating DNS, proxy, and EDR logs prevents false-positive escalations.',
    },
    {
      title: 'Performance vs. Security Root-Cause Analysis',
      description:
        'Recognizing that retransmissions and RSTs can be benign congestion or app resets prevents misdiagnosing network issues as attacks.',
    },
  ],
  revisionNotes: [
    'Switched NICs see local interface traffic only; SPAN ports and TAPs provide broader visibility; buffer/CPU limits can drop packets.',
    'Ethernet frames carry IP packets; IP packets carry TCP segments or UDP datagrams.',
    'TCP RST indicates abrupt reset/rejection/termination—not definitive proof of a closed port or attack.',
    'Wireshark cannot automatically decrypt HTTPS; TLS 1.3 encrypts certificates and more handshake fields than TLS 1.2; ECH can conceal SNI.',
    'Capture filters use BPF (host 192.168.1.10, tcp port 443); Display filters use Wireshark syntax (ip.addr == 192.168.1.10, tcp.port == 443); "icmp" is valid in both.',
    'Interface names vary across Linux hosts; ping, dig, and curl -I generate traffic rather than passively observing it.',
  ],
  glossary: [
    { term: 'SPAN / TAP', definition: 'Switch mirror port (SPAN) or inline hardware splitter (TAP) used to gain packet visibility beyond one NIC.' },
    { term: 'Capture Filter (BPF)', definition: 'libpcap filter applied during capture (e.g., tcp port 443) that discards unmatched packets.' },
    { term: 'Display Filter', definition: 'Wireshark filter applied to already captured packets (e.g., tcp.port == 443, dns.qry.name contains "example").' },
    { term: 'Follow TCP Stream', definition: 'Wireshark feature reconstructing a TCP byte stream; encrypted TLS remains ciphertext without session keys.' },
    { term: 'ECH (Encrypted Client Hello)', definition: 'TLS extension that encrypts ClientHello metadata such as SNI.' },
  ],
  exercises: [
    'Explain why Follow TCP Stream on a TLS 1.3 HTTPS connection cannot display plaintext HTTP headers without authorized session secrets.',
    'Convert the capture filter `tcp port 443 and host 192.168.1.10` into an equivalent Wireshark display filter.',
    'A PCAP shows repeated TCP retransmissions and duplicate ACKs to an internal server. List three possible non-malicious causes.',
  ],
  references: [
    { title: 'Wireshark User’s Guide — Display & Capture Filters', url: 'https://www.wireshark.org/docs/wsug_html_chunked/' },
    { title: 'tcpdump & libpcap BPF Filter Syntax Manual', url: 'https://www.tcpdump.org/manpages/pcap-filter.7.html' },
    { title: 'RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3', url: 'https://datatracker.ietf.org/doc/html/rfc8446' },
    { title: 'RFC 9293 — Transmission Control Protocol (TCP)', url: 'https://datatracker.ietf.org/doc/html/rfc9293' },
  ],
};
