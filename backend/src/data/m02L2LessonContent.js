/**
 * Student-facing lesson content for Module 02, Lesson 02 (cs-m02-l02),
 * stored in MongoDB `Lesson` collection via seedDatabase.js and served via
 * GET /api/progress/lesson/:lessonId/content.
 * Contains ZERO answer keys or grading rubrics.
 */

export const M02_L2_LESSON_CONTENT = {
  lessonSlug: 'cs-m02-l02',
  lessonNumber: 2,
  title: 'IP Addressing, Subnetting, Routing & Switching',
  estimatedTime: '80–110 min',
  difficulty: 'Beginner to Intermediate',
  xp: 150,
  prerequisites: [
    'M02 L1 — Computer Networking Fundamentals: How Networks Communicate',
  ],
  objectives: [
    'Distinguish network prefix bits from host bits in CIDR notation (e.g., 192.168.10.24/24) and compare IPv4 with IPv6 (including IPv6 having no broadcast addressing).',
    'Calculate network addresses, usable host ranges, and broadcast addresses for conventional IPv4 subnets, and explain /31 point-to-point and /32 host-route exceptions.',
    'Explain Layer 2 switch MAC address learning (source MAC + ingress port), known unicast forwarding vs. VLAN-scoped unknown unicast flooding, and local-link ARP resolution.',
    'Trace Layer 3 routing using longest-prefix match, default gateways, hop-by-hop Layer 2 frame rewriting, IPv4 TTL vs. IPv6 Hop Limit, and static vs. dynamic routing.',
    'Apply subnetting, switching, and routing concepts to cybersecurity controls (ACLs, firewalls, monitoring) and safe read-only host inspection without misinterpreting benign traffic as attacks.',
  ],
  slides: [
    {
      id: 1,
      eyebrow: 'Slide 01 · Addressing & Prefixes',
      title: 'IP Addressing, Prefixes & CIDR',
      subtitle: 'Separating the network prefix from the host identifier.',
      badge: 'Module 02 · L02',
      narration:
        'An IPv4 address is a 32-bit number split into a network prefix and a host portion by a subnet mask or CIDR prefix length. In 192.168.10.24/24, the first 24 bits identify network 192.168.10.0/24 and the remaining 8 bits identify host .24.',
      keyPoints: [
        'CIDR (/n) counts consecutive 1-bits in the network prefix',
        '192.168.10.24/24 → network 192.168.10.0/24, host .24',
        'IPv6 uses 128-bit addresses and eliminates broadcast entirely',
      ],
    },
    {
      id: 2,
      eyebrow: 'Slide 02 · Subnet Boundaries',
      title: 'Subnetting & Broadcast Boundaries',
      subtitle: 'Calculating network ID, usable hosts, and broadcast addresses.',
      badge: 'CIDR Math',
      narration:
        'Borrowing host bits creates smaller subnets that bound local broadcast domains and align address plans with organizational roles. Conventional IPv4 subnets reserve the first address for the network ID and the last for broadcast.',
      keyPoints: [
        'Conventional usable hosts = 2^h − 2 (where h = host bits)',
        '/26 = 255.255.255.192 (64 total, 62 usable per subnet)',
        'Exceptions: /31 (RFC 3021 P2P, 2 hosts) and /32 (single host route)',
      ],
    },
    {
      id: 3,
      eyebrow: 'Slide 03 · IPv4 vs IPv6',
      title: 'IPv4 vs. IPv6 Addressing Mechanics',
      subtitle: 'Why 128-bit IPv6 replaces broadcast with multicast and NDP.',
      badge: 'IPv4 · IPv6',
      narration:
        'IPv4 uses 32-bit dotted-decimal addresses and ARP broadcasts for local link resolution. IPv6 uses 128-bit colon-hexadecimal addresses, has no broadcast address, and uses ICMPv6 Neighbor Discovery Protocol (NDP) multicast instead.',
      keyPoints: [
        'IPv4: 32-bit, dotted-decimal, uses ARP and broadcast',
        'IPv6: 128-bit, colon-hex, NO broadcast (uses multicast & anycast)',
        'Link-local IPv6 (fe80::/10) is auto-configured on interfaces',
      ],
    },
    {
      id: 4,
      eyebrow: 'Slide 04 · Layer 2 Switching',
      title: 'How Switches Learn & Forward Frames',
      subtitle: 'Source MAC learning, CAM tables, and VLAN-scoped flooding.',
      badge: 'Layer 2',
      narration:
        'A Layer 2 switch inspects incoming frames, records the source MAC address and ingress port in its MAC table, and forwards known unicast frames only out the matching port—or floods unknown unicast within the same VLAN.',
      keyPoints: [
        'Switches learn from the SOURCE MAC + ingress port',
        'Known unicast → forwarded out one port; unknown → flooded in VLAN',
        'MAC table entries age out after an inactivity timer',
      ],
    },
    {
      id: 5,
      eyebrow: 'Slide 05 · Local-Link ARP',
      title: 'ARP Resolves the Next-Hop on the Local Link',
      subtitle: 'Why ARP never crosses a router to resolve a remote server MAC.',
      badge: 'ARP',
      narration:
        'When a host sends to an IP in its own subnet, ARP resolves that destination IP to a MAC address. When sending to a remote subnet, the host ARPs only for its default gateway IP—never for the distant server.',
      keyPoints: [
        'ARP maps local-link IPv4 → MAC using broadcast request & unicast reply',
        'Remote destinations trigger ARP for the default gateway IP',
        'Cached entries appear in ip neigh (Linux) or arp -a (Windows)',
      ],
    },
    {
      id: 6,
      eyebrow: 'Slide 06 · Layer 3 Routing',
      title: 'Longest-Prefix Match & Default Gateways',
      subtitle: 'How routers choose the most specific path in the routing table.',
      badge: 'Layer 3',
      narration:
        'Routers compare a packet’s destination IP against all routing table entries and select the longest matching prefix (most specific /n). The default route (0.0.0.0/0 or ::/0) is the fallback when no more specific route matches.',
      keyPoints: [
        '10.20.30.5 matches 10.20.30.0/24 over 10.20.0.0/16 and 0.0.0.0/0',
        'Default gateway handles off-subnet traffic',
        'IPv4 uses TTL; IPv6 uses Hop Limit to prevent routing loops',
      ],
    },
    {
      id: 7,
      eyebrow: 'Slide 07 · Hop-by-Hop',
      title: 'Frame Rewriting Across Routed Hops',
      subtitle: 'IP addresses stay end-to-end (barring NAT); MAC addresses change every hop.',
      badge: 'Encapsulation',
      narration:
        'At each router hop, the router strips the incoming Layer 2 frame, decrements TTL/Hop Limit, looks up the next hop, and builds a new Layer 2 frame with its own egress MAC as source and the next hop’s MAC as destination.',
      keyPoints: [
        'Source & destination IP remain end-to-end (unless NAT translates)',
        'Source & destination MAC are rewritten at every Layer 3 hop',
        'TTL / Hop Limit reaching 0 triggers ICMP Time Exceeded',
      ],
    },
    {
      id: 8,
      eyebrow: 'Slide 08 · Security Reality',
      title: 'Subnetting Is Not Security Isolation',
      subtitle: 'Why segmentation requires ACLs, firewalls, and careful telemetry.',
      badge: 'Cybersecurity',
      narration:
        'Placing hosts in separate subnets without firewall rules or ACLs only changes the routing path—routers still forward traffic between them. Conversely, an unusual ARP or flow event is an investigation signal, not automatic proof of an attack.',
      keyPoints: [
        'Subnetting organizes addressing; firewalls/ACLs enforce isolation',
        'ARP spoofing, MAC flooding, and route hijacking target L2/L3 trust',
        'Benign events (failover gratuitous ARP, DHCP) also trigger anomalies',
      ],
    },
    {
      id: 9,
      eyebrow: 'Slide 09 · Practical Inspection',
      title: 'Read-Only Host & Path Verification',
      subtitle: 'Using ip, ipconfig, route, arp, ping, and traceroute/tracert safely.',
      badge: 'Hands-On Lab',
      narration:
        'Defenders inspect their own interface addressing, local neighbor cache, routing table, and path hops before touching active scanners. Read-only host inspection builds accurate baselines for troubleshooting and incident response.',
      keyPoints: [
        'Linux: ip addr, ip route, ip neigh, ping, traceroute',
        'Windows: ipconfig, route print, arp -a, ping, tracert',
        'Always restrict lab inspection to your own host or authorized VMs',
      ],
    },
  ],
  topics: [
    {
      id: 'topic-1',
      badge: 'T1',
      title: 'IP Addressing, Prefixes & CIDR',
      subtitle: 'How 32-bit IPv4 and 128-bit IPv6 addresses split network prefixes from host bits',
      paragraphs: [
        'Every IP address serves two roles simultaneously: it identifies which network a device belongs to (the network prefix) and which specific interface on that network it is (the host identifier). Without a boundary separating those two parts, routers would have no way to know whether a destination is on the local link or across the internet.',
        'In Classless Inter-Domain Routing (CIDR, RFC 4632), that boundary is written as a slash followed by the number of leading network bits—for example, 192.168.10.24/24. In binary, an IPv4 address is 32 bits long. A /24 prefix means the first 24 bits (192.168.10) form the network prefix, and the remaining 8 bits (.24) form the host portion. Therefore, for 192.168.10.24/24, the network address is 192.168.10.0/24 and the host address is 192.168.10.24.',
        'Legacy classful addressing (Classes A, B, and C) locked networks into fixed /8, /16, or /24 boundaries, wasting huge blocks of addresses. CIDR replaced rigid classes with variable-length prefixes (/1 through /32), letting engineers size allocations precisely and aggregate contiguous routes in global routing tables.',
        'IPv6 (RFC 8200) expands addresses from 32 bits to 128 bits, written as eight 16-bit hexadecimal groups separated by colons (for example, 2001:db8:acad:1::10/64). Crucially, IPv6 has no broadcast addressing at all: tasks that relied on IPv4 broadcast (such as address resolution and router discovery) instead use targeted multicast groups and Neighbor Discovery Protocol (NDP).',
      ],
      table: {
        headers: ['Feature', 'IPv4', 'IPv6'],
        rows: [
          ['Address Length', '32 bits (4 octets)', '128 bits (8 hextets)'],
          ['Notation', 'Dotted decimal (192.168.10.24/24)', 'Colon-hexadecimal (2001:db8::1/64)'],
          ['Broadcast Addressing', 'Yes (subnet & limited broadcast)', 'None (replaced by multicast & anycast)'],
          ['Local-Link Resolution', 'ARP (broadcast request)', 'NDP over ICMPv6 (solicited-node multicast)'],
          ['Loop-Prevention Field', 'Time to Live (TTL)', 'Hop Limit'],
        ],
      },
      svgDiagram: {
        title: 'Proportional CIDR Bit Allocation: 192.168.10.24/24 (24 Network Bits vs. 8 Host Bits)',
        caption:
          'The 24-bit network prefix occupies 75% of the 32-bit IPv4 address space (192.168.10.0/24), while the 8-bit host portion occupies 25% (.24).',
        svg: `<svg viewBox="0 0 760 220" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CIDR 24-bit network prefix and 8-bit host portion">
  <rect width="760" height="220" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="30" fill="#e2e8f0" font-size="14" font-weight="700" font-family="system-ui, sans-serif">32-Bit IPv4 Address Structure: 192.168.10.24 /24</text>
  <text x="24" y="48" fill="#94a3b8" font-size="11" font-family="system-ui, sans-serif">Mask: 255.255.255.0 (11111111.11111111.11111111.00000000)</text>

  <!-- 24-bit Network Prefix (75% of 680 = 510px) -->
  <rect x="40" y="72" width="510" height="58" rx="8" fill="#0e7490" fill-opacity="0.35" stroke="#22d3ee" stroke-width="2"/>
  <text x="295" y="96" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="700" font-family="system-ui, sans-serif">Network Prefix: 24 bits (75%)</text>
  <text x="295" y="116" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">192 . 168 . 10  →  192.168.10.0/24</text>

  <!-- 8-bit Host Portion (25% of 680 = 170px) -->
  <rect x="556" y="72" width="164" height="58" rx="8" fill="#7c2d12" fill-opacity="0.4" stroke="#fb923c" stroke-width="2"/>
  <text x="638" y="96" text-anchor="middle" fill="#fdba74" font-size="13" font-weight="700" font-family="system-ui, sans-serif">Host: 8 bits (25%)</text>
  <text x="638" y="116" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">.24</text>

  <!-- Bit ruler -->
  <line x1="40" y1="150" x2="550" y2="150" stroke="#22d3ee" stroke-width="1.5"/>
  <line x1="556" y1="150" x2="720" y2="150" stroke="#fb923c" stroke-width="1.5"/>
  <text x="40" y="168" fill="#94a3b8" font-size="11" font-family="monospace">Bit 0</text>
  <text x="530" y="168" fill="#94a3b8" font-size="11" font-family="monospace">Bit 23 | 24</text>
  <text x="686" y="168" fill="#94a3b8" font-size="11" font-family="monospace">Bit 31</text>

  <text x="40" y="198" fill="#cbd5e1" font-size="11.5" font-family="system-ui, sans-serif">Network ID: 192.168.10.0   ·   Usable Hosts: 192.168.10.1 – 192.168.10.254 (254)   ·   Broadcast: 192.168.10.255</text>
</svg>`,
      },
      callout: {
        variant: 'amber',
        title: 'Common Misconception: Classful Assumptions',
        text: 'Seeing 10.x.x.x or 192.168.x.x does not automatically mean /8 or /24. Modern networks use CIDR everywhere—10.20.4.0/26 and 192.168.1.0/25 are valid, common allocations.',
      },
    },
    {
      id: 'topic-2',
      badge: 'T2',
      title: 'Subnetting & Broadcast/Subnet Boundaries',
      subtitle: 'Dividing networks cleanly and understanding /31 and /32 exceptions',
      paragraphs: [
        'Subnetting borrows bits from the host portion of an IPv4 prefix to create multiple smaller, non-overlapping subnets. Each conventional IPv4 subnet has three critical boundaries: the network address (all host bits set to 0), the usable host range (from network + 1 to broadcast − 1), and the directed broadcast address (all host bits set to 1).',
        'When h host bits remain in a conventional IPv4 subnet, there are 2^h total addresses and 2^h − 2 usable host addresses. For example, splitting 192.168.10.0/24 by borrowing 2 host bits yields four /26 subnets (subnet mask 255.255.255.192). Each /26 block has 64 total addresses (2^6) and 62 usable host addresses: 192.168.10.0/26 (usable .1–.62, broadcast .63), .64/26 (usable .65–.126, broadcast .127), .128/26 (usable .129–.190, broadcast .191), and .192/26 (usable .193–.254, broadcast .255).',
        'Two important exceptions break the 2^h − 2 rule. First, RFC 3021 defines /31 (255.255.255.254) for point-to-point router links: both addresses are usable because a two-node link needs no broadcast address. Second, /32 (255.255.255.255) represents a single host route—used for router loopback interfaces, firewall host objects, and VPN tunnel endpoints.',
        'Accurate subnet math prevents overlapping address spaces, broken default gateways (when a host is configured with the wrong mask), and overly broad broadcast domains.',
      ],
      table: {
        headers: ['CIDR', 'Subnet Mask', 'Total Addresses', 'Usable Hosts', 'Typical Use Case'],
        rows: [
          ['/24', '255.255.255.0', '256', '254', 'Standard office or campus VLAN'],
          ['/25', '255.255.255.128', '128', '126', 'Medium department segment'],
          ['/26', '255.255.255.192', '64', '62', 'Small team or DMZ server tier'],
          ['/27', '255.255.255.224', '32', '30', 'Management or printer subnet'],
          ['/28', '255.255.255.240', '16', '14', 'Small appliance / lab enclave'],
          ['/30', '255.255.255.252', '4', '2', 'Traditional point-to-point router link'],
          ['/31', '255.255.255.254', '2', '2 (RFC 3021)', 'Modern point-to-point link without broadcast'],
          ['/32', '255.255.255.255', '1', '1 (Host route)', 'Loopback interface or firewall host rule'],
        ],
      },
      svgDiagram: {
        title: 'Subnetting 192.168.10.0/24 into Four /26 Subnets (255.255.255.192)',
        caption:
          'Borrowing 2 host bits partitions 256 addresses into four equal 64-address blocks, each with its own network ID, 62 usable hosts, and broadcast address.',
        svg: `<svg viewBox="0 0 760 210" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Subnetting 192.168.10.0/24 into four /26 subnets">
  <rect width="760" height="210" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="30" fill="#e2e8f0" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Splitting 192.168.10.0/24 → Four /26 Subnets (Mask 255.255.255.192)</text>

  <rect x="24" y="52" width="170" height="128" rx="8" fill="#111827" stroke="#22d3ee" stroke-width="1.5"/>
  <text x="109" y="76" text-anchor="middle" fill="#67e8f9" font-size="12.5" font-weight="700" font-family="monospace">192.168.10.0/26</text>
  <text x="36" y="100" fill="#cbd5e1" font-size="11" font-family="monospace">Net:   .0</text>
  <text x="36" y="120" fill="#34d399" font-size="11" font-family="monospace">Hosts: .1 – .62</text>
  <text x="36" y="140" fill="#fb923c" font-size="11" font-family="monospace">Bcast: .63</text>
  <text x="36" y="164" fill="#94a3b8" font-size="10.5" font-family="system-ui, sans-serif">62 usable hosts</text>

  <rect x="204" y="52" width="170" height="128" rx="8" fill="#111827" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="289" y="76" text-anchor="middle" fill="#7dd3fc" font-size="12.5" font-weight="700" font-family="monospace">192.168.10.64/26</text>
  <text x="216" y="100" fill="#cbd5e1" font-size="11" font-family="monospace">Net:   .64</text>
  <text x="216" y="120" fill="#34d399" font-size="11" font-family="monospace">Hosts: .65 – .126</text>
  <text x="216" y="140" fill="#fb923c" font-size="11" font-family="monospace">Bcast: .127</text>
  <text x="216" y="164" fill="#94a3b8" font-size="10.5" font-family="system-ui, sans-serif">62 usable hosts</text>

  <rect x="384" y="52" width="170" height="128" rx="8" fill="#111827" stroke="#818cf8" stroke-width="1.5"/>
  <text x="469" y="76" text-anchor="middle" fill="#a5b4fc" font-size="12.5" font-weight="700" font-family="monospace">192.168.10.128/26</text>
  <text x="396" y="100" fill="#cbd5e1" font-size="11" font-family="monospace">Net:   .128</text>
  <text x="396" y="120" fill="#34d399" font-size="11" font-family="monospace">Hosts: .129 – .190</text>
  <text x="396" y="140" fill="#fb923c" font-size="11" font-family="monospace">Bcast: .191</text>
  <text x="396" y="164" fill="#94a3b8" font-size="10.5" font-family="system-ui, sans-serif">62 usable hosts</text>

  <rect x="564" y="52" width="172" height="128" rx="8" fill="#111827" stroke="#34d399" stroke-width="1.5"/>
  <text x="650" y="76" text-anchor="middle" fill="#6ee7b7" font-size="12.5" font-weight="700" font-family="monospace">192.168.10.192/26</text>
  <text x="576" y="100" fill="#cbd5e1" font-size="11" font-family="monospace">Net:   .192</text>
  <text x="576" y="120" fill="#34d399" font-size="11" font-family="monospace">Hosts: .193 – .254</text>
  <text x="576" y="140" fill="#fb923c" font-size="11" font-family="monospace">Bcast: .255</text>
  <text x="576" y="164" fill="#94a3b8" font-size="10.5" font-family="system-ui, sans-serif">62 usable hosts</text>
</svg>`,
      },
    },
    {
      id: 'topic-3',
      badge: 'T3',
      title: 'Layer 2 Switching & ARP Mechanics',
      subtitle: 'MAC table learning, VLAN-scoped flooding, and local-link ARP resolution',
      paragraphs: [
        'Within a local broadcast domain (or VLAN), Layer 2 switches move Ethernet frames using Media Access Control (MAC) addresses rather than IP addresses. A switch builds its MAC address table (CAM table) dynamically by inspecting the SOURCE MAC address and ingress port of every incoming frame. It does not learn from destination MAC addresses.',
        'When forwarding a frame, the switch checks its MAC table for the destination MAC within the same VLAN. If a match exists (known unicast), the switch forwards the frame solely out that learned egress port. If no match exists (unknown unicast), or if the destination is broadcast (ff:ff:ff:ff:ff:ff) or multicast, the switch floods the frame out all other active ports belonging to that VLAN—never across VLAN boundaries.',
        'Before a host can build an Ethernet frame for an IPv4 packet, it needs the destination MAC address on the local link. Address Resolution Protocol (ARP, RFC 826) bridges IPv4 to MAC on the local link: the sender broadcasts an ARP Request ("Who has 192.168.10.1? Tell 192.168.10.24") and the matching owner sends a unicast ARP Reply with its MAC address.',
        'A critical rule: ARP only resolves the next-hop IPv4 address on the local link. If Host A (192.168.10.24/24) wants to reach 93.184.216.34 on the internet, Host A recognizes the destination is off-subnet, checks its routing table for its default gateway (192.168.10.1), and uses ARP to resolve 192.168.10.1—never the remote server’s MAC address.',
      ],
      svgDiagram: {
        title: 'Layer 2 Switch Learning & Local-Link ARP Resolution',
        caption:
          'The switch learns Host A’s source MAC on Port 1, forwards known unicast to Port 2, or floods unknown unicast only within VLAN 10. ARP resolves only the local-link next hop.',
        svg: `<svg viewBox="0 0 760 235" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Layer 2 switch MAC learning and local-link ARP">
  <rect width="760" height="235" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="28" fill="#e2e8f0" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Switch MAC Table Learning &amp; Local-Link ARP (VLAN 10)</text>

  <!-- Host A -->
  <rect x="28" y="65" width="160" height="78" rx="8" fill="#111827" stroke="#22d3ee" stroke-width="1.5"/>
  <text x="108" y="88" text-anchor="middle" fill="#67e8f9" font-size="12.5" font-weight="700" font-family="system-ui, sans-serif">Host A</text>
  <text x="108" y="108" text-anchor="middle" fill="#e2e8f0" font-size="11" font-family="monospace">192.168.10.24/24</text>
  <text x="108" y="126" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">MAC: AA:AA:AA:01</text>

  <!-- Switch -->
  <rect x="265" y="55" width="225" height="105" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
  <text x="377" y="77" text-anchor="middle" fill="#7dd3fc" font-size="12.5" font-weight="700" font-family="system-ui, sans-serif">L2 Switch (VLAN 10)</text>
  <rect x="281" y="88" width="193" height="58" rx="6" fill="#020617" stroke="#1e293b"/>
  <text x="292" y="106" fill="#34d399" font-size="10.5" font-family="monospace">MAC Table (Src + Port):</text>
  <text x="292" y="122" fill="#cbd5e1" font-size="10.5" font-family="monospace">AA:AA:AA:01 → Port 1</text>
  <text x="292" y="137" fill="#cbd5e1" font-size="10.5" font-family="monospace">GG:GG:GG:01 → Port 2</text>

  <!-- Gateway -->
  <rect x="570" y="65" width="162" height="78" rx="8" fill="#111827" stroke="#34d399" stroke-width="1.5"/>
  <text x="651" y="88" text-anchor="middle" fill="#6ee7b7" font-size="12.5" font-weight="700" font-family="system-ui, sans-serif">Default Gateway</text>
  <text x="651" y="108" text-anchor="middle" fill="#e2e8f0" font-size="11" font-family="monospace">192.168.10.1/24</text>
  <text x="651" y="126" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">MAC: GG:GG:GG:01</text>

  <!-- Links -->
  <line x1="188" y1="104" x2="265" y2="104" stroke="#22d3ee" stroke-width="2"/>
  <text x="226" y="96" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">Port 1</text>
  <line x1="490" y1="104" x2="570" y2="104" stroke="#34d399" stroke-width="2"/>
  <text x="530" y="96" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">Port 2</text>

  <!-- ARP flow note -->
  <rect x="28" y="176" width="704" height="40" rx="6" fill="#172554" fill-opacity="0.45" stroke="#1d4ed8"/>
  <text x="42" y="194" fill="#93c5fd" font-size="11" font-weight="600" font-family="system-ui, sans-serif">ARP Rule: Host A ARPs for 192.168.10.1 (local next hop), NOT for remote internet IP 93.184.216.34.</text>
  <text x="42" y="209" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Known unicast goes straight to Port 2; unknown unicast floods only to other VLAN 10 ports.</text>
</svg>`,
      },
    },
    {
      id: 'topic-4',
      badge: 'T4',
      title: 'Layer 3 Routing, Gateways & Path Selection',
      subtitle: 'Longest-prefix match, hop-by-hop L2 frame rewriting, and TTL vs. Hop Limit',
      paragraphs: [
        'Layer 3 routers forward IP packets between distinct subnets. When a router receives a packet, it consults its routing table and applies Longest-Prefix Match (LPM): if multiple routes match the destination IP, the route with the longest prefix length (highest /n) wins. For example, if a table contains 0.0.0.0/0, 10.20.0.0/16, and 10.20.30.0/24, a packet to 10.20.30.55 matches 10.20.30.0/24 because /24 is more specific than /16 or /0.',
        'If no specific subnet route matches, the router (or host) falls back to the default route (0.0.0.0/0 in IPv4, ::/0 in IPv6), which points to the default gateway. At each routed hop, the router strips the incoming Layer 2 frame, decrements the loop-prevention counter—TTL in IPv4 or Hop Limit in IPv6—and drops the packet with an ICMP Time Exceeded message if it reaches 0.',
        'Next, the router encapsulates the unchanged IP packet (unless NAT is configured) into a brand-new Layer 2 frame whose source MAC is the router’s outgoing interface and whose destination MAC is the next-hop router or final local host. Thus, IP addresses remain end-to-end while MAC addresses are rewritten at every Layer 3 hop.',
        'Routes are populated either statically by administrators (predictable, zero protocol overhead, manual failover) or dynamically via routing protocols. Dynamic protocols differ significantly: interior gateway protocols like OSPF compute shortest paths inside an organization using link-state databases, whereas BGP exchanges policy-driven paths between autonomous systems across the internet.',
      ],
      svgDiagram: {
        title: 'Multi-Hop Routing: Longest-Prefix Match & Layer 2 Frame Rewriting',
        caption:
          'At each router hop, TTL/Hop Limit decrements by 1 and Layer 2 source/destination MAC addresses are rewritten, while end-to-end IP addresses remain intact (without NAT).',
        svg: `<svg viewBox="0 0 760 220" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Multi-hop routing and Layer 2 frame rewriting">
  <rect width="760" height="220" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="28" fill="#e2e8f0" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Hop-by-Hop Layer 2 Frame Rewriting &amp; TTL / Hop Limit</text>

  <rect x="24" y="56" width="145" height="72" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="96" y="79" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Host A</text>
  <text x="96" y="98" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="monospace">192.168.10.24</text>
  <text x="96" y="115" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">MAC: AA:01</text>

  <rect x="295" y="56" width="168" height="72" rx="8" fill="#0f172a" stroke="#fb923c" stroke-width="1.5"/>
  <text x="379" y="79" text-anchor="middle" fill="#fdba74" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Router R1 (Gateway)</text>
  <text x="379" y="98" text-anchor="middle" fill="#e2e8f0" font-size="10" font-family="monospace">In: R1:01 | Out: R1:02</text>
  <text x="379" y="115" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">LPM lookup · TTL − 1</text>

  <rect x="590" y="56" width="146" height="72" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="663" y="79" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Server B</text>
  <text x="663" y="98" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="monospace">10.20.30.55</text>
  <text x="663" y="115" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">MAC: BB:55</text>

  <!-- Hop 1 arrow -->
  <line x1="169" y1="92" x2="293" y2="92" stroke="#22d3ee" stroke-width="2"/>
  <polygon points="295,92 287,87 287,97" fill="#22d3ee"/>
  <text x="231" y="148" text-anchor="middle" fill="#67e8f9" font-size="10" font-family="monospace">L2: AA:01 → R1:01</text>
  <text x="231" y="163" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="monospace">IP: .10.24 → .30.55</text>
  <text x="231" y="178" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">TTL: 64</text>

  <!-- Hop 2 arrow -->
  <line x1="463" y1="92" x2="588" y2="92" stroke="#34d399" stroke-width="2"/>
  <polygon points="590,92 582,87 582,97" fill="#34d399"/>
  <text x="526" y="148" text-anchor="middle" fill="#6ee7b7" font-size="10" font-family="monospace">L2: R1:02 → BB:55</text>
  <text x="526" y="163" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="monospace">IP: .10.24 → .30.55</text>
  <text x="526" y="178" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">TTL: 63</text>

  <text x="24" y="204" fill="#94a3b8" font-size="11" font-family="system-ui, sans-serif">IPv4 decrements TTL; IPv6 decrements Hop Limit. Packet dropped with ICMP Time Exceeded if counter reaches 0.</text>
</svg>`,
      },
    },
    {
      id: 'topic-5',
      badge: 'T5',
      title: 'Cybersecurity Applications of Addressing, Switching & Routing',
      subtitle: 'Segmentation boundaries, L2/L3 attack surfaces, and careful anomaly triage',
      paragraphs: [
        'A foundational principle of network security engineering is that subnetting alone does not enforce security isolation. Dividing workstations into 10.10.10.0/24 and database servers into 10.10.20.0/24 merely creates two broadcast domains; if the router connecting them has no Access Control Lists (ACLs) or stateful firewall policies, any workstation can still reach every database port.',
        'True segmentation pairs IP subnetting and VLANs with explicit Layer 3/Layer 4/Layer 7 policy enforcement (ACLs, firewall zones, zero-trust microsegmentation), Layer 2 port security (802.1X, Dynamic ARP Inspection, DHCP Snooping), and centralized telemetry.',
        'Understanding L2/L3 mechanics exposes common attack paths: ARP spoofing (forging ARP replies to intercept local-link traffic), MAC flooding (exhausting a switch CAM table to force fail-open flooding), rogue DHCP servers (handing out attacker-controlled gateways), and unauthorized route injection or lateral movement across flat networks.',
        'Equally important for SOC analysts: an unusual ARP packet or unexpected flow does not automatically prove an attack. High-availability firewalls (VRRP/HSRP), NIC teaming failovers, VM migrations, and legitimate DHCP renewals all emit gratuitous ARPs or sudden MAC movements. Always correlate alerts against change windows, switch logs, and packet captures.',
      ],
      table: {
        headers: ['Layer / Mechanism', 'Attack Technique', 'Defensive Control', 'Benign Lookalike'],
        rows: [
          ['ARP (Local Link)', 'ARP Spoofing / MITM', 'Dynamic ARP Inspection (DAI) + DHCP Snooping', 'Gratuitous ARP on HA failover or VM migration'],
          ['Switch CAM Table', 'MAC Table Flooding', 'Port Security (max MACs per port) + 802.1X', 'Virtualization host bridging multiple VMs'],
          ['Subnet / Routing', 'Lateral movement across flat subnets', 'Firewall zone policies, ACLs & microsegmentation', 'Scheduled vulnerability scanner or backup job'],
          ['Routing Path', 'Route hijacking / rogue gateway', 'Route filtering, RPKI, OSPF auth, RA Guard (IPv6)', 'ISP maintenance or BGP path convergence'],
        ],
      },
      callout: {
        variant: 'emerald',
        title: 'Defensive Takeaway',
        text: 'Use subnets to align trust zones (User, DMZ, Server, Management), enforce least-privilege traffic rules on firewalls/ACLs between them, and monitor ARP/routing changes alongside normal operational baselines.',
      },
    },
    {
      id: 'topic-6',
      badge: 'T6',
      title: 'Practical Commands: Linux & Windows Inspection',
      subtitle: 'Read-only commands for interfaces, routes, neighbor caches, and path hops',
      paragraphs: [
        'Before using active network scanners, security engineers verify local addressing, gateway reachability, neighbor resolution, and hop-by-hop routing using built-in OS utilities. Every command below is read-only or basic diagnostic ICMP/traceroute inspection for your own host or authorized lab VM.',
        'On Linux, ip addr shows interfaces, MAC addresses, and CIDR prefixes; ip route displays the routing table and default gateway; ip neigh shows the ARP/NDP neighbor cache; ping tests reachability and RTT; and traceroute reveals Layer 3 hops using incrementing TTL values.',
        'On Windows, ipconfig (or ipconfig /all) shows interface IPv4/IPv6 addresses and gateways; route print displays the IPv4/IPv6 routing tables; arp -a shows cached IPv4-to-MAC mappings; ping checks reachability; and tracert traces Layer 3 hops.',
      ],
      table: {
        headers: ['Inspection Goal', 'Linux Command', 'Windows Command', 'Security / Operational Limitation'],
        rows: [
          ['Interfaces, MAC & CIDR Mask', 'ip addr show', 'ipconfig /all', 'Shows only local host interfaces; does not reveal upstream VLANs'],
          ['Routing Table & Gateway', 'ip route show', 'route print', 'Shows local route selection, not upstream router tables'],
          ['ARP / Neighbor Cache', 'ip neigh show', 'arp -a', 'Reflects recent local-link peers only; entries age out quickly'],
          ['Reachability & RTT', 'ping -c 4 <target>', 'ping -n 4 <target>', 'ICMP may be blocked by firewalls even when TCP/UDP services are up'],
          ['Layer 3 Hop Path', 'traceroute <target>', 'tracert <target>', 'Routers may rate-limit or drop ICMP Time Exceeded (* * *)'],
        ],
      },
      codeBlocks: [
        {
          title: 'Linux Read-Only Network Inspection (Illustrative Output)',
          code: `$ ip addr show eth0
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP
    link/ether 08:00:27:4a:9c:12 brd ff:ff:ff:ff:ff:ff
    inet 192.168.10.24/24 brd 192.168.10.255 scope global eth0

$ ip route show
default via 192.168.10.1 dev eth0 proto dhcp metric 100
192.168.10.0/24 dev eth0 proto kernel scope link src 192.168.10.24

$ ip neigh show
192.168.10.1 dev eth0 lladdr 52:54:00:12:35:02 REACHABLE`,
        },
        {
          title: 'Windows Read-Only Network Inspection (Illustrative Output)',
          code: `C:\\> ipconfig
Ethernet adapter Ethernet0:
   IPv4 Address. . . . . . . . . . . : 192.168.10.24
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.10.1

C:\\> arp -a
Interface: 192.168.10.24 --- 0x6
  Internet Address      Physical Address      Type
  192.168.10.1          52-54-00-12-35-02     dynamic`,
        },
      ],
    },
    {
      id: 'topic-7',
      badge: 'T7',
      title: 'Common Mistakes & Misconceptions',
      subtitle: 'Clarifying persistent networking myths before lab practice',
      paragraphs: [
        'Networking bugs and security misconfigurations frequently stem from subtle mental-model errors. Reviewing these misconceptions explicitly helps you avoid them during troubleshooting and assessments.',
      ],
      table: {
        headers: ['Misconception', 'Technical Reality'],
        rows: [
          ['"ARP resolves the remote web server’s MAC address."', 'ARP only resolves the local-link next-hop IPv4 address (usually the default gateway when the destination is off-subnet).'],
          ['"IPv6 uses broadcast like IPv4."', 'IPv6 has no broadcast address; it uses multicast and anycast instead.'],
          ['"Putting servers in a separate subnet secures them."', 'Subnetting only separates broadcast domains; ACLs, firewall rules, and access controls enforce security isolation.'],
          ['"Switches learn from destination MAC addresses."', 'Switches learn from the SOURCE MAC address and ingress port of received frames.'],
          ['"All routing protocols work the same way."', 'Static routes, link-state IGPs (OSPF), and path-vector EGPs (BGP) use very different metrics, convergence, and trust models.'],
          ['"Every duplicate or unusual ARP entry proves an attack."', 'Failover clusters, NIC teaming, and VM migrations generate legitimate gratuitous ARPs; verify before escalating.'],
        ],
      },
    },
  ],
  lab: {
    title: 'Guided Hands-On Lab: Local Interface, Subnet, ARP & Route Inspection',
    environment: 'Your own workstation or an isolated authorized Linux/Windows lab VM (read-only)',
    safetyNote:
      'Execute commands ONLY against your own local device, loopback, or local default gateway inside an authorized lab environment. Do not scan external networks or unauthorized targets.',
    steps: [
      {
        step: 1,
        title: 'Inspect your local IP, CIDR prefix, and MAC address',
        command: 'ip addr show   # Windows: ipconfig /all',
        explanation:
          'Identify your active interface, IPv4 CIDR prefix (or subnet mask), IPv6 link-local address (fe80::/10), and hardware MAC address. Compute the network ID and broadcast address for your IPv4 prefix.',
      },
      {
        step: 2,
        title: 'Inspect your routing table and default gateway',
        command: 'ip route show   # Windows: route print',
        explanation:
          'Locate the connected subnet route and the default route (0.0.0.0/0 or default via <gateway>). Verify which interface handles off-subnet traffic.',
      },
      {
        step: 3,
        title: 'Test local gateway reachability and inspect the ARP/neighbor cache',
        command: 'ping -c 3 <your-gateway-ip> && ip neigh show   # Windows: ping -n 3 <gateway> && arp -a',
        explanation:
          'Confirm your local default gateway responds and appears in the ARP/neighbor cache as REACHABLE (Linux) or dynamic (Windows). Notice that only local-link peers appear—never remote internet servers.',
      },
      {
        step: 4,
        title: 'Observe hop-by-hop Layer 3 TTL / Hop Limit behavior',
        command: 'traceroute -n 1.1.1.1   # Windows: tracert -d 1.1.1.1',
        explanation:
          'Observe Hop 1 (your local gateway). Note any * * * hops where intermediate routers rate-limit or filter ICMP Time Exceeded responses. Cleanup: no configuration changes were made; close your terminal when finished.',
      },
    ],
  },
  connections: [
    {
      title: 'SOC Traffic Triage & Incident Investigation',
      description:
        'Recognizing L2/L3 boundaries helps analysts distinguish local ARP anomalies from routed lateral movement and trace packet flows across NAT gateways.',
    },
    {
      title: 'Firewall & Network Segmentation Architecture',
      description:
        'CIDR planning and longest-prefix match directly govern how firewall zones, ACLs, and cloud VPC route tables permit or deny traffic.',
    },
    {
      title: 'Preparation for M02 L3 (Network Scanning & Packet Capture)',
      description:
        'Knowing subnet ranges, local-link ARP, and TTL behavior prepares you to interpret Nmap host discovery and Wireshark packet captures accurately.',
    },
  ],
  revisionNotes: [
    'In 192.168.10.24/24, the 24-bit network prefix is 192.168.10.0/24 and .24 is the host identifier.',
    'Conventional IPv4 subnets have 2^h − 2 usable hosts; /31 (RFC 3021 P2P) provides 2 usable hosts without broadcast, and /32 represents a single host route.',
    'IPv6 uses 128-bit colon-hexadecimal addresses and has NO broadcast addressing (uses multicast and anycast).',
    'Layer 2 switches learn source MAC + ingress port, forward known unicast out one port, and flood unknown unicast only within the same VLAN.',
    'ARP resolves only local-link IPv4 addresses (such as the default gateway for remote traffic).',
    'Routers pick the longest-prefix match, rewrite Layer 2 MAC headers at every hop, and decrement IPv4 TTL / IPv6 Hop Limit.',
    'Subnetting alone does not enforce security isolation—ACLs, firewalls, and monitoring are required.',
  ],
  glossary: [
    { term: 'CIDR', definition: 'Classless Inter-Domain Routing; variable-length /prefix notation separating network and host bits (RFC 4632).' },
    { term: 'Broadcast Address', definition: 'IPv4 address with all host bits set to 1, delivered to all hosts on that subnet (absent in IPv6).' },
    { term: 'CAM / MAC Table', definition: 'Switch lookup table mapping learned source MAC addresses and VLANs to physical switch ports.' },
    { term: 'ARP', definition: 'Address Resolution Protocol (RFC 826); resolves a local-link IPv4 address to a MAC address.' },
    { term: 'Longest-Prefix Match', definition: 'Router rule selecting the matching route with the most specific (longest) network prefix.' },
    { term: 'Default Gateway', definition: 'Local router interface (0.0.0.0/0 or ::/0 next hop) used when destinations lie outside the local subnet.' },
    { term: 'TTL / Hop Limit', definition: '8-bit counter decremented by 1 at each Layer 3 hop (TTL in IPv4, Hop Limit in IPv6) to prevent infinite loops.' },
    { term: 'RFC 3021 (/31)', definition: 'Standard allowing /31 subnets on IPv4 point-to-point links with 2 usable addresses and no broadcast.' },
  ],
  exercises: [
    'Given 172.16.40.130/25, determine the network address, usable host range, broadcast address, and subnet mask.',
    'Host A (192.168.10.24/24) sends an HTTPS packet to 10.50.0.12. Identify the IPv4 address Host A resolves via ARP and explain what changes in the Ethernet header at Router R1.',
    'A routing table contains 0.0.0.0/0, 10.20.0.0/16, and 10.20.30.0/24. Explain which route is chosen for 10.20.30.99 and why.',
    'Explain why two VLANs/subnets connected by a router without ACLs or firewall rules do not provide security isolation.',
  ],
  references: [
    { title: 'RFC 791 — Internet Protocol (IPv4)', url: 'https://datatracker.ietf.org/doc/html/rfc791' },
    { title: 'RFC 826 — An Ethernet Address Resolution Protocol (ARP)', url: 'https://datatracker.ietf.org/doc/html/rfc826' },
    { title: 'RFC 4632 — Classless Inter-domain Routing (CIDR)', url: 'https://datatracker.ietf.org/doc/html/rfc4632' },
    { title: 'RFC 3021 — Using 31-Bit Prefixes on IPv4 Point-to-Point Links', url: 'https://datatracker.ietf.org/doc/html/rfc3021' },
    { title: 'RFC 8200 — Internet Protocol, Version 6 (IPv6) Specification', url: 'https://datatracker.ietf.org/doc/html/rfc8200' },
    { title: 'NIST SP 800-41 Rev. 1 — Guidelines on Firewalls and Firewall Policy', url: 'https://csrc.nist.gov/publications/detail/sp/800-41/rev-1/final' },
  ],
};
