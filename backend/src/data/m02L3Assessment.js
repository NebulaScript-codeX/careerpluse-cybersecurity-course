/**
 * Backend-only assessment definition and grading key for Module 02, Lesson 03.
 * 14 questions totaling exactly 100 points. Pass mark: 60%.
 * NEVER expose `correct`, `correctOrder`, `rubric`, or `explanation`
 * in pre-submission API responses or frontend bundles.
 */

export const M02_L3_ASSESSMENT = {
  lessonId: 'cs-m02-l03',
  courseId: 'cybersecurity',
  moduleId: '02',
  lessonNumber: 3,
  prerequisiteLessonId: 'cs-m02-l02',
  title: 'Module 02 · Lesson 03 Assessment: Network Protocols, Ports & Application Services',
  sourceStatus: 'complete',
  passPercent: 60,
  totalPoints: 100,
  xpReward: 150,
  minutesSpent: 90,
  questions: [
    // Q1 — 5 Marks (MCQ)
    {
      id: 'cs-m02-l03-q1',
      type: 'mcq',
      points: 5,
      prompt:
        'Which statement accurately describes transport-layer ports and 5-tuple socket identification?',
      options: [
        { id: 'a', label: 'TCP and UDP share a single global port namespace, so UDP/53 and TCP/53 cannot both exist' },
        { id: 'b', label: 'TCP and UDP maintain independent port namespaces, and a connection 5-tuple includes protocol, source IP/port, and destination IP/port' },
        { id: 'c', label: 'Every operating system uses the exact same ephemeral port range of 1024–49151' },
        { id: 'd', label: 'A port always maps 1-to-1 to exactly one OS application process' },
      ],
      correct: 'b',
      explanation:
        'TCP and UDP have independent 0–65535 namespaces, ephemeral ranges are OS-dependent, and a connection 5-tuple consists of protocol, source IP/port, and destination IP/port.',
    },
    // Q2 — 5 Marks (MCQ)
    {
      id: 'cs-m02-l03-q2',
      type: 'mcq',
      points: 5,
      prompt:
        'Which protocol and port combination is conventionally used for authenticated email client submission over TLS (STARTTLS) rather than inter-server relay?',
      options: [
        { id: 'a', label: 'SMTP on TCP 25' },
        { id: 'b', label: 'SMTP submission on TCP 587' },
        { id: 'c', label: 'POP3 plaintext on TCP 110' },
        { id: 'd', label: 'NTP on UDP 123' },
      ],
      correct: 'b',
      explanation:
        'TCP 587 is the standard SMTP submission port (with STARTTLS), whereas TCP 25 is used for server-to-server SMTP relay and TCP 465 for implicit TLS submission.',
    },
    // Q3 — 6 Marks (Diagram / DNS Interpretation)
    {
      id: 'cs-m02-l03-q3',
      type: 'mcq',
      points: 6,
      prompt:
        'In the DNS resolution hierarchy, what happens when a client’s local stub resolver cache misses, and the recursive resolver’s cache also misses for www.example.com?',
      options: [
        { id: 'a', label: 'The stub resolver directly contacts the Root, TLD, and Authoritative servers' },
        { id: 'b', label: 'The recursive resolver queries Root → .com TLD → example.com Authoritative NS, then caches the answer for the DNS TTL' },
        { id: 'c', label: 'The IP packet TTL is copied into the DNS record to set how long the cache lasts' },
        { id: 'd', label: 'The stub resolver sends an ARP broadcast to locate the authoritative nameserver' },
      ],
      correct: 'b',
      explanation:
        'On a recursive cache miss, the recursive resolver walks Root → TLD → Authoritative and caches the result according to the DNS record TTL (not IP packet TTL).',
    },
    // Q4 — 6 Marks (Matching)
    {
      id: 'cs-m02-l03-q4',
      type: 'match',
      points: 6,
      prompt: 'Match each protocol or email control to its accurate transport/role.',
      pairs: [
        {
          id: 'p1',
          left: 'HTTP/3',
          correctRight: 'Operates over QUIC on UDP 443',
        },
        {
          id: 'p2',
          left: 'DoT (DNS over TLS)',
          correctRight: 'Dedicated TLS transport on TCP 853',
        },
        {
          id: 'p3',
          left: 'SFTP',
          correctRight: 'SSH-based file transfer subsystem (not FTPS)',
        },
        {
          id: 'p4',
          left: 'NTP',
          correctRight: 'UDP 123 clock synchronization for log correlation',
        },
      ],
      rightOptions: [
        'Operates over QUIC on UDP 443',
        'Dedicated TLS transport on TCP 853',
        'SSH-based file transfer subsystem (not FTPS)',
        'UDP 123 clock synchronization for log correlation',
      ],
      explanation:
        'HTTP/3 uses QUIC (UDP 443), DoT uses TCP 853, SFTP runs over SSH (distinct from FTPS), and NTP uses UDP 123.',
    },
    // Q5 — 6 Marks (Ordering — 1.5 marks per step)
    {
      id: 'cs-m02-l03-q5',
      type: 'order',
      points: 6,
      prompt:
        'Order the DNS resolution sequence from first (1) to last (4) when a client queries an uncached domain (1.5 marks per step).',
      items: [
        { id: 's1', label: 'OS stub resolver checks local cache and forwards query to the recursive resolver' },
        { id: 's2', label: 'Recursive resolver queries a Root nameserver and receives a referral to the TLD server' },
        { id: 's3', label: 'Recursive resolver queries the TLD server and receives a referral to the authoritative nameserver' },
        { id: 's4', label: 'Recursive resolver queries the authoritative nameserver, caches the record for DNS TTL, and replies to the client' },
      ],
      correctOrder: ['s1', 's2', 's3', 's4'],
      explanation:
        'Resolution proceeds: Stub (local cache miss) → Recursive → Root → TLD → Authoritative → cached & returned.',
    },
    // Q6 — 8 Marks (Classification / Multi-Select)
    {
      id: 'cs-m02-l03-q6',
      type: 'multi_select',
      points: 8,
      prompt:
        'Select ALL statements that are technically accurate regarding DNS, FTP, and SSH.',
      options: [
        { id: 'a', label: 'TCP port 53 is standard for DNS zone transfers and large/truncated DNS responses' },
        { id: 'b', label: 'Legacy FTP uses separate control (TCP 21) and data connections rather than one TCP connection' },
        { id: 'c', label: 'A public SSH port is not automatically vulnerable; authentication, patching, and access policy determine risk' },
        { id: 'd', label: 'SFTP and FTPS are identical names for FTP over TLS' },
      ],
      correct: ['a', 'b', 'c'],
      explanation:
        'TCP/53 is standard for AXFR/truncated DNS; FTP uses separate control/data channels; public SSH risk depends on auth/patching/policy. SFTP (SSH) ≠ FTPS (FTP over TLS).',
    },
    // Q7 — 8 Marks (Scenario Analysis — Command Output)
    {
      id: 'cs-m02-l03-q7',
      type: 'log_analysis',
      points: 8,
      prompt:
        'An analyst runs `ss -tulnp` as a standard unprivileged user and sees `LISTEN 0 128 0.0.0.0:22` without any process PID/name shown. What is the most accurate interpretation?',
      logSnippet: `$ ss -tulnp
Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port Process
tcp   LISTEN 0      128    0.0.0.0:22          0.0.0.0:*`,
      options: [
        { id: 'a', label: 'The socket is definitely a hidden rootkit because ss always hides malware PIDs' },
        { id: 'b', label: 'An unprivileged user lacks OS permissions to view process PIDs/names for root-owned listening sockets' },
        { id: 'c', label: 'Port 22 is bound to 127.0.0.1 loopback only' },
        { id: 'd', label: 'The socket is using UDP rather than TCP' },
      ],
      correct: 'b',
      explanation:
        'ss -tulnp requires elevated privileges (such as sudo/root) to inspect process PIDs and names for sockets owned by other users.',
    },
    // Q8 — 8 Marks (Analytical — TLS Boundaries)
    {
      id: 'cs-m02-l03-q8',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'Explain what TLS provides for HTTPS (confidentiality, integrity, authentication) and give two reasons why valid HTTPS does NOT guarantee overall application or endpoint security.',
      rubric: {
        requiredConceptGroups: [
          ['confidentiality', 'integrity', 'authentication', 'certificate'],
          ['application', 'sql injection', 'xss', 'vulnerability', 'bug'],
          ['endpoint', 'compromised', 'malware', 'transit'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'TLS provides confidentiality, integrity, and certificate-based authentication in transit (when properly validated/configured), but does not prevent application flaws (e.g., SQLi/XSS) or protect compromised endpoints.',
    },
    // Q9 — 7 Marks (Analytical — DNS TTL vs IP TTL & Encrypted DNS)
    {
      id: 'cs-m02-l03-q9',
      type: 'short_answer',
      points: 7,
      minLength: 40,
      prompt:
        'Distinguish DNS TTL from IP packet TTL, and compare DoH, DoT, and DoQ by their underlying transport protocol and conventional port.',
      rubric: {
        requiredConceptGroups: [
          ['cache', 'dns ttl'],
          ['packet', 'hop', 'routing loop', 'ip ttl'],
          ['doh', '443', 'https'],
          ['dot', 'doq', '853', 'quic'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'DNS TTL controls cache lifetime in seconds, whereas IP TTL limits router hops. DoH uses HTTPS (443), DoT uses TLS (TCP 853), and DoQ uses QUIC (UDP 853).',
    },
    // Q10 — 8 Marks (Practical Command Interpretation)
    {
      id: 'cs-m02-l03-q10',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'Explain what `curl -I https://example.com` actually sends and retrieves, and explain why `ping 127.0.0.1` succeeding does NOT prove internet connectivity.',
      rubric: {
        requiredConceptGroups: [
          ['head', 'headers', 'status'],
          ['body', 'not', 'without'],
          ['loopback', 'local', 'tcp/ip stack'],
          ['internet', 'external', 'not prove'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'curl -I sends an HTTP HEAD request returning status and headers only (no response body). ping 127.0.0.1 tests only the local loopback TCP/IP stack, not LAN or internet reachability.',
    },
    // Q11 — 8 Marks (Scenario Analysis — Email Protocols & Auth)
    {
      id: 'cs-m02-l03-q11',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'Explain the distinct roles of SPF, DKIM, and DMARC in email security, and state the conventional TLS-secured ports for IMAP and POP3.',
      rubric: {
        requiredConceptGroups: [
          ['spf', 'authorized', 'sending host', 'ip'],
          ['dkim', 'signature', 'cryptographic'],
          ['dmarc', 'alignment', 'policy', 'report'],
          ['993', '995'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'SPF authorizes sending hosts, DKIM provides a verifiable cryptographic signature, and DMARC defines alignment policy and reporting. Secure IMAP uses TCP 993 and secure POP3 uses TCP 995.',
    },
    // Q12 — 7 Marks (Security Scenario — DNS Tunneling Triage)
    {
      id: 'cs-m02-l03-q12',
      type: 'short_answer',
      points: 7,
      minLength: 40,
      prompt:
        'A SIEM alert flags repeated long, high-entropy DNS TXT queries from one workstation. Explain why this could indicate DNS tunneling, and why it should be investigated rather than treated as automatic proof of compromise.',
      rubric: {
        requiredConceptGroups: [
          ['tunneling', 'exfiltration', 'c2', 'command'],
          ['investigate', 'not automatic proof', 'false positive', 'correlate'],
          ['cdn', 'legitimate', 'anti-spam', 'software', 'telemetry'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'High-entropy TXT queries can indicate DNS tunneling/C2, but legitimate software telemetry, anti-spam checks, or CDN lookups also generate unusual DNS patterns—investigate and correlate first.',
    },
    // Q13 — 8 Marks (Security Scenario — HTTP Status Codes & Statelessness)
    {
      id: 'cs-m02-l03-q13',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'Explain how HTTP maintains user sessions despite being stateless at the protocol level, and why two different 4xx codes (such as 401 vs. 404) or 5xx codes require different operational triage.',
      rubric: {
        requiredConceptGroups: [
          ['stateless', 'cookie', 'token', 'session'],
          ['401', '403', '404', '4xx'],
          ['500', '502', '503', '5xx', 'cause'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'HTTP is stateless and relies on cookies/tokens for sessions. Individual 4xx and 5xx codes signal distinct causes (e.g., 401 auth vs. 404 missing resource; 500 app crash vs. 502/503 upstream gateway).',
    },
    // Q14 — 10 Marks (Integrated Scenario — NTP & Multi-Protocol Correlation)
    {
      id: 'cs-m02-l03-q14',
      type: 'short_answer',
      points: 10,
      minLength: 50,
      prompt:
        'Scenario: You are correlating firewall logs (HTTPS TCP 443 and HTTP/3 UDP 443), SSH logs (TCP 2222), and DNS resolver logs across three servers. Explain: (1) why NTP (UDP 123) supports correlation yet does not guarantee identical clocks, and (2) why SSH on TCP 2222 and UDP 443 traffic must be analyzed by protocol behavior rather than port assumptions.',
      rubric: {
        requiredConceptGroups: [
          ['ntp', '123', 'drift', 'stratum', 'jitter', 'monitor'],
          ['correlation', 'timestamp', 'timeline'],
          ['2222', 'non-standard', 'configurable', 'ssh'],
          ['http/3', 'quic', 'udp 443', 'convention'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'NTP (UDP 123) aligns log timestamps for correlation but suffers drift/jitter and requires monitoring. Services can run on non-standard ports (SSH on 2222), and UDP 443 commonly carries HTTP/3 QUIC, so inspect protocol behavior rather than relying on port numbers alone.',
    },
  ],
};
