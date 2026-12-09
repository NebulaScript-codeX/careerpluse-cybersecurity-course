/**
 * Student-facing lesson content for Module 02, Lesson 03 (cs-m02-l03),
 * stored in MongoDB `Lesson` collection via seedDatabase.js and served via
 * GET /api/progress/lesson/:lessonId/content.
 * Contains ZERO answer keys or grading rubrics.
 */

export const M02_L3_LESSON_CONTENT = {
  lessonSlug: 'cs-m02-l03',
  lessonNumber: 3,
  title: 'Network Protocols, Ports & Application Services',
  estimatedTime: '85–115 min',
  difficulty: 'Beginner to Intermediate',
  xp: 150,
  prerequisites: [
    'M02 L2 — IP Addressing, Subnetting, Routing & Switching',
  ],
  objectives: [
    'Distinguish independent TCP and UDP port namespaces, OS-dependent ephemeral port ranges, 5-tuple socket identification, and listening-socket permission limits.',
    'Trace the full DNS resolution hierarchy (stub resolver, recursive resolver, root, TLD, authoritative), DNS caching TTL vs. packet TTL, TCP/UDP 53 usage, and DoH/DoT/DoQ.',
    'Explain HTTP statelessness, status-code classes, HTTPS (HTTP over TLS), HTTP/3 over QUIC (UDP 443), and what TLS does and does not protect.',
    'Compare SSH, SFTP, FTP (separate control and data connections), and FTPS without conflating SSH-based and TLS-based file transfer.',
    'Differentiate email protocols (SMTP 25/587/465, IMAP 143/993, POP3 110/995), email authentication (SPF, DKIM, DMARC), and NTP (UDP 123) time-correlation behavior.',
  ],
  slides: [
    {
      id: 1,
      eyebrow: 'Slide 01 · Ports & Sockets',
      title: 'Transport Ports, Namespaces & 5-Tuples',
      subtitle: 'How hosts multiplex concurrent services over a single IP address.',
      badge: 'Module 02 · L03',
      narration:
        'A transport port identifies a transport-layer endpoint—not necessarily a single process. TCP and UDP maintain completely independent 16-bit port namespaces (0–65535), and a flow is uniquely identified by its 5-tuple: protocol, source IP, source port, destination IP, and destination port.',
      keyPoints: [
        'TCP port 53 and UDP port 53 are independent endpoints',
        '5-tuple: (Protocol, Src IP, Src Port, Dst IP, Dst Port)',
        'Ephemeral port ranges are OS-dependent (e.g., Linux 32768–60999 vs. IANA 49152–65535)',
      ],
    },
    {
      id: 2,
      eyebrow: 'Slide 02 · Socket Visibility',
      title: 'Inspecting Listening Sockets & Permissions',
      subtitle: 'Why ss -tulnp and netstat -ano output depends on OS privileges.',
      badge: 'Sockets',
      narration:
        'Tools like ss -tulnp (Linux) and netstat -ano (Windows) reveal listening endpoints and active connections. However, viewing the owning process name/PID for other users’ sockets requires elevated OS permissions.',
      keyPoints: [
        'ss -tulnp lists TCP/UDP listening sockets with numeric ports',
        'Process PID/name visibility requires root/admin privileges for other users',
        'Default ports are conventions—services can bind to non-standard ports',
      ],
    },
    {
      id: 3,
      eyebrow: 'Slide 03 · DNS Hierarchy',
      title: 'How DNS Resolution Works',
      subtitle: 'Stub resolver, recursive resolver, root, TLD, and authoritative servers.',
      badge: 'DNS',
      narration:
        'Your OS stub resolver checks its local cache before querying a recursive resolver. On a cache miss, the recursive resolver walks the hierarchy—Root → TLD → Authoritative—and caches the answer according to the DNS record’s TTL (cache lifetime, not packet TTL).',
      keyPoints: [
        'Local stub cache ≠ recursive resolver cache',
        'DNS TTL controls cache lifetime; IP TTL limits router hops',
        'UDP/53 is common, but TCP/53 is standard for AXFR & large/truncated responses',
      ],
    },
    {
      id: 4,
      eyebrow: 'Slide 04 · Encrypted & Defensive DNS',
      title: 'DoH, DoT, DoQ & DNS Anomaly Triage',
      subtitle: 'Encrypted DNS transports and cautious investigation of DNS patterns.',
      badge: 'DNS Security',
      narration:
        'DoH (HTTPS TCP/UDP 443), DoT (TLS TCP 853), and DoQ (QUIC UDP 853) encrypt DNS queries between stub and resolver. Unusual TXT volumes or high-entropy subdomains may indicate DNS tunneling, but require investigation rather than assuming compromise.',
      keyPoints: [
        'DoH (443/HTTPS), DoT (853/TLS), DoQ (853/QUIC)',
        'Encrypted DNS hides queries from local passive observers, not the resolver',
        'Suspicious DNS patterns are indicators—correlate before concluding compromise',
      ],
    },
    {
      id: 5,
      eyebrow: 'Slide 05 · Web & TLS',
      title: 'HTTP, HTTPS, HTTP/3 & TLS Guarantees',
      subtitle: 'Stateless web requests, status classes, and what TLS actually protects.',
      badge: 'HTTP · TLS',
      narration:
        'HTTP is stateless at the protocol level; cookies and tokens maintain application sessions. HTTPS protects HTTP with TLS (conventionally TCP 443), while HTTP/3 uses QUIC over UDP 443. TLS provides confidentiality, integrity, and authentication only when certificates are properly validated—it cannot stop application bugs or endpoint compromise.',
      keyPoints: [
        'HTTP is stateless; cookies/tokens build session state on top',
        'curl -I sends an HTTP HEAD request (headers only, no body)',
        'TLS does not protect against SQLi, XSS, or compromised endpoints',
      ],
    },
    {
      id: 6,
      eyebrow: 'Slide 06 · Remote Access & File Transfer',
      title: 'SSH, SFTP, FTP & FTPS',
      subtitle: 'Distinguishing SSH-based SFTP from TLS-based FTPS and legacy FTP.',
      badge: 'SSH · SFTP',
      narration:
        'SSH (conventionally TCP 22, though configurable) provides encrypted remote shell and port forwarding. SFTP runs as a subsystem over SSH—it is not FTPS (FTP over TLS). Legacy FTP uses separate control (TCP 21) and data connections.',
      keyPoints: [
        'SFTP = SSH File Transfer Protocol; FTPS = FTP over TLS',
        'FTP separates control (TCP 21) and data channels (active/passive)',
        'Public SSH is not automatically vulnerable—keys, patching & ACLs matter',
      ],
    },
    {
      id: 7,
      eyebrow: 'Slide 07 · Email Protocols',
      title: 'SMTP, IMAP, POP3 & Email Ports',
      subtitle: 'Relay vs. submission and plaintext vs. TLS-protected mail access.',
      badge: 'Email',
      narration:
        'Mail servers relay messages between domains over SMTP TCP 25, while clients submit outbound mail on TCP 587 (STARTTLS) or TCP 465 (implicit TLS). Recipients retrieve mail via IMAP (TCP 143 / IMAPS 993) or POP3 (TCP 110 / POP3S 995).',
      keyPoints: [
        'SMTP: TCP 25 (relay), TCP 587 (submission), TCP 465 (implicit TLS)',
        'IMAP: TCP 143 / 993 (TLS) · POP3: TCP 110 / 995 (TLS)',
        'Client submission uses 587/465 with authentication, not unauthenticated 25',
      ],
    },
    {
      id: 8,
      eyebrow: 'Slide 08 · Email Auth & NTP',
      title: 'SPF, DKIM, DMARC & NTP Time Sync',
      subtitle: 'Anti-spoofing controls and log correlation across distributed hosts.',
      badge: 'SPF · DKIM · NTP',
      narration:
        'SPF lists authorized sending hosts in DNS, DKIM adds a verifiable cryptographic signature, and DMARC enforces domain alignment and reporting. NTP (UDP 123) synchronizes system clocks to support forensic log correlation, though drift and stratum hierarchy mean clocks are never infinitely exact.',
      keyPoints: [
        'SPF: authorized sender IPs; DKIM: cryptographic message signature',
        'DMARC: alignment policy (none/quarantine/reject) + aggregate reporting',
        'NTP (UDP 123): essential for log correlation, subject to drift & monitoring',
      ],
    },
    {
      id: 9,
      eyebrow: 'Slide 09 · Safe Lab Practice',
      title: 'Inspecting Services Safely on Your Own Host',
      subtitle: 'Using ss, netstat, dig, nslookup, curl -I, and loopback ping.',
      badge: 'Hands-On Lab',
      narration:
        'Verify local listening sockets, test loopback (127.0.0.1—which validates local TCP/IP stack, not internet connectivity), inspect DNS record types, and examine HTTP HEAD headers safely on your own workstation or authorized lab VM.',
      keyPoints: [
        'ping 127.0.0.1 tests local loopback stack, not internet access',
        'curl -I sends HEAD to inspect response headers safely',
        'Restrict all lab checks to your own system or authorized targets',
      ],
    },
  ],
  topics: [
    {
      id: 'topic-1',
      badge: 'T1',
      title: 'Transport Ports, Sockets & Connection 5-Tuples',
      subtitle: 'Independent TCP/UDP namespaces, OS-dependent ephemeral ranges, and socket permissions',
      paragraphs: [
        'An IP address delivers packets to a host, but a single host runs dozens of network services simultaneously. Transport-layer ports (16-bit numbers from 0 to 65535) allow the OS kernel to demultiplex traffic to the right transport-layer endpoint. Importantly, TCP and UDP maintain completely independent port namespaces: a DNS server listening on TCP port 53 and UDP port 53 is bound to two distinct transport endpoints.',
        'A port identifies a transport-layer endpoint, not necessarily a single application process—for example, multiple worker processes can share a listening socket, or one process can bind multiple ports. An active network connection is uniquely identified by its 5-tuple: (Protocol, Source IP, Source Port, Destination IP, Destination Port).',
        'Port ranges are conventionally divided into Well-Known (0–1023), Registered (1024–49151), and Dynamic/Ephemeral (49152–65535 per IANA). However, actual client ephemeral port ranges are OS-dependent: Linux defaults to 32768–60999, while modern Windows and macOS use 49152–65535. Furthermore, when inspecting sockets with ss -tulnp (Linux) or netstat -ano (Windows), process names and PIDs for sockets owned by other users are hidden unless you run with elevated privileges.',
      ],
      table: {
        headers: ['Concept', 'Technical Detail', 'Security / Operational Implication'],
        rows: [
          ['Independent Namespaces', 'TCP ports (0–65535) ≠ UDP ports (0–65535)', 'Blocking TCP/53 does not block UDP/53; firewall rules must specify protocol'],
          ['Connection 5-Tuple', '(Proto, Src IP, Src Port, Dst IP, Dst Port)', 'Allows thousands of clients to connect to the same server IP:443 simultaneously'],
          ['Ephemeral Ports', 'OS-dependent (Linux 32768–60999; IANA/Win 49152–65535)', 'Firewall egress rules must never hardcode a single ephemeral range across OSes'],
          ['Socket Inspection', 'ss -tulnp (Linux) / netstat -ano (Windows)', 'Unprivileged users cannot see PIDs/process names for root/system sockets'],
        ],
      },
      callout: {
        variant: 'amber',
        title: 'Ports Are Conventions, Not Guarantees',
        text: 'Seeing traffic on TCP 443 does not prove it is HTTPS, and SSH can be configured on TCP 2222. Security monitoring relies on protocol inspection and host telemetry, not port numbers alone.',
      },
    },
    {
      id: 'topic-2',
      badge: 'T2',
      title: 'DNS Architecture, Caching, TCP/UDP 53 & Encrypted DNS',
      subtitle: 'Stub vs. recursive resolvers, DNS TTL vs. IP TTL, DoH/DoT/DoQ, and anomaly triage',
      paragraphs: [
        'Domain Name System (DNS) translates human-readable names into IP addresses and service records. Resolution begins at the client’s OS stub resolver, which checks its local cache (and hosts file) before sending a query to a configured recursive resolver. The recursive resolver maintains its own shared cache; on a cache miss, it iteratively queries the DNS hierarchy: Root servers → Top-Level Domain (TLD) servers (e.g., .com) → Authoritative nameservers for the target domain.',
        'A DNS record’s Time to Live (DNS TTL, in seconds) controls how long stub and recursive caches may store that record before re-querying—it is completely unrelated to the IP packet TTL / Hop Limit that prevents routing loops. While DNS commonly uses UDP port 53 for small queries, TCP port 53 is also standard and required for zone transfers (AXFR/IXFR) and responses exceeding UDP size limits (signaled by the Truncated TC bit).',
        'To protect DNS privacy in transit, three encrypted transports exist: DNS over HTTPS (DoH, HTTP/TLS over TCP/UDP 443), DNS over TLS (DoT, dedicated TLS over TCP 853), and DNS over QUIC (DoQ, encrypted QUIC over UDP 853). In security operations, unusually long subdomains, high-entropy labels, or excessive TXT queries can indicate DNS tunneling or C2 beaconing—but they are investigation leads, not automatic proof of compromise (CDNs and anti-spam checks also generate complex DNS traffic).',
      ],
      svgDiagram: {
        title: 'DNS Recursive Resolution Hierarchy (Stub → Recursive → Root → TLD → Authoritative)',
        caption:
          'The OS stub resolver checks its local cache first, then queries a recursive resolver. On a recursive cache miss, the resolver walks Root, TLD, and Authoritative servers.',
        svg: `<svg viewBox="0 0 760 245" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DNS recursive resolution hierarchy">
  <rect width="760" height="245" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="28" fill="#e2e8f0" font-size="14" font-weight="700" font-family="system-ui, sans-serif">DNS Resolution Hierarchy &amp; Cache Separation</text>

  <!-- Stub Resolver -->
  <rect x="24" y="92" width="145" height="72" rx="8" fill="#111827" stroke="#22d3ee" stroke-width="1.5"/>
  <text x="96" y="115" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Client Stub Resolver</text>
  <text x="96" y="134" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Checks Local Cache</text>
  <text x="96" y="150" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">UDP/TCP 53 · DoH · DoT</text>

  <!-- Recursive Resolver -->
  <rect x="235" y="92" width="175" height="72" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
  <text x="322" y="115" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Recursive Resolver</text>
  <text x="322" y="134" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Shared Resolver Cache</text>
  <text x="322" y="150" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Stores records up to DNS TTL</text>

  <!-- Root -->
  <rect x="520" y="38" width="212" height="46" rx="8" fill="#111827" stroke="#818cf8"/>
  <text x="626" y="58" text-anchor="middle" fill="#a5b4fc" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">1. Root Nameserver (.)</text>
  <text x="626" y="74" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Refers to .com TLD server</text>

  <!-- TLD -->
  <rect x="520" y="102" width="212" height="46" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="626" y="122" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">2. TLD Server (.com)</text>
  <text x="626" y="138" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Refers to example.com NS</text>

  <!-- Authoritative -->
  <rect x="520" y="166" width="212" height="46" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="626" y="186" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">3. Authoritative NS</text>
  <text x="626" y="202" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Returns final A/AAAA/TXT + TTL</text>

  <!-- Arrows -->
  <line x1="169" y1="128" x2="233" y2="128" stroke="#22d3ee" stroke-width="2"/>
  <polygon points="235,128 227,123 227,133" fill="#22d3ee"/>
  <line x1="410" y1="112" x2="518" y2="62" stroke="#818cf8" stroke-width="1.5"/>
  <line x1="410" y1="128" x2="518" y2="125" stroke="#fb923c" stroke-width="1.5"/>
  <line x1="410" y1="144" x2="518" y2="188" stroke="#34d399" stroke-width="1.5"/>

  <text x="24" y="228" fill="#94a3b8" font-size="10.5" font-family="system-ui, sans-serif">Note: DNS TTL controls cache duration (seconds), NOT packet hop count. TCP/53 is used for AXFR &amp; truncated responses.</text>
</svg>`,
      },
    },
    {
      id: 'topic-3',
      badge: 'T3',
      title: 'HTTP, HTTPS, HTTP/3 & TLS Security Boundaries',
      subtitle: 'Stateless web semantics, status classes, QUIC over UDP 443, and TLS limits',
      paragraphs: [
        'Hypertext Transfer Protocol (HTTP) is stateless at the protocol level: each request-response exchange is independent, so web applications layer cookies, bearer tokens, and server-side session stores on top to maintain user state. HTTP status codes group outcomes into classes: 1xx (informational), 2xx (success), 3xx (redirection), 4xx (client-side issues such as 401 Unauthorized, 403 Forbidden, or 404 Not Found), and 5xx (server-side failures such as 500 or 502/503 gateway errors)—each specific code has distinct operational causes.',
        'HTTPS is HTTP protected by Transport Layer Security (TLS). While HTTPS conventionally runs over TCP port 443 (HTTP/1.1 and HTTP/2), HTTP/3 runs over QUIC on UDP port 443 to reduce handshake latency and head-of-line blocking.',
        'TLS provides confidentiality (encryption), integrity (MAC/AEAD), and authentication (server—and optionally client—certificates), strictly subject to proper certificate validation and secure cipher/protocol configuration. Crucially, TLS protects data in transit only: it does not guarantee application security (SQL injection, XSS, and broken access control still succeed over valid HTTPS) and cannot protect a compromised client or server endpoint.',
      ],
      table: {
        headers: ['Protocol / Method', 'Transport', 'Key Behavior & Security Boundary'],
        rows: [
          ['HTTP/1.1 & HTTP/2 (HTTPS)', 'TLS over TCP 443', 'Confidentiality, integrity & cert-based auth in transit'],
          ['HTTP/3 (HTTPS)', 'QUIC over UDP 443', 'Encrypted transport over UDP; firewalls blocking UDP 443 force fallback'],
          ['curl -I <url>', 'HTTP HEAD request', 'Fetches status line and headers only—does NOT inspect the response body'],
          ['4xx vs. 5xx Codes', 'Application Layer', '401/403/404 have different causes than 500/502/503; inspect logs per code'],
        ],
      },
    },
    {
      id: 'topic-4',
      badge: 'T4',
      title: 'SSH, File Transfer (SFTP vs. FTP/FTPS), Email & NTP',
      subtitle: 'Remote administration, multi-channel FTP, email authentication, and time sync',
      paragraphs: [
        'Secure Shell (SSH) provides encrypted remote administration and tunneling, conventionally on TCP port 22 (though administrators may configure another port). Exposing SSH publicly is not automatically a vulnerability—risk depends on authentication strength (key-based auth, MFA where supported by the implementation), timely patching, and access controls. For file transfer, SFTP is an SSH subsystem (running over the SSH connection) and is completely distinct from FTPS (legacy FTP wrapped in TLS). Legacy FTP uses separate control (TCP 21) and data connections (active or passive mode), rather than a single TCP connection.',
        'Email relies on distinct protocols and ports: SMTP relays mail between servers on TCP 25, while authenticated clients submit outbound mail on TCP 587 (STARTTLS) or TCP 465 (implicit TLS). Recipients retrieve mail via IMAP (TCP 143 plaintext / TCP 993 TLS) or POP3 (TCP 110 plaintext / TCP 995 TLS). To combat domain spoofing, organizations deploy SPF (DNS record authorizing sending hosts), DKIM (cryptographic signature verifying message integrity and origin), and DMARC (alignment policy plus reporting).',
        'Network Time Protocol (NTP, UDP 123) synchronizes clocks across servers, firewalls, and endpoints. Accurate time is vital for correlating forensic logs across systems, though NTP does not guarantee perfectly identical clocks—accuracy depends on upstream time sources (strata), network jitter, oscillator drift, and active monitoring.',
      ],
      table: {
        headers: ['Service / Protocol', 'Conventional Port(s)', 'Key Technical & Security Distinction'],
        rows: [
          ['SSH / SFTP', 'TCP 22 (configurable)', 'Encrypted shell & SSH-based file transfer (NOT FTPS)'],
          ['FTP / FTPS', 'TCP 21 control + data channel', 'Separate control & data connections; FTPS adds TLS'],
          ['SMTP Relay vs. Submission', 'TCP 25 (relay) · 587 / 465 (submit)', 'Clients submit on 587/465 with auth; servers relay on 25'],
          ['IMAP / POP3', '143 (993 TLS) · 110 (995 TLS)', 'Always prefer TLS-encrypted 993/995 over plaintext 143/110'],
          ['SPF / DKIM / DMARC', 'DNS TXT + SMTP headers', 'SPF = authorized hosts; DKIM = signature; DMARC = alignment & policy'],
          ['NTP', 'UDP 123', 'Supports log correlation; monitor drift and stratum sources'],
        ],
      },
    },
    {
      id: 'topic-5',
      badge: 'T5',
      title: 'Practical Commands & Safe Service Inspection',
      subtitle: 'Linux and Windows commands with permission notes and illustrative outputs',
      paragraphs: [
        'Security engineers verify listening services, DNS behavior, HTTP headers, loopback health, and clock sync using standard OS utilities. Always observe command scope and OS permission boundaries.',
      ],
      codeBlocks: [
        {
          title: 'Linux Socket, DNS, HTTP HEAD, Loopback & NTP Checks (Illustrative Output)',
          code: `# 1. Listening TCP/UDP sockets (sudo needed to see PIDs for other users' sockets)
$ ss -tulnp
Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port Process
tcp   LISTEN 0      128    127.0.0.1:5432      0.0.0.0:*         users:(("postgres",pid=1120,fd=5))

# 2. DNS query distinguishing record type and resolver
$ dig +short example.com A
93.184.216.34

# 3. HTTP HEAD inspection (headers only, not response body)
$ curl -I https://example.com
HTTP/2 200
content-type: text/html; charset=UTF-8

# 4. Local loopback stack check (does NOT test internet connectivity)
$ ping -c 2 127.0.0.1
2 packets transmitted, 2 received, 0% packet loss`,
        },
        {
          title: 'Windows Alternatives (Illustrative Output)',
          code: `C:\\> netstat -ano
  Proto  Local Address          Foreign Address        State           PID
  TCP    127.0.0.1:5432         0.0.0.0:0              LISTENING       1120

C:\\> nslookup -type=MX example.com
C:\\> curl.exe -I https://example.com
C:\\> ping -n 2 127.0.0.1
C:\\> w32tm /query /status`,
        },
      ],
    },
  ],
  lab: {
    title: 'Guided Hands-On Lab: Local Sockets, DNS, HTTP HEAD & Time Sync Inspection',
    environment: 'Your own workstation or an isolated authorized Linux/Windows lab VM',
    safetyNote:
      'Perform these checks ONLY against your own local system, loopback (127.0.0.1), or explicitly authorized test domains/lab services.',
    steps: [
      {
        step: 1,
        title: 'Inspect listening TCP and UDP sockets on your host',
        command: 'ss -tulnp   # Windows: netstat -ano',
        explanation:
          'Note which ports bind only to 127.0.0.1 (loopback-only) versus 0.0.0.0 / :: (all interfaces). Observe how running without elevated privileges hides PIDs/process names for system services.',
      },
      {
        step: 2,
        title: 'Verify local loopback TCP/IP stack health',
        command: 'ping -c 3 127.0.0.1   # Windows: ping -n 3 127.0.0.1',
        explanation:
          'Confirm local loopback works. Remember: loopback success verifies your local OS TCP/IP stack only—it does not prove LAN or internet connectivity.',
      },
      {
        step: 3,
        title: 'Query DNS A and TXT records and observe TTL',
        command: 'dig example.com A && dig example.com TXT   # Windows: nslookup -type=TXT example.com',
        explanation:
          'Compare the returned DNS TTL across two consecutive queries—watch it count down in the recursive resolver cache.',
      },
      {
        step: 4,
        title: 'Inspect HTTP response headers with HEAD and check NTP sync',
        command: 'curl -I https://example.com && timedatectl status   # Windows: curl.exe -I https://example.com && w32tm /query /status',
        explanation:
          'Observe that curl -I issues an HTTP HEAD request (returning status and headers without the body) and verify whether NTP synchronization is active. Cleanup: no host settings were modified.',
      },
    ],
  },
  connections: [
    {
      title: 'Attack-Surface Auditing',
      description:
        'Using ss -tulnp / netstat -ano to distinguish 127.0.0.1-bound services from 0.0.0.0-exposed ports is a core host-hardening check.',
    },
    {
      title: 'Phishing & Email Security Operations',
      description:
        'Understanding SMTP 25/587/465 alongside SPF, DKIM, and DMARC alignment directly supports email header analysis in SOC triage.',
    },
    {
      title: 'Log Correlation & Incident Response',
      description:
        'Accurate 5-tuple socket logs, DNS cache/query telemetry, and NTP-synchronized timestamps let responders reconstruct attack timelines.',
    },
  ],
  revisionNotes: [
    'TCP and UDP have independent port namespaces (0–65535); a 5-tuple uniquely identifies a connection.',
    'Ephemeral port ranges are OS-dependent, and ss -tulnp process visibility depends on OS permissions.',
    'DNS resolution: stub resolver (local cache) → recursive resolver (shared cache) → Root → TLD → Authoritative; DNS TTL is cache lifetime, not packet TTL.',
    'UDP/53 is common, TCP/53 is standard for zone transfers and large/truncated responses; DoH (443), DoT (853/TLS), and DoQ (853/QUIC) encrypt DNS.',
    'HTTPS = HTTP over TLS (TCP 443, or HTTP/3 over QUIC UDP 443); TLS protects transit, not compromised endpoints or app flaws.',
    'SFTP runs over SSH (not FTPS); FTP uses separate control (21) and data connections.',
    'SMTP: 25 (relay), 587 (submission), 465 (implicit TLS); IMAP: 143/993; POP3: 110/995; NTP: UDP 123.',
  ],
  glossary: [
    { term: '5-Tuple', definition: 'Unique flow identifier: (Protocol, Source IP, Source Port, Destination IP, Destination Port).' },
    { term: 'Stub Resolver', definition: 'OS client-side DNS component that checks local cache and forwards queries to a recursive resolver.' },
    { term: 'DNS TTL', definition: 'Time in seconds a DNS record may be cached by resolvers (distinct from IP packet TTL).' },
    { term: 'DoH / DoT / DoQ', definition: 'Encrypted DNS transports over HTTPS (443), TLS (853), and QUIC (UDP 853).' },
    { term: 'SFTP vs. FTPS', definition: 'SFTP runs over SSH; FTPS wraps legacy FTP control/data channels in TLS.' },
    { term: 'SPF / DKIM / DMARC', definition: 'Email controls: SPF authorizes sender IPs, DKIM signs messages, DMARC enforces alignment and policy.' },
    { term: 'NTP (UDP 123)', definition: 'Network Time Protocol used to synchronize clocks for log correlation, subject to drift and stratum quality.' },
  ],
  exercises: [
    'Explain why blocking TCP port 53 on a firewall breaks zone transfers or large DNSSEC responses while leaving small UDP/53 queries unaffected.',
    'Contrast SFTP and FTPS in terms of underlying security protocol and port/connection behavior.',
    'A web server returns 200 OK over HTTPS with a valid TLS certificate, yet an attacker exploits SQL injection. Explain why TLS did not stop the attack.',
    'Explain why ping 127.0.0.1 succeeding does not prove a host can reach an external NTP server.',
  ],
  references: [
    { title: 'RFC 1035 — Domain Names: Implementation and Specification', url: 'https://datatracker.ietf.org/doc/html/rfc1035' },
    { title: 'RFC 8484 — DNS Queries over HTTPS (DoH)', url: 'https://datatracker.ietf.org/doc/html/rfc8484' },
    { title: 'RFC 9114 — HTTP/3 (over QUIC)', url: 'https://datatracker.ietf.org/doc/html/rfc9114' },
    { title: 'RFC 4251 — The Secure Shell (SSH) Protocol Architecture', url: 'https://datatracker.ietf.org/doc/html/rfc4251' },
    { title: 'RFC 7489 — DMARC', url: 'https://datatracker.ietf.org/doc/html/rfc7489' },
    { title: 'RFC 5905 — Network Time Protocol Version 4 (NTPv4)', url: 'https://datatracker.ietf.org/doc/html/rfc5905' },
    { title: 'NIST SP 800-52 Rev. 2 — Guidelines for TLS Implementations', url: 'https://csrc.nist.gov/publications/detail/sp/800-52/rev-2/final' },
  ],
};
