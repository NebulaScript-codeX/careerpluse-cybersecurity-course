/**
 * Student-facing lesson content for Module 02, Lesson 05 (cs-m02-l05),
 * stored in MongoDB `Lesson` collection via seedDatabase.js and served via
 * GET /api/progress/lesson/:lessonId/content.
 * Contains ZERO answer keys or grading rubrics.
 */

export const M02_L5_LESSON_CONTENT = {
  lessonSlug: 'cs-m02-l05',
  lessonNumber: 5,
  title: 'Network Security Fundamentals: Firewalls, Network Segmentation, VPNs, IDS & IPS',
  estimatedTime: '95–120 min',
  difficulty: 'Beginner to Intermediate',
  xp: 150,
  prerequisites: [
    'M02 L1–L4 — Networking Fundamentals, Addressing/Routing, Protocols/Ports, and Packet Analysis',
  ],
  objectives: [
    'Compare stateful vs. stateless firewalls, first-match rule precedence, rule shadowing, default policies, and encrypted-traffic inspection limits.',
    'Design segmented architectures separating Layer 2 VLANs, Layer 3 subnets, and DMZ security zones enforced by firewalls/ACLs.',
    'Distinguish passive IDS (detect/alert) from inline IPS (detect/block), capture placement limits, and false positives vs. false negatives.',
    'Differentiate IPsec, TLS-based VPNs, and WireGuard, full-tunnel vs. split-tunnel routing, and supporting controls (MFA, posture, least privilege).',
    'Apply network security monitoring and multi-source SOC correlation (network, endpoint, identity) without treating single indicators as proof of compromise.',
  ],
  slides: [
    {
      id: 1,
      eyebrow: 'Slide 01 · Network Security',
      title: 'Defense-in-Depth at Network Boundaries',
      subtitle: 'Preventing, isolating, and detecting threats across trust zones.',
      badge: 'Module 02 · L05',
      narration:
        'No single control stops every threat. Firewalls enforce policy at boundaries, segmentation limits blast radius, VPNs protect remote transit, and IDS/IPS plus SOC monitoring detect and respond to suspicious activity.',
      keyPoints: [
        'Combine preventive (firewalls, segmentation) & detective (IDS/NSM) controls',
        'Assume any single perimeter control can be bypassed or misconfigured',
        'Correlate network, endpoint, and identity telemetry',
      ],
    },
    {
      id: 2,
      eyebrow: 'Slide 02 · Firewalls',
      title: 'Stateful vs. Stateless & Rule Precedence',
      subtitle: 'How connection tracking, rule order, and shadowing work.',
      badge: 'Firewalls',
      narration:
        'Stateless packet filters inspect individual packet attributes without equivalent session tracking. Stateful firewalls track connection state (NEW, ESTABLISHED, RELATED). In first-match systems, a broad allow rule placed above a specific deny rule shadows the deny rule.',
      keyPoints: [
        'Stateful tracks session state; stateless evaluates packets independently',
        'First-match systems stop at the first matching rule (shadowing risk)',
        'Encrypted traffic limits deep application inspection without decryption',
      ],
    },
    {
      id: 3,
      eyebrow: 'Slide 03 · Segmentation',
      title: 'VLANs, Subnets & DMZ Security Zones',
      subtitle: 'Why Layer 2/Layer 3 boundaries alone do not enforce security.',
      badge: 'Segmentation',
      narration:
        'VLANs separate Layer 2 broadcast domains and subnets define Layer 3 address ranges, but neither enforces security isolation by itself. A DMZ is a security zone—enforced by firewalls/ACLs—hosting public-facing services separately from internal assets.',
      keyPoints: [
        'VLANs (L2) and subnets (L3) require firewalls/ACLs for isolation',
        'DMZ is a security zone, not merely another IP subnet',
        'Segmentation reduces lateral movement but does not eliminate it',
      ],
    },
    {
      id: 4,
      eyebrow: 'Slide 04 · IDS & IPS',
      title: 'Detection (IDS) vs. Inline Prevention (IPS)',
      subtitle: 'Deployment placement, visibility, and false positives vs. false negatives.',
      badge: 'IDS · IPS',
      narration:
        'An IDS passively monitors mirrored traffic and alerts without blocking. An IPS sits inline and can drop/block malicious traffic when configured. False positives flag benign traffic; false negatives miss real attacks.',
      keyPoints: [
        'IDS: out-of-band / mirrored → detect & alert',
        'IPS: inline → can drop/block configured threats',
        'Alerts are investigative leads, never automatic proof of compromise',
      ],
    },
    {
      id: 5,
      eyebrow: 'Slide 05 · VPNs',
      title: 'Remote-Access & Site-to-Site VPNs',
      subtitle: 'IPsec, TLS VPNs, WireGuard, and full vs. split tunneling.',
      badge: 'VPNs',
      narration:
        'IPsec, TLS-based VPNs, and WireGuard are distinct protocols with different handshakes and operational models. Full-tunnel routes all client traffic through the VPN; split-tunnel routes only corporate prefixes. Encryption in transit does not guarantee endpoint health.',
      keyPoints: [
        'IPsec, TLS VPNs, and WireGuard are not interchangeable protocols',
        'Full-tunnel vs. split-tunnel trade security visibility against bandwidth',
        'Pair VPNs with MFA, endpoint posture checks & least privilege',
      ],
    },
    {
      id: 6,
      eyebrow: 'Slide 06 · SOC Monitoring',
      title: 'Observations, Indicators, Hypotheses & Findings',
      subtitle: 'Correlating network, endpoint, and identity logs.',
      badge: 'NSM · SOC',
      narration:
        'Unusual ports, repeated failed connections, and unexpected outbound flows are indicators—not proof of compromise. Analysts correlate firewall/NSM logs with EDR and identity logs before confirming findings.',
      keyPoints: [
        'Observation → Indicator → Hypothesis → Confirmed Finding',
        'Correlate network + endpoint + identity evidence',
        'Never modify production firewall rules blindly during triage',
      ],
    },
    {
      id: 7,
      eyebrow: 'Slide 07 · Safe CLI',
      title: 'Local Socket & Lab Firewall Inspection',
      subtitle: 'ss -tuln/-tulnp permissions and SSH lockout warnings.',
      badge: 'CLI',
      narration:
        'Interface names vary across OSes. ss -tuln shows listening TCP/UDP sockets, while -p process info requires appropriate privileges. UFW commands belong in local labs only—changing SSH rules remotely can lock you out.',
      keyPoints: [
        'ss -tuln (sockets) vs. -p (process info, permission-dependent)',
        'Run UFW/firewall changes in isolated local labs only',
        'Always verify SSH access rules before enabling deny-by-default policies',
      ],
    },
    {
      id: 8,
      eyebrow: 'Slide 08 · Guided Lab',
      title: 'Defensive Lab: Local Sockets & Safe Policy Review',
      subtitle: 'Hands-on read-only inspection and isolated lab rule verification.',
      badge: 'Hands-On Lab',
      narration:
        'Inspect local listening sockets, review rule ordering concepts on an isolated lab VM, and practice tracing how first-match evaluation affects SSH and web traffic.',
      keyPoints: [
        'Verify local listening sockets before writing any rule',
        'Check rule order to avoid shadowing specific deny rules',
        'Keep production firewalls untouched',
      ],
    },
    {
      id: 9,
      eyebrow: 'Slide 09 · Module 02 Complete',
      title: 'Ready for the M02 L5 Assessment',
      subtitle: '14 questions · 100 marks · 60% pass · +150 XP.',
      badge: 'Assessment',
      narration:
        'Complete the reading flow and pass the 14-question assessment with at least 60% to earn +150 XP and unlock Module 03: Linux for Hackers.',
      keyPoints: [
        '14 questions totaling 100 marks (60% passing threshold)',
        '+150 XP awarded once upon first successful completion',
        'Unlocks Module 03 upon passing',
      ],
    },
  ],
  topics: [
    {
      id: 'topic-1',
      badge: 'T1',
      title: 'Introduction to Network Security',
      subtitle: 'Layered controls across perimeter, internal zones, remote access, and telemetry',
      paragraphs: [
        'Network security protects the confidentiality, integrity, and availability of data moving across infrastructure by combining preventive boundaries (firewalls, segmentation, encrypted tunnels) with detective visibility (IDS, network security monitoring, and log correlation).',
        'Modern organizations cannot rely solely on a hardened outer perimeter. Remote users, cloud services, and encrypted traffic mean attackers who compromise a single endpoint can move laterally unless internal zones are segmented, authenticated, and monitored.',
      ],
    },
    {
      id: 'topic-2',
      badge: 'T2',
      title: 'Firewalls and Access Control',
      subtitle: 'Traffic decision flow, stateful vs. stateless inspection, rule precedence, and shadowing',
      paragraphs: [
        'A firewall enforces traffic policy between trust boundaries. Stateless packet filters evaluate each packet independently using header attributes (source/destination IP, protocol, port) without equivalent session state tracking. Stateful firewalls track connection state (such as TCP handshakes and active sessions: NEW, ESTABLISHED, RELATED), allowing return traffic for authorized outbound sessions without opening broad inbound rules.',
        'Rule-order behavior varies by firewall platform and policy model. In first-match systems (such as standard iptables/UFW chains or many enterprise ACLs), rules are evaluated top-to-bottom and the first matching rule decides the outcome. Placing a broad ALLOW rule above a specific DENY rule shadows the DENY rule so it is never reached. When no explicit rule matches, a platform-defined default policy (ideally default-deny) applies.',
        'Firewall application inspection (Layer 7 / NGFW) capabilities also vary—especially for encrypted TLS traffic, where deep payload inspection is limited unless authorized TLS inspection is deployed.',
      ],
      diagrams: [
        {
          title: 'Diagram 1: Firewall Traffic Decision Flow (First-Match Model)',
          caption:
            'In a first-match policy model, packets are evaluated top-to-bottom; the first matching rule executes, or the default policy applies if none match.',
          svg: `<svg viewBox="0 0 760 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Firewall traffic decision flow">
  <rect width="760" height="185" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 1 · Firewall First-Match Rule Evaluation</text>
  <rect x="24" y="54" width="130" height="58" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="89" y="80" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Incoming Packet</text>
  <text x="89" y="98" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">5-tuple + flags</text>

  <rect x="190" y="54" width="150" height="58" rx="8" fill="#111827" stroke="#38bdf8"/>
  <text x="265" y="78" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Rule 1..N Match?</text>
  <text x="265" y="96" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Top-to-bottom order</text>

  <rect x="385" y="44" width="160" height="40" rx="8" fill="#064e3b" fill-opacity="0.5" stroke="#34d399"/>
  <text x="465" y="68" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Match → Apply Action</text>

  <rect x="385" y="96" width="160" height="40" rx="8" fill="#7c2d12" fill-opacity="0.5" stroke="#fb923c"/>
  <text x="465" y="120" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700" font-family="system-ui, sans-serif">No Match → Default Policy</text>

  <rect x="580" y="54" width="156" height="58" rx="8" fill="#111827" stroke="#a855f7"/>
  <text x="658" y="78" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Allow / Drop / Log</text>
  <text x="658" y="96" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Shadowing if broad first</text>

  <line x1="154" y1="83" x2="188" y2="83" stroke="#22d3ee" stroke-width="2"/>
  <line x1="340" y1="70" x2="383" y2="64" stroke="#34d399" stroke-width="2"/>
  <line x1="340" y1="96" x2="383" y2="114" stroke="#fb923c" stroke-width="2"/>
  <line x1="545" y1="64" x2="578" y2="78" stroke="#34d399" stroke-width="2"/>
  <line x1="545" y1="114" x2="578" y2="92" stroke="#fb923c" stroke-width="2"/>

  <text x="24" y="164" fill="#94a3b8" font-size="10.5" font-family="system-ui, sans-serif">Note: Rule-order semantics vary by platform; in first-match systems, specific DENY rules must precede broad ALLOW rules.</text>
</svg>`,
        },
        {
          title: 'Diagram 2: Stateful vs. Stateless Firewall Inspection',
          caption:
            'Stateless filters inspect packets in isolation; stateful firewalls track active session state to permit legitimate return flows.',
          svg: `<svg viewBox="0 0 760 175" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stateful vs stateless firewall inspection">
  <rect width="760" height="175" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 2 · Stateless Packet Filter vs. Stateful Firewall</text>

  <rect x="24" y="46" width="340" height="108" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="40" y="70" fill="#fdba74" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Stateless Packet Filter</text>
  <text x="40" y="92" fill="#cbd5e1" font-size="11" font-family="system-ui, sans-serif">• Evaluates each packet independently</text>
  <text x="40" y="112" fill="#cbd5e1" font-size="11" font-family="system-ui, sans-serif">• Checks IP, port, protocol only</text>
  <text x="40" y="132" fill="#94a3b8" font-size="10.5" font-family="system-ui, sans-serif">• No session table → needs explicit return rules</text>

  <rect x="396" y="46" width="340" height="108" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="412" y="70" fill="#6ee7b7" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Stateful Firewall</text>
  <text x="412" y="92" fill="#cbd5e1" font-size="11" font-family="system-ui, sans-serif">• Maintains connection State Table</text>
  <text x="412" y="112" fill="#cbd5e1" font-size="11" font-family="system-ui, sans-serif">• Tracks NEW, ESTABLISHED, RELATED</text>
  <text x="412" y="132" fill="#94a3b8" font-size="10.5" font-family="system-ui, sans-serif">• Automatically permits valid return traffic</text>
</svg>`,
        },
      ],
    },
    {
      id: 'topic-3',
      badge: 'T3',
      title: 'Network Segmentation and Secure Network Architecture',
      subtitle: 'Flat vs. segmented networks, VLANs/subnets, and DMZ security zones',
      paragraphs: [
        'In a flat network, every workstation, printer, and database server shares one large trust domain—allowing an attacker who compromises a single laptop to scan and move laterally across critical servers. Network segmentation divides infrastructure into distinct trust zones.',
        'Keep layers clear: VLANs separate Layer 2 broadcast domains, while subnets define Layer 3 logical IP ranges. Neither VLANs nor subnets alone guarantee security isolation—inter-zone enforcement requires firewalls, ACLs, security groups, or equivalent policy controls. A DMZ (Demilitarized Zone) is a security zone—not merely another subnet—designed to host internet-facing services (web/reverse proxies) so that even if a DMZ server is compromised, firewall policies tightly restrict its access into the internal network.',
        'Segmentation significantly reduces lateral movement opportunities and limits blast radius, though it does not eliminate all risk (for example, allowed application ports or compromised identity credentials can still be abused).',
      ],
      diagrams: [
        {
          title: 'Diagram 3: Flat Network vs. Segmented Network Architecture',
          caption:
            'Segmentation replaces open east-west reachability with firewall-enforced trust boundaries.',
          svg: `<svg viewBox="0 0 760 180" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flat vs segmented network">
  <rect width="760" height="180" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 3 · Flat Network (Unrestricted Lateral Path) vs. Segmented Zones</text>

  <rect x="24" y="46" width="335" height="114" rx="8" fill="#450a0a" fill-opacity="0.35" stroke="#f87171"/>
  <text x="40" y="68" fill="#fca5a5" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Flat Network (High Blast Radius)</text>
  <text x="40" y="92" fill="#e2e8f0" font-size="11" font-family="monospace">User PC ↔ File Server ↔ DB ↔ Admin</text>
  <text x="40" y="116" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Any compromised host reaches all peers</text>
  <text x="40" y="136" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">No inter-zone ACL/firewall barrier</text>

  <rect x="396" y="46" width="340" height="114" rx="8" fill="#064e3b" fill-opacity="0.28" stroke="#34d399"/>
  <text x="412" y="68" fill="#6ee7b7" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Segmented Architecture (Least Privilege)</text>
  <text x="412" y="92" fill="#e2e8f0" font-size="11" font-family="monospace">Users [FW] App Tier [FW] DB Tier</text>
  <text x="412" y="116" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">VLANs (L2) + Subnets (L3) + Firewall/ACLs</text>
  <text x="412" y="136" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Reduces lateral movement opportunities</text>
</svg>`,
        },
        {
          title: 'Diagram 4: DMZ and Internal Security Zones',
          caption:
            'A firewall enforces separate policies between Untrusted Internet, DMZ public services, and Internal/Database zones.',
          svg: `<svg viewBox="0 0 760 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DMZ and internal security zones">
  <rect width="760" height="185" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 4 · DMZ Security Zone &amp; Internal Trust Boundaries</text>

  <rect x="24" y="56" width="130" height="72" rx="8" fill="#111827" stroke="#f87171"/>
  <text x="89" y="84" text-anchor="middle" fill="#fca5a5" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Internet</text>
  <text x="89" y="104" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Untrusted Zone</text>

  <rect x="200" y="46" width="135" height="92" rx="8" fill="#0f172a" stroke="#fb923c" stroke-width="2"/>
  <text x="267" y="84" text-anchor="middle" fill="#fdba74" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Perimeter</text>
  <text x="267" y="102" text-anchor="middle" fill="#fdba74" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Firewall</text>

  <rect x="382" y="44" width="160" height="46" rx="8" fill="#172554" stroke="#38bdf8"/>
  <text x="462" y="65" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700" font-family="system-ui, sans-serif">DMZ Security Zone</text>
  <text x="462" y="81" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="system-ui, sans-serif">Public Web / Mail Relay</text>

  <rect x="382" y="104" width="160" height="46" rx="8" fill="#064e3b" fill-opacity="0.45" stroke="#34d399"/>
  <text x="462" y="125" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Internal Zone</text>
  <text x="462" y="141" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="system-ui, sans-serif">Workstations &amp; Core Apps</text>

  <rect x="586" y="104" width="150" height="46" rx="8" fill="#111827" stroke="#a855f7"/>
  <text x="661" y="125" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Restricted DB Zone</text>
  <text x="661" y="141" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Strict allow-list only</text>

  <line x1="154" y1="92" x2="198" y2="92" stroke="#f87171" stroke-width="2"/>
  <line x1="335" y1="74" x2="380" y2="68" stroke="#38bdf8" stroke-width="2"/>
  <line x1="335" y1="112" x2="380" y2="124" stroke="#34d399" stroke-width="2"/>
  <line x1="542" y1="127" x2="584" y2="127" stroke="#a855f7" stroke-width="2"/>

  <text x="24" y="172" fill="#94a3b8" font-size="10.5" font-family="system-ui, sans-serif">Internet reaches DMZ only; DMZ cannot initiate unrestricted connections to Internal or Restricted DB zones.</text>
</svg>`,
        },
      ],
    },
    {
      id: 'topic-4',
      badge: 'T4',
      title: 'IDS and IPS Technologies',
      subtitle: 'Passive detection vs. inline blocking, placement visibility, and false positives/negatives',
      paragraphs: [
        'Intrusion Detection Systems (IDS) and Intrusion Prevention Systems (IPS) inspect network traffic using signatures, protocol anomalies, or behavioral baselines. An IDS is typically deployed out-of-band on a SPAN/mirror port or TAP: it detects and generates alerts without blocking traffic. An IPS is deployed inline in the traffic path and can drop or block malicious packets when configured in prevention mode.',
        'Passive IDS visibility depends entirely on capture placement and network configuration (e.g., encrypted payloads or asymmetric routing can limit visibility). Analysts must also balance two error modes: False Positives (benign traffic flagged as malicious, causing alert fatigue) and False Negatives (real attacks missed by signatures/thresholds). Crucially, IDS/IPS alerts are investigative leads, not proof of compromise.',
      ],
      diagram: {
        title: 'Diagram 5: IDS (Out-of-Band / Mirrored) vs. IPS (Inline Deployment)',
        caption:
          'IDS receives mirrored copies out-of-band to alert; IPS sits inline in the forwarding path and can drop configured threats.',
        svg: `<svg viewBox="0 0 760 190" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IDS vs IPS deployment">
  <rect width="760" height="190" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 5 · Passive IDS (SPAN/TAP) vs. Inline IPS</text>

  <!-- IDS -->
  <rect x="24" y="44" width="340" height="128" rx="8" fill="#111827" stroke="#38bdf8"/>
  <text x="40" y="66" fill="#7dd3fc" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Passive IDS (Out-of-Band)</text>
  <rect x="40" y="80" width="90" height="32" rx="6" fill="#1e293b"/>
  <text x="85" y="100" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="system-ui, sans-serif">Switch / TAP</text>
  <rect x="240" y="80" width="105" height="32" rx="6" fill="#1e293b"/>
  <text x="292" y="100" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="system-ui, sans-serif">Internal LAN</text>
  <line x1="130" y1="96" x2="238" y2="96" stroke="#34d399" stroke-width="2"/>
  <rect x="40" y="128" width="135" height="30" rx="6" fill="#172554" stroke="#38bdf8"/>
  <text x="107" y="147" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-family="system-ui, sans-serif">IDS Sensor → Alerts</text>
  <line x1="85" y1="112" x2="85" y2="128" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,3"/>

  <!-- IPS -->
  <rect x="396" y="44" width="340" height="128" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="412" y="66" fill="#fdba74" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Inline IPS (In-Path Prevention)</text>
  <rect x="412" y="88" width="76" height="34" rx="6" fill="#1e293b"/>
  <text x="450" y="109" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="system-ui, sans-serif">Edge</text>
  <rect x="518" y="84" width="106" height="42" rx="6" fill="#7c2d12" fill-opacity="0.55" stroke="#fb923c"/>
  <text x="571" y="103" text-anchor="middle" fill="#fdba74" font-size="10.5" font-weight="700" font-family="system-ui, sans-serif">Inline IPS</text>
  <text x="571" y="118" text-anchor="middle" fill="#cbd5e1" font-size="9" font-family="system-ui, sans-serif">Inspect &amp; Block</text>
  <rect x="652" y="88" width="68" height="34" rx="6" fill="#1e293b"/>
  <text x="686" y="109" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="system-ui, sans-serif">LAN</text>
  <line x1="488" y1="105" x2="516" y2="105" stroke="#fb923c" stroke-width="2"/>
  <line x1="624" y1="105" x2="650" y2="105" stroke="#34d399" stroke-width="2"/>
  <text x="412" y="152" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">FP = benign blocked/alerted · FN = attack missed</text>
</svg>`,
      },
    },
    {
      id: 'topic-5',
      badge: 'T5',
      title: 'VPNs and Secure Remote Access',
      subtitle: 'IPsec, TLS VPNs, WireGuard, full vs. split tunneling, and supporting controls',
      paragraphs: [
        'Virtual Private Networks (VPNs) create encrypted tunnels over untrusted networks. Three major protocol families are used in practice and are not interchangeable: IPsec (network-layer suite with IKEv2 key exchange and ESP encryption, common in enterprise site-to-site and remote access), TLS-based VPNs (operating over TLS TCP/UDP, firewall-friendly for remote users), and WireGuard (modern, minimal-codebase UDP tunnel using Curve25519/ChaCha20).',
        'In remote-access deployments, Full-Tunnel mode routes all client traffic (including general internet browsing) through the corporate VPN gateway for centralized inspection, whereas Split-Tunnel mode sends only corporate-subnet traffic through the tunnel and sends general internet traffic directly. Crucially, VPN encryption protects traffic across the tunnel—it does NOT guarantee endpoint health or application security. Organizations therefore pair VPNs with MFA, endpoint posture/EDR checks, least-privilege access, and monitoring.',
      ],
      diagrams: [
        {
          title: 'Diagram 6: Remote-Access VPN Architecture (Full vs. Split Tunnel)',
          caption:
            'Remote users authenticate (with MFA/posture checks) to a VPN gateway before reaching internal resources.',
          svg: `<svg viewBox="0 0 760 165" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Remote-access VPN architecture">
  <rect width="760" height="165" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 6 · Remote-Access VPN (IPsec / TLS VPN / WireGuard)</text>

  <rect x="24" y="50" width="150" height="68" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="99" y="76" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Remote Endpoint</text>
  <text x="99" y="96" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">MFA + Posture Check</text>

  <rect x="240" y="54" width="190" height="60" rx="8" fill="#172554" stroke="#38bdf8" stroke-dasharray="5,3"/>
  <text x="335" y="80" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Encrypted VPN Tunnel</text>
  <text x="335" y="98" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Full-Tunnel vs. Split-Tunnel</text>

  <rect x="496" y="50" width="110" height="68" rx="8" fill="#0f172a" stroke="#fb923c"/>
  <text x="551" y="80" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">VPN</text>
  <text x="551" y="96" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Gateway</text>

  <rect x="636" y="50" width="100" height="68" rx="8" fill="#064e3b" fill-opacity="0.45" stroke="#34d399"/>
  <text x="686" y="80" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Internal</text>
  <text x="686" y="96" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Apps</text>

  <line x1="174" y1="84" x2="238" y2="84" stroke="#22d3ee" stroke-width="2"/>
  <line x1="430" y1="84" x2="494" y2="84" stroke="#38bdf8" stroke-width="2"/>
  <line x1="606" y1="84" x2="634" y2="84" stroke="#34d399" stroke-width="2"/>

  <text x="24" y="146" fill="#94a3b8" font-size="10.5" font-family="system-ui, sans-serif">Tunnel encryption protects transit only—endpoint health &amp; least privilege remain essential.</text>
</svg>`,
        },
        {
          title: 'Diagram 7: Site-to-Site VPN Architecture',
          caption:
            'Site-to-site gateways (commonly IPsec or WireGuard) connect branch and HQ subnets transparently over the internet.',
          svg: `<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Site-to-site VPN architecture">
  <rect width="760" height="155" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 7 · Site-to-Site VPN Gateway Tunnel</text>

  <rect x="24" y="48" width="130" height="66" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="89" y="74" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="system-ui, sans-serif">HQ LAN</text>
  <text x="89" y="94" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="monospace">10.10.0.0/16</text>

  <rect x="176" y="48" width="100" height="66" rx="8" fill="#0f172a" stroke="#fb923c"/>
  <text x="226" y="84" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700" font-family="system-ui, sans-serif">HQ Gateway</text>

  <rect x="304" y="54" width="152" height="54" rx="8" fill="#172554" stroke="#38bdf8" stroke-dasharray="5,3"/>
  <text x="380" y="80" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Site-to-Site Tunnel</text>
  <text x="380" y="96" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="system-ui, sans-serif">Over Untrusted WAN</text>

  <rect x="484" y="48" width="100" height="66" rx="8" fill="#0f172a" stroke="#fb923c"/>
  <text x="534" y="84" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Branch GW</text>

  <rect x="606" y="48" width="130" height="66" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="671" y="74" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Branch LAN</text>
  <text x="671" y="94" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="monospace">10.20.0.0/16</text>

  <line x1="154" y1="81" x2="176" y2="81" stroke="#34d399" stroke-width="2"/>
  <line x1="276" y1="81" x2="304" y2="81" stroke="#38bdf8" stroke-width="2"/>
  <line x1="456" y1="81" x2="484" y2="81" stroke="#38bdf8" stroke-width="2"/>
  <line x1="584" y1="81" x2="606" y2="81" stroke="#34d399" stroke-width="2"/>
</svg>`,
        },
      ],
    },
    {
      id: 'topic-6',
      badge: 'T6',
      title: 'Network Security Monitoring & Defensive Scenarios',
      subtitle: 'SOC correlation workflow and safe local CLI socket/firewall inspection',
      paragraphs: [
        'In Network Security Monitoring (NSM), unusual ports, repeated connection attempts, and unexpected outbound connections are investigative indicators—not proof of compromise. A structured SOC workflow separates raw observations from indicators, forms hypotheses, and correlates network telemetry (firewall, IDS, DNS, proxy) with endpoint (EDR/process) and identity (IAM/VPN) logs before confirming a finding.',
        'When inspecting a local Linux lab host, remember that interface names vary across operating systems, `ss -tuln` lists listening TCP/UDP sockets while `-p` process details require appropriate privileges, and UFW commands should only be practiced in an isolated local lab. Never modify production firewall rules remotely without verifying SSH access rules first—changing SSH rules can lock out a remote administrator.',
      ],
      diagram: {
        title: 'Diagram 8: Network Security Monitoring & SOC Correlation Workflow',
        caption:
          'Correlate network, endpoint, and identity evidence to validate hypotheses before declaring an incident.',
        svg: `<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Network security monitoring and SOC correlation workflow">
  <rect width="760" height="155" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 8 · NSM &amp; Multi-Source SOC Correlation</text>

  <rect x="24" y="48" width="160" height="68" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="104" y="74" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Observations</text>
  <text x="104" y="94" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">FW/IDS/PCAP events</text>

  <rect x="208" y="48" width="160" height="68" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="288" y="74" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Indicators &amp; Hyp.</text>
  <text x="288" y="94" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Lead (not proof)</text>

  <rect x="392" y="48" width="168" height="68" rx="8" fill="#111827" stroke="#818cf8"/>
  <text x="476" y="74" text-anchor="middle" fill="#a5b4fc" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Correlate Sources</text>
  <text x="476" y="94" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Network + EDR + IAM</text>

  <rect x="584" y="48" width="152" height="68" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="660" y="74" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Confirmed Finding</text>
  <text x="660" y="94" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Actionable response</text>

  <line x1="184" y1="82" x2="206" y2="82" stroke="#22d3ee" stroke-width="2"/>
  <line x1="368" y1="82" x2="390" y2="82" stroke="#fb923c" stroke-width="2"/>
  <line x1="560" y1="82" x2="582" y2="82" stroke="#818cf8" stroke-width="2"/>
</svg>`,
      },
      codeBlocks: [
        {
          title: 'Local Lab Socket & Firewall Inspection (Illustrative)',
          code: `# 1. Inspect listening TCP/UDP sockets (use sudo -p for process names)
$ ss -tuln
$ sudo ss -tulnp

# 2. Local isolated lab ONLY — never run blindly on a remote production host!
# Changing SSH rules remotely can lock out administrators.
$ sudo ufw status numbered`,
        },
      ],
    },
  ],
  lab: {
    title: 'Guided Defensive Lab: Local Socket Auditing & Safe Rule-Order Verification',
    environment: 'Isolated local Linux/Windows lab VM ONLY (never production)',
    safetyNote:
      'Do NOT modify production firewall configurations. Changing SSH rules on a remote host can lock out administrators. Run UFW checks only inside an isolated local VM.',
    steps: [
      {
        step: 1,
        title: 'Audit local listening sockets and privilege visibility',
        command: 'ss -tuln && sudo ss -tulnp   # Windows: netstat -ano',
        explanation:
          'Observe which sockets listen on 127.0.0.1 vs. 0.0.0.0, and notice how -p requires elevated privileges to display process names.',
      },
      {
        step: 2,
        title: 'Inspect local lab firewall status without altering rules',
        command: 'sudo ufw status numbered   # Windows: netsh advfirewall show allprofiles',
        explanation:
          'Review numbered rule order and default incoming/outgoing policy. Verify whether an SSH allow rule exists before any deny rule.',
      },
      {
        step: 3,
        title: 'Trace a rule-shadowing scenario conceptually',
        command: '# Example: Rule 1 ALLOW TCP 22 from Any  vs.  Rule 2 DENY TCP 22 from 198.51.100.50',
        explanation:
          'In a first-match firewall, Rule 1 shadows Rule 2—traffic from 198.51.100.50 is still allowed. Specific DENY rules must precede broad ALLOW rules.',
      },
    ],
  },
  connections: [
    {
      title: 'Zero Trust & Defense-in-Depth (M01 L5)',
      description:
        'Network segmentation, stateful firewalls, MFA-backed VPNs, and continuous NSM directly operationalize Defense-in-Depth and Zero Trust.',
    },
    {
      title: 'Preparation for Module 03 (Linux for Hackers)',
      description:
        'Understanding local sockets (`ss -tulnp`), host firewalls (`ufw`/`iptables`), and SSH access prepares you for Linux administration and hardening.',
    },
  ],
  revisionNotes: [
    'Stateful firewalls track connection state; stateless filters evaluate packets without equivalent session tracking.',
    'In first-match firewalls, a broad allow rule above a specific deny rule shadows the deny rule.',
    'VLANs (L2) and subnets (L3) do not enforce security isolation alone—firewalls/ACLs are required; a DMZ is a security zone.',
    'IDS detects/alerts (often on mirrored traffic); inline IPS can drop/block configured threats.',
    'IPsec, TLS VPNs, and WireGuard are distinct protocols; VPN encryption protects transit, not endpoint health.',
    'Indicators (unusual ports, outbound spikes) require correlation with endpoint and identity logs before confirming findings.',
  ],
  glossary: [
    { term: 'Stateful Firewall', definition: 'Firewall maintaining a session state table (NEW, ESTABLISHED, RELATED) to validate flows.' },
    { term: 'Rule Shadowing', definition: 'Condition where an earlier broad rule in a first-match policy prevents a later specific rule from matching.' },
    { term: 'DMZ', definition: 'Perimeter security zone hosting public-facing services with strict firewall controls toward internal zones.' },
    { term: 'IDS vs. IPS', definition: 'IDS detects and alerts (often passive/mirrored); IPS sits inline and can block configured threats.' },
    { term: 'Full vs. Split Tunnel', definition: 'Full-tunnel sends all traffic through the VPN; split-tunnel sends only specific prefixes.' },
  ],
  exercises: [
    'Explain why placing `ALLOW TCP 443 from ANY` above `DENY TCP 443 from 203.0.113.10` fails to block 203.0.113.10 in a first-match firewall.',
    'Design a 3-zone architecture (Internet, DMZ, Internal/DB) and explain why a compromised DMZ web server still poses residual risk if DB ports are misconfigured.',
    'Compare a False Positive and a False Negative in an IDS/IPS deployment.',
  ],
  references: [
    { title: 'NIST SP 800-41 Rev. 1 — Guidelines on Firewalls and Firewall Policy', url: 'https://csrc.nist.gov/publications/detail/sp/800-41/rev-1/final' },
    { title: 'NIST SP 800-94 — Guide to Intrusion Detection and Prevention Systems (IDPS)', url: 'https://csrc.nist.gov/publications/detail/sp/800-94/final' },
    { title: 'NIST SP 800-77 Rev. 1 — Guide to IPsec VPNs', url: 'https://csrc.nist.gov/publications/detail/sp/800-77/rev-1/final' },
    { title: 'NIST SP 800-207 — Zero Trust Architecture', url: 'https://csrc.nist.gov/publications/detail/sp/800-207/final' },
  ],
};
