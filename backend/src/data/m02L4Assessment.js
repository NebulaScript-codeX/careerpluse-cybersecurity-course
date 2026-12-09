/**
 * Backend-only assessment definition and grading key for Module 02, Lesson 04.
 * 14 questions totaling exactly 100 points. Pass mark: 60%.
 * NEVER expose `correct`, `correctOrder`, `rubric`, or `explanation`
 * in pre-submission API responses or frontend bundles.
 */

export const M02_L4_ASSESSMENT = {
  lessonId: 'cs-m02-l04',
  courseId: 'cybersecurity',
  moduleId: '02',
  lessonNumber: 4,
  prerequisiteLessonId: 'cs-m02-l03',
  title: 'Module 02 · Lesson 04 Assessment: Network Traffic Analysis, Packet Capture & Wireshark',
  sourceStatus: 'proposed',
  passPercent: 60,
  totalPoints: 100,
  xpReward: 150,
  minutesSpent: 95,
  questions: [
    // Q1 — 5 Marks (MCQ – Traffic Analysis Basics)
    {
      id: 'cs-m02-l04-q1',
      type: 'mcq',
      points: 5,
      prompt:
        'Why does a workstation’s NIC on a switched Ethernet network normally fail to capture unicast traffic between two other hosts on the same switch?',
      options: [
        { id: 'a', label: 'Switches only forward frames to the port matching the learned destination MAC address (requiring SPAN/TAP for broader visibility)' },
        { id: 'b', label: 'Wireshark automatically deletes all unicast packets from other hosts' },
        { id: 'c', label: 'Ethernet switches encrypt every frame with TLS 1.3' },
        { id: 'd', label: 'Switches convert all unicast traffic into UDP datagrams' },
      ],
      correct: 'a',
      explanation:
        'On a switched network, a NIC normally sees only traffic delivered to its port; broader segment capture requires a SPAN/mirror port or network TAP.',
    },
    // Q2 — 5 Marks (MCQ – Filter Syntax)
    {
      id: 'cs-m02-l04-q2',
      type: 'mcq',
      points: 5,
      prompt:
        'Which filter expression uses valid Wireshark DISPLAY filter syntax (rather than libpcap/BPF capture filter syntax)?',
      options: [
        { id: 'a', label: 'tcp port 443' },
        { id: 'b', label: 'host 192.168.1.10' },
        { id: 'c', label: 'dns.qry.name contains "example"' },
        { id: 'd', label: 'port 53' },
      ],
      correct: 'c',
      explanation:
        '`dns.qry.name contains "example"` is Wireshark display-filter syntax, whereas `tcp port 443`, `host 192.168.1.10`, and `port 53` are BPF capture filters.',
    },
    // Q3 — 6 Marks (Diagram Interpretation)
    {
      id: 'cs-m02-l04-q3',
      type: 'mcq',
      points: 6,
      prompt:
        'In the encapsulation diagram, which Layer 4 PDU is carried inside an IP packet for DNS-over-UDP or QUIC traffic, and where does its header sit relative to application data?',
      options: [
        { id: 'a', label: 'TCP segment; transport header follows application data' },
        { id: 'b', label: 'UDP datagram; transport header precedes application data' },
        { id: 'c', label: 'Ethernet frame; transport header precedes IP header' },
        { id: 'd', label: 'TCP segment; transport header precedes IP header' },
      ],
      correct: 'b',
      explanation:
        'UDP uses datagrams (not TCP segments), and transport headers always precede application data inside the IP packet.',
    },
    // Q4 — 6 Marks (Matching – TCP Flags)
    {
      id: 'cs-m02-l04-q4',
      type: 'match',
      points: 6,
      prompt: 'Match each TCP flag or indicator to its accurate technical meaning.',
      pairs: [
        {
          id: 'p1',
          left: 'SYN',
          correctRight: 'Initiates a TCP connection and synchronizes initial sequence numbers',
        },
        {
          id: 'p2',
          left: 'SYN-ACK',
          correctRight: 'Server acknowledgment of SYN plus server initial sequence number',
        },
        {
          id: 'p3',
          left: 'FIN',
          correctRight: 'Graceful request to close one direction of a TCP stream',
        },
        {
          id: 'p4',
          left: 'RST',
          correctRight: 'Abrupt reset, rejection, or termination condition (not definitive proof of a closed port or attack)',
        },
      ],
      rightOptions: [
        'Initiates a TCP connection and synchronizes initial sequence numbers',
        'Server acknowledgment of SYN plus server initial sequence number',
        'Graceful request to close one direction of a TCP stream',
        'Abrupt reset, rejection, or termination condition (not definitive proof of a closed port or attack)',
      ],
      explanation:
        'SYN opens, SYN-ACK responds, FIN closes gracefully, and RST signals an abrupt reset/rejection/termination condition rather than definitive proof of a closed port or attack.',
    },
    // Q5 — 6 Marks (Ordering – TCP Handshake, 1.5 marks per step)
    {
      id: 'cs-m02-l04-q5',
      type: 'order',
      points: 6,
      prompt:
        'Order the TCP connection lifecycle steps from first (1) to last (4) (1.5 marks per step).',
      items: [
        { id: 's1', label: 'Client sends SYN with initial sequence number x' },
        { id: 's2', label: 'Server replies SYN-ACK with sequence y and Ack x+1' },
        { id: 's3', label: 'Client sends ACK (Ack y+1) completing the three-way handshake' },
        { id: 's4', label: 'Client and server exchange data segments tracked by sequence/ACK numbers' },
      ],
      correctOrder: ['s1', 's2', 's3', 's4'],
      explanation:
        'TCP opens via SYN → SYN-ACK → ACK before ordered data segments flow.',
    },
    // Q6 — 8 Marks (Classification – Capture vs Display Filters, including icmp dual-validity)
    {
      id: 'cs-m02-l04-q6',
      type: 'multi_select',
      points: 8,
      prompt:
        'Select ALL statements that are technically accurate regarding Wireshark Capture Filters and Display Filters.',
      options: [
        { id: 'a', label: '`tcp.port == 443` and `ip.addr == 192.168.1.10` are Wireshark display filters' },
        { id: 'b', label: '`host 192.168.1.10` and `port 53` are libpcap/BPF capture filters' },
        { id: 'c', label: 'The expression `icmp` is valid in BOTH capture-filter and display-filter contexts' },
        { id: 'd', label: '`icmp` is ONLY valid as a display filter and causes a syntax error in capture filters' },
      ],
      correct: ['a', 'b', 'c'],
      explanation:
        '`icmp` is valid in BOTH BPF capture-filter and Wireshark display-filter contexts. Capture filters use BPF (`host`, `port`); display filters use dot-notation (`tcp.port == 443`).',
    },
    // Q7 — 8 Marks (Scenario – Encrypted TLS Traffic)
    {
      id: 'cs-m02-l04-q7',
      type: 'log_analysis',
      points: 8,
      prompt:
        'An analyst opens a capture of a TLS 1.3 HTTPS connection without configured session secrets. Which statement accurately describes what is visible in Wireshark?',
      logSnippet: `Frame 14: 192.168.1.25:51422 -> 93.184.216.34:443 [TLSv1.3 Client Hello]
Frame 16: 93.184.216.34:443 -> 192.168.1.25:51422 [TLSv1.3 Server Hello, Change Cipher Spec, Application Data]`,
      options: [
        { id: 'a', label: 'Wireshark automatically decrypts HTTP headers via Follow TCP Stream' },
        { id: 'b', label: 'IPs, ports, and some handshake metadata may be visible, while TLS 1.3 encrypts certificates and ECH can conceal SNI' },
        { id: 'c', label: 'Server certificates are always plaintext in every TLS 1.3 capture' },
        { id: 'd', label: 'Wireshark hides source and destination IP addresses when TLS 1.3 is used' },
      ],
      correct: 'b',
      explanation:
        'Wireshark cannot automatically read HTTPS payloads. TLS 1.3 encrypts certificates and more handshake data than TLS 1.2, and ECH can conceal SNI; authorized decryption requires session secrets.',
    },
    // Q8 — 8 Marks (Analytical – TCP vs UDP)
    {
      id: 'cs-m02-l04-q8',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'Compare TCP and UDP in terms of PDU naming, connection establishment, sequencing, and retransmission guarantees.',
      rubric: {
        requiredConceptGroups: [
          ['segment', 'datagram'],
          ['handshake', 'syn', 'connectionless'],
          ['sequence', 'acknowledgment', 'retransmission', 'guarantee'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'TCP uses segments with SYN/SYN-ACK/ACK establishment, sequence/ACK numbers, and retransmissions; UDP uses datagrams with no built-in handshake, sequencing, or retransmission.',
    },
    // Q9 — 7 Marks (Analytical – Wireshark Panes & Follow Stream)
    {
      id: 'cs-m02-l04-q9',
      type: 'short_answer',
      points: 7,
      minLength: 40,
      prompt:
        'Explain the roles of Wireshark’s Packet List, Packet Details, and Packet Bytes panes, and clarify what Follow TCP Stream shows on an encrypted HTTPS session without session keys.',
      rubric: {
        requiredConceptGroups: [
          ['packet list', 'summary'],
          ['packet details', 'header', 'tree'],
          ['packet bytes', 'hex', 'ascii'],
          ['follow tcp stream', 'encrypted', 'ciphertext', 'secret'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Packet List summarizes frames, Packet Details decodes headers, Packet Bytes shows hex/ASCII, and Follow TCP Stream shows ciphertext for encrypted TLS unless authorized session secrets are configured.',
    },
    // Q10 — 8 Marks (Practical – CLI and Filter Selection)
    {
      id: 'cs-m02-l04-q10',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'Why should you run `ip addr` before `tcpdump -i <iface>` instead of assuming `eth0`, and which of `tcpdump`, `ss -tuln`, `ping`, `dig`, and `curl -I` passively observe vs. actively generate traffic?',
      rubric: {
        requiredConceptGroups: [
          ['interface', 'eth0', 'vary', 'ens', 'enp'],
          ['passive', 'tcpdump', 'ss'],
          ['generate', 'active', 'ping', 'dig', 'curl'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Linux interface names vary (not always eth0). tcpdump and ss -tuln observe passively, while ping, dig, and curl -I actively generate network traffic.',
    },
    // Q11 — 8 Marks (Scenario – Retransmissions & Duplicate ACKs)
    {
      id: 'cs-m02-l04-q11',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'A Wireshark capture shows frequent TCP Retransmissions and Duplicate ACKs on an internal application flow. Give at least three technically valid causes and explain why these signs do not establish a single root cause on their own.',
      rubric: {
        requiredConceptGroups: [
          ['packet loss', 'loss', 'drop'],
          ['congestion', 'reordering', 'out-of-order', 'latency'],
          ['root cause', 'multiple', 'endpoint', 'correlate'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Retransmissions and duplicate ACKs can result from packet loss, packet reordering, congestion, or path/endpoint issues—they do not establish a single root cause without further correlation.',
    },
    // Q12 — 7 Marks (Security Scenario – DNS & Outbound Anomalies)
    {
      id: 'cs-m02-l04-q12',
      type: 'short_answer',
      points: 7,
      minLength: 40,
      prompt:
        'A capture shows unusual DNS queries and an unfamiliar outbound connection from a workstation. Explain why these are investigation leads rather than automatic proof of compromise, and list three log sources to correlate.',
      rubric: {
        requiredConceptGroups: [
          ['lead', 'indicator', 'not proof', 'hypothesis'],
          ['dns', 'proxy', 'firewall', 'edr', 'endpoint', 'identity'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Unusual DNS or outbound flows are indicators/leads, not automatic proof. Correlate host/EDR, DNS, proxy, firewall, and identity logs.',
    },
    // Q13 — 8 Marks (Security Scenario – Connection Attempts & Ports)
    {
      id: 'cs-m02-l04-q13',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'An analyst sees repeated TCP SYN packets followed by TCP RST responses on a non-standard port. Explain what TCP RST actually indicates and why correlating host/firewall logs is necessary before concluding an attack.',
      rubric: {
        requiredConceptGroups: [
          ['rst', 'reset', 'rejection', 'termination', 'abrupt'],
          ['not', 'closed port', 'prove', 'attack'],
          ['correlate', 'firewall', 'host', 'log', 'edr'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'TCP RST signals an abrupt reset, rejection, or termination condition—not definitive proof of a closed port or attack. Correlate host and firewall logs to determine the cause.',
    },
    // Q14 — 10 Marks (Integrated SOC Investigation)
    {
      id: 'cs-m02-l04-q14',
      type: 'short_answer',
      points: 10,
      minLength: 50,
      prompt:
        'Integrated SOC Scenario: You receive a PCAP from a SPAN port showing high-volume TLS 1.3 traffic on a non-standard port, some packet drops in capture stats, and intermittent TCP retransmissions. Outline a structured investigation distinguishing observable evidence, suspicious indicators, hypotheses, and confirmed findings, and explain how you overcome TLS 1.3 payload opacity.',
      rubric: {
        requiredConceptGroups: [
          ['evidence', 'indicator', 'hypothesis', 'finding'],
          ['span', 'drop', 'visibility'],
          ['tls 1.3', 'metadata', 'sni', 'ech', 'session secret'],
          ['correlate', 'edr', 'proxy', 'dns', 'firewall', 'identity'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Account for SPAN packet drops, separate observable evidence from indicators/hypotheses, note TLS 1.3 encryption limits (and ECH/session secrets), and correlate endpoint/EDR, proxy, DNS, firewall, and identity logs before confirming findings.',
    },
  ],
};
