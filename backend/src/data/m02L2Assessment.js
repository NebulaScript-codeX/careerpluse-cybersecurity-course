/**
 * Backend-only assessment definition and grading key for Module 02, Lesson 02.
 * 14 questions totaling exactly 100 points. Pass mark: 60%.
 * NEVER expose `correct`, `correctOrder`, `rubric`, or `explanation`
 * in pre-submission API responses or frontend bundles.
 */

export const M02_L2_ASSESSMENT = {
  lessonId: 'cs-m02-l02',
  courseId: 'cybersecurity',
  moduleId: '02',
  lessonNumber: 2,
  prerequisiteLessonId: 'cs-m02-l01',
  title: 'Module 02 · Lesson 02 Assessment: IP Addressing, Subnetting, Routing & Switching',
  sourceStatus: 'complete',
  passPercent: 60,
  totalPoints: 100,
  xpReward: 150,
  minutesSpent: 90,
  questions: [
    // Q1 — 5 Marks (MCQ)
    {
      id: 'cs-m02-l02-q1',
      type: 'mcq',
      points: 5,
      prompt:
        'For the host configuration 192.168.10.24/24, which statement accurately identifies the network prefix and host portion?',
      options: [
        { id: 'a', label: 'Network is 192.168.0.0/16 and host is 10.24' },
        { id: 'b', label: 'Network is 192.168.10.0/24 and host address is 192.168.10.24' },
        { id: 'c', label: 'Network is 192.168.10.255/24 and host is 192.168.10.0' },
        { id: 'd', label: 'Network is 192.168.10.24/32 and broadcast is 192.168.10.25' },
      ],
      correct: 'b',
      explanation:
        'A /24 prefix allocates the first 24 bits (192.168.10) to the network (192.168.10.0/24) and the remaining 8 bits (.24) to the host identifier.',
    },
    // Q2 — 5 Marks (MCQ)
    {
      id: 'cs-m02-l02-q2',
      type: 'mcq',
      points: 5,
      prompt:
        'Which statement is TRUE regarding IPv6 compared to IPv4?',
      options: [
        { id: 'a', label: 'IPv6 uses 32-bit addresses and ARP broadcasts on the local link' },
        { id: 'b', label: 'IPv6 has no broadcast addressing and uses multicast/anycast instead' },
        { id: 'c', label: 'IPv6 uses TTL instead of Hop Limit for loop prevention' },
        { id: 'd', label: 'IPv6 reserves 169.254.0.0/16 for APIPA fallback' },
      ],
      correct: 'b',
      explanation:
        'IPv6 uses 128-bit addresses, eliminates broadcast addressing entirely in favor of multicast/anycast (e.g., NDP), and uses Hop Limit instead of TTL.',
    },
    // Q3 — 6 Marks (Multi-Select / Classification)
    {
      id: 'cs-m02-l02-q3',
      type: 'multi_select',
      points: 6,
      prompt:
        'Select ALL statements that accurately describe IPv4 subnetting exceptions and conventional boundaries.',
      options: [
        { id: 'a', label: 'A conventional /26 subnet provides 62 usable host addresses (64 total minus network and broadcast)' },
        { id: 'b', label: 'RFC 3021 /31 subnets allow 2 usable host addresses on point-to-point links without broadcast waste' },
        { id: 'c', label: 'A /32 prefix represents a single host route (such as a loopback or firewall host object)' },
        { id: 'd', label: 'Every /24 subnet provides 256 usable host addresses including .0 and .255' },
      ],
      correct: ['a', 'b', 'c'],
      explanation:
        'Conventional /26 has 62 usable hosts; /31 (RFC 3021) provides 2 usable P2P addresses; /32 is a single host route. Conventional /24 has 254 usable hosts, not 256.',
    },
    // Q4 — 6 Marks (Matching)
    {
      id: 'cs-m02-l02-q4',
      type: 'match',
      points: 6,
      prompt: 'Match each networking mechanism or prefix to its exact operational role.',
      pairs: [
        {
          id: 'p1',
          left: 'Switch CAM / MAC Table',
          correctRight: 'Learns source MAC address and ingress port within a VLAN',
        },
        {
          id: 'p2',
          left: 'ARP (RFC 826)',
          correctRight: 'Resolves local-link next-hop IPv4 address to a MAC address',
        },
        {
          id: 'p3',
          left: 'Longest-Prefix Match',
          correctRight: 'Selects the most specific matching route (/n) in a routing table',
        },
        {
          id: 'p4',
          left: '255.255.255.192 (/26)',
          correctRight: 'Subnet mask dividing a /24 into four 64-address blocks',
        },
      ],
      rightOptions: [
        'Learns source MAC address and ingress port within a VLAN',
        'Resolves local-link next-hop IPv4 address to a MAC address',
        'Selects the most specific matching route (/n) in a routing table',
        'Subnet mask dividing a /24 into four 64-address blocks',
      ],
      explanation:
        'Switches learn source MAC + ingress port; ARP resolves local-link next-hop IPv4; routers use longest-prefix match; /26 equals 255.255.255.192.',
    },
    // Q5 — 6 Marks (Ordering — 1.5 marks per step)
    {
      id: 'cs-m02-l02-q5',
      type: 'order',
      points: 6,
      prompt:
        'Order the steps from first (1) to last (4) when Host A (192.168.10.24/24) sends an IPv4 packet to remote Server B (10.20.30.55) through Router R1 (1.5 marks per step).',
      items: [
        {
          id: 's1',
          label: 'Host A determines 10.20.30.55 is off-subnet and selects default gateway 192.168.10.1',
        },
        {
          id: 's2',
          label: 'Host A resolves 192.168.10.1 to R1’s MAC address via local-link ARP',
        },
        {
          id: 's3',
          label: 'Switch learns Host A’s source MAC and forwards the frame to Router R1’s port',
        },
        {
          id: 's4',
          label: 'Router R1 decrements TTL, performs longest-prefix match, and rewrites L2 MAC headers for the next hop',
        },
      ],
      correctOrder: ['s1', 's2', 's3', 's4'],
      explanation:
        'Host A checks subnet membership, ARPs for its local default gateway (not the remote server), the switch forwards the L2 frame to R1, and R1 decrements TTL and rewrites L2 headers.',
    },
    // Q6 — 6 Marks (True / False + Reason)
    {
      id: 'cs-m02-l02-q6',
      type: 'true_false_reason',
      points: 6,
      prompt:
        'Evaluate the statement: "Placing database servers in a separate IPv4 subnet (e.g., 10.10.20.0/24) from user workstations (10.10.10.0/24) automatically enforces security isolation between them."',
      reasonOptions: [
        {
          id: 'r1',
          label: 'Subnetting alone separates broadcast domains; routers still forward traffic between subnets unless ACLs or firewall policies block it',
        },
        {
          id: 'r2',
          label: 'Routers automatically block all inter-subnet traffic by default unless a routing protocol is enabled',
        },
        {
          id: 'r3',
          label: 'Subnets are encrypted at Layer 2 so workstations cannot parse server packets',
        },
      ],
      correct: { statement: false, reason: 'r1' },
      explanation:
        'False. Subnetting is an addressing and broadcast-domain boundary; security isolation requires ACLs, firewall policies, and monitoring.',
    },
    // Q7 — 8 Marks (Diagram / Command Output Interpretation)
    {
      id: 'cs-m02-l02-q7',
      type: 'log_analysis',
      points: 8,
      prompt:
        'A router has the following IPv4 routes: 0.0.0.0/0 via 203.0.113.1, 10.20.0.0/16 via 172.16.1.2, and 10.20.30.0/24 via 172.16.2.5. Which next-hop gateway is selected for destination 10.20.30.88, and why?',
      logSnippet: `Destination        Next Hop      Metric
0.0.0.0/0          203.0.113.1   100
10.20.0.0/16       172.16.1.2    20
10.20.30.0/24      172.16.2.5    50`,
      options: [
        { id: 'a', label: '203.0.113.1 because /0 matches every IPv4 destination' },
        { id: 'b', label: '172.16.1.2 because 10.20.0.0/16 has the lowest metric (20)' },
        { id: 'c', label: '172.16.2.5 because 10.20.30.0/24 is the longest matching prefix (/24 > /16 > /0)' },
        { id: 'd', label: 'The packet is dropped because three routes overlap' },
      ],
      correct: 'c',
      explanation:
        'Routers always apply Longest-Prefix Match first before comparing metrics: /24 is more specific than /16 and /0, so 172.16.2.5 is chosen.',
    },
    // Q8 — 8 Marks (Short Answer — Subnet Calculation)
    {
      id: 'cs-m02-l02-q8',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'Given the IPv4 address 192.168.10.130/26, state: (1) its subnet mask, (2) its network address, (3) its usable host range, and (4) its broadcast address.',
      rubric: {
        requiredConceptGroups: [
          ['255.255.255.192'],
          ['192.168.10.128'],
          ['129', '190'],
          ['192.168.10.191', '.191'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        '/26 corresponds to 255.255.255.192 (block size 64). 192.168.10.130 falls in 192.168.10.128/26 with usable hosts .129–.190 and broadcast .191.',
    },
    // Q9 — 8 Marks (Short Answer — Switch Flooding & VLANs)
    {
      id: 'cs-m02-l02-q9',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'Explain how a Layer 2 switch handles: (a) a frame with a known unicast destination MAC in its CAM table, and (b) a frame with an unknown unicast destination MAC, including VLAN boundaries.',
      rubric: {
        requiredConceptGroups: [
          ['source mac', 'ingress port', 'learn'],
          ['known', 'single port', 'egress', 'specific port'],
          ['unknown', 'flood'],
          ['vlan', 'same vlan', 'broadcast domain'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Switches learn source MAC + ingress port, forward known unicast frames out the single learned port, and flood unknown unicast frames out all other active ports strictly within the same VLAN.',
    },
    // Q10 — 8 Marks (Short Answer — Local-Link ARP)
    {
      id: 'cs-m02-l02-q10',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'A workstation at 192.168.10.24/24 connects to an external web server at 93.184.216.34. Which IPv4 address does the workstation resolve via ARP, and why does it NOT resolve the remote server’s MAC address?',
      rubric: {
        requiredConceptGroups: [
          ['default gateway', 'gateway', 'next hop', 'next-hop', 'router'],
          ['local link', 'local-link', 'same subnet', 'broadcast domain'],
          ['93.184.216.34', 'remote', 'off-subnet', 'not resolve'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'ARP only operates on the local link. Because 93.184.216.34 is off-subnet, the host ARPs for its local default gateway IP (next hop) and sends the Ethernet frame there.',
    },
    // Q11 — 8 Marks (Short Answer — Frame Rewriting & TTL/Hop Limit)
    {
      id: 'cs-m02-l02-q11',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'Describe what happens to Layer 2 MAC addresses, Layer 3 IP addresses (without NAT), and the IPv4 TTL / IPv6 Hop Limit as a packet crosses a router.',
      rubric: {
        requiredConceptGroups: [
          ['mac', 'rewritten', 'rewrite', 'change', 'hop'],
          ['ip', 'unchanged', 'end-to-end', 'same'],
          ['ttl', 'hop limit', 'decrement'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'At each router hop, Layer 2 source/destination MAC addresses are rewritten for the new link, end-to-end IP addresses stay unchanged (barring NAT), and IPv4 TTL / IPv6 Hop Limit is decremented by 1.',
    },
    // Q12 — 8 Marks (Short Answer — Static vs Dynamic Routing)
    {
      id: 'cs-m02-l02-q12',
      type: 'short_answer',
      points: 8,
      minLength: 35,
      prompt:
        'Compare static routing with dynamic routing (mentioning at least two distinct dynamic routing protocol types or examples such as OSPF and BGP) and explain why not all routing protocols operate identically.',
      rubric: {
        requiredConceptGroups: [
          ['static', 'manual', 'administrator'],
          ['dynamic', 'automatic', 'convergence', 'topology'],
          ['ospf', 'bgp', 'rip', 'link-state', 'path-vector'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'Static routes are manually configured with no protocol overhead or automatic failover. Dynamic protocols adapt automatically but differ by algorithm and scope—for example, OSPF (link-state IGP) vs. BGP (path-vector EGP).',
    },
    // Q13 — 8 Marks (Short Answer — Practical Linux/Windows Inspection)
    {
      id: 'cs-m02-l02-q13',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt:
        'Name the Linux and Windows read-only commands used to inspect: (1) local IP/CIDR or subnet mask, (2) the routing table, and (3) the ARP/neighbor cache, and state one limitation of ping or traceroute.',
      rubric: {
        requiredConceptGroups: [
          ['ip addr', 'ipconfig'],
          ['ip route', 'route print'],
          ['ip neigh', 'arp -a'],
          ['icmp', 'blocked', 'rate-limit', 'firewall', 'filtered'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'Linux uses ip addr, ip route, and ip neigh; Windows uses ipconfig, route print, and arp -a. Firewalls or routers may block/rate-limit ICMP, causing timeouts even when services are reachable.',
    },
    // Q14 — 10 Marks (Scenario-Based Security Triage)
    {
      id: 'cs-m02-l02-q14',
      type: 'short_answer',
      points: 10,
      minLength: 50,
      prompt:
        'Scenario: A SOC alert flags a sudden ARP MAC change for the default gateway 192.168.10.1. Explain: (1) why this could indicate ARP spoofing, (2) one benign operational cause that could produce a similar event, and (3) two defensive controls to prevent or detect unauthorized ARP spoofing.',
      rubric: {
        requiredConceptGroups: [
          ['arp spoofing', 'mitm', 'man-in-the-middle', 'intercept', 'forged'],
          ['failover', 'vrrp', 'hsrp', 'nic teaming', 'gratuitous arp', 'maintenance', 'benign'],
          ['dai', 'dynamic arp inspection', 'dhcp snooping', '802.1x', 'static arp', 'monitoring'],
        ],
        minGroupsMatched: 3,
      },
      explanation:
        'An attacker could forge ARP replies to intercept traffic (MITM), but benign HA firewall failovers (VRRP/HSRP) or NIC teaming also send gratuitous ARPs. Controls include Dynamic ARP Inspection (DAI), DHCP Snooping, 802.1X, and baseline correlation.',
    },
  ],
};
