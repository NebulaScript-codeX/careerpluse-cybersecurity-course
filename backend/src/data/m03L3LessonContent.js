/**
 * Student-facing lesson content for Module 03, Lesson 03 (cs-m03-l03),
 * stored in MongoDB `Lesson` collection via seedDatabase.js and served via
 * GET /api/progress/lesson/:lessonId/content.
 * Contains ZERO answer keys or grading rubrics.
 */

export const M03_L3_LESSON_CONTENT = {
  lessonSlug: 'cs-m03-l03',
  lessonNumber: 3,
  title: 'Linux Networking & Bash Automation',
  estimatedTime: '75–100 min',
  difficulty: 'Beginner to Intermediate',
  xp: 150,
  prerequisites: [
    'M03 L1 & L2 — Linux OS, Filesystem, Streams, Users, Permissions & Sudo',
    'M02 — Computer Networking (IPv4/IPv6, CIDR, Routing, DNS, TCP/UDP)',
  ],
  objectives: [
    'Inspect Linux loopback (lo: 127.0.0.1 / ::1), physical, and virtual interfaces without assuming eth0 exists.',
    'Trace local-subnet vs. default-gateway routing decisions using ip route and ip route get.',
    'Troubleshoot connectivity systematically (Interface → Route → Neighbor/DNS → Service → Sockets) using ss, ping, traceroute, dig, getent, curl -I, and nc.',
    'Write safe Bash scripts using #!/usr/bin/env bash, consistent "$variable" quoting, positional parameters, command substitution, exit codes ($?), and stream redirection.',
    'Apply conditions, loops, functions, defensive log/health automation, and cron scheduling safely in a local VM.',
  ],
  slides: [
    {
      id: 1,
      eyebrow: 'Slide 01 · Linux Interfaces',
      title: 'Loopback, Physical & Virtual Interfaces',
      subtitle: 'Why interface names vary (enp0s3, ens33, eth0, wlan0) and modern ip commands.',
      badge: 'Module 03 · L03',
      narration:
        'Linux networking centers on interfaces: loopback (lo with 127.0.0.1 and ::1), physical NICs (enp0s3, ens33, wlan0—never assume eth0), and virtual bridges, VPNs, and veth pairs. Use ip link and ip addr.',
      keyPoints: [
        'lo: IPv4 127.0.0.1 and IPv6 ::1 are distinct loopback addresses',
        'Interface names vary by distribution and hardware',
        '/etc/resolv.conf may be managed by NetworkManager or systemd-resolved',
      ],
    },
    {
      id: 2,
      eyebrow: 'Slide 02 · Routing Decisions',
      title: 'Local-Subnet vs. Default-Gateway Delivery',
      subtitle: 'Worked example: 192.168.10.25/24 with gateway 192.168.10.1.',
      badge: 'Routing',
      narration:
        'A host at 192.168.10.25/24 delivers 192.168.10.80 directly on the local subnet, while 198.51.100.10 is outside 192.168.10.0/24 and normally uses the default gateway 192.168.10.1. Verify with ip route get.',
      keyPoints: [
        'ip route show displays the routing table',
        'ip route get <ip> shows the exact selected route',
        'ip neigh shows the local neighbor cache (not a network-wide ARP DB)',
      ],
    },
    {
      id: 3,
      eyebrow: 'Slide 03 · Troubleshooting',
      title: 'Systematic Network & Socket Inspection',
      subtitle: 'Interface → Route → Neighbor/DNS → Service → Listening Sockets.',
      badge: 'Troubleshooting',
      narration:
        'Distinguish connection refused from timeout, and remember a failed ping does not prove a host is offline. Use ss -tuln for listening sockets and sudo ss -tunap for process/PID details.',
      keyPoints: [
        'getent hosts localhost uses NSS (/etc/hosts); dig queries DNS',
        'ss -tuln lists listeners; ss -tunap adds PIDs (permission-dependent)',
        'A listening port is an investigation lead, not automatic malware',
      ],
    },
    {
      id: 4,
      eyebrow: 'Slide 04 · Bash Scripting',
      title: 'Shebang, Quoting, Parameters & Exit Codes',
      subtitle: 'Writing reliable scripts with #!/usr/bin/env bash and "$var".',
      badge: 'Bash Basics',
      narration:
        'Always quote variables ("$var") to prevent word splitting and globbing. Capture $? immediately because every subsequent command overwrites it. Understand set -u, set -e, and set -o pipefail.',
      keyPoints: [
        '$0, $1, $@, $# handle positional arguments',
        '$(command) captures output; $((...)) performs integer math',
        'stdin (0), stdout (1), stderr (2); > vs >> vs 2>&1',
      ],
    },
    {
      id: 5,
      eyebrow: 'Slide 05 · Control Flow',
      title: 'Conditions, Loops & Functions',
      subtitle: 'if/elif/else, case, for/while/until, and local variables.',
      badge: 'Control Flow',
      narration:
        'Use [[ -f "$file" ]] to validate files, while vs. until for loop conditions, and functions with local variables and explicit return codes. Distinguish a function’s stdout from its return/exit status.',
      keyPoints: [
        'Numeric: -eq, -gt · String: =, -z, -n · File: -f, -d, -e',
        'Validate positional arguments before running commands',
        'Never pass untrusted input to eval',
      ],
    },
    {
      id: 6,
      eyebrow: 'Slide 06 · Automation & Cron',
      title: 'Defensive Automation, Cron & Investigation',
      subtitle: 'Health reports, log monitors, cron syntax, and safe evidence triage.',
      badge: 'Automation',
      narration:
        'Cron schedules repetitive tasks (minute hour dom month dow command). Bash log-pattern matching supports triage, but is not a substitute for an EDR, IDS, or SIEM.',
      keyPoints: [
        'Failed logins alone do not prove compromise',
        'Correlate ss, auth logs, systemctl, and firewall context',
        'Validate exact paths before any lab cleanup',
      ],
    },
  ],
  topics: [
    {
      id: 'topic-1',
      badge: 'T1',
      title: 'Linux Networking Fundamentals',
      subtitle: 'Loopback, physical/virtual interfaces, routing tables, and DNS configuration',
      paragraphs: [
        'Linux represents network connectivity through interfaces: the loopback interface `lo` (IPv4 `127.0.0.1`, IPv6 `::1`), physical interfaces (`enp0s3`, `ens33`, `eth0`, `wlan0`—interface names vary by distribution and hardware, so never assume `eth0` exists), and virtual interfaces (Linux bridges, VPN tunnels like `tun0`/`wg0`, and `veth` pairs used by containers).',
        'Use `ip link` to inspect Layer 2 link state and MAC addresses, `ip addr` (or `ip addr show dev <interface>`) for IPv4/IPv6 CIDR addresses (static or DHCP), `hostname -I` for assigned addresses (which can return multiple IPs), and `cat /etc/resolv.conf` for DNS resolver configuration (often managed by NetworkManager or `systemd-resolved`).',
        'Worked Routing Example: Suppose a host has `192.168.10.25/24` and default gateway `192.168.10.1`. Traffic to `192.168.10.80` matches the connected `192.168.10.0/24` route and is delivered directly on the local subnet. Traffic to `198.51.100.10` falls outside `192.168.10.0/24` and normally uses the default gateway (`0.0.0.0/0 via 192.168.10.1`). Verify with `ip route show` and `ip route get 192.0.2.50`.',
      ],
      diagrams: [
        {
          title: 'Diagram 1: Linux Network Interfaces (Loopback, Physical & Virtual)',
          caption: 'Linux abstracts loopback (lo), physical NICs, and virtual bridges/VPNs/veth pairs uniformly.',
          svg: `<svg viewBox="0 0 760 145" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linux network interfaces">
  <rect width="760" height="145" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 1 · Linux Network Interface Types</text>
  <rect x="24" y="44" width="225" height="80" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="136" y="68" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="700" font-family="monospace">lo (Loopback)</text>
  <text x="136" y="90" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">127.0.0.1 · ::1</text>
  <rect x="268" y="44" width="225" height="80" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="380" y="68" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700" font-family="monospace">Physical NICs</text>
  <text x="380" y="90" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">enp0s3 · ens33 · wlan0</text>
  <rect x="512" y="44" width="224" height="80" rx="8" fill="#111827" stroke="#a855f7"/>
  <text x="624" y="68" text-anchor="middle" fill="#d8b4fe" font-size="12" font-weight="700" font-family="monospace">Virtual Interfaces</text>
  <text x="624" y="90" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">bridges · tun/wg · veth</text>
</svg>`,
        },
        {
          title: 'Diagram 2: Local-Subnet vs. Default-Gateway Routing Decision',
          caption: 'Host 192.168.10.25/24 delivers 192.168.10.80 locally and sends 198.51.100.10 via gateway 192.168.10.1.',
          svg: `<svg viewBox="0 0 760 145" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Local subnet vs default gateway decision">
  <rect width="760" height="145" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 2 · Routing Table Decision (192.168.10.25/24)</text>
  <rect x="24" y="46" width="175" height="72" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="111" y="74" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="monospace">Host .10.25/24</text>
  <text x="111" y="96" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">ip route get</text>
  <rect x="275" y="38" width="210" height="40" rx="8" fill="#064e3b" fill-opacity="0.45" stroke="#34d399"/>
  <text x="380" y="62" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-family="monospace">192.168.10.80 → Local Link</text>
  <rect x="275" y="88" width="210" height="40" rx="8" fill="#7c2d12" fill-opacity="0.45" stroke="#fb923c"/>
  <text x="380" y="112" text-anchor="middle" fill="#fdba74" font-size="10.5" font-family="monospace">198.51.100.10 → GW .10.1</text>
  <rect x="540" y="88" width="196" height="40" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="638" y="112" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">External Networks</text>
  <line x1="199" y1="70" x2="273" y2="58" stroke="#34d399" stroke-width="2"/>
  <line x1="199" y1="92" x2="273" y2="108" stroke="#fb923c" stroke-width="2"/>
  <line x1="485" y1="108" x2="538" y2="108" stroke="#fb923c" stroke-width="2"/>
</svg>`,
        },
      ],
    },
    {
      id: 'topic-2',
      badge: 'T2',
      title: 'Network Troubleshooting & Service Inspection',
      subtitle: 'Interface → Route → Neighbor/DNS → Service → Sockets',
      paragraphs: [
        'Follow a structured troubleshooting sequence: (1) Interface & IP (`ip addr`), (2) Route & Gateway (`ip route`), (3) Neighbor cache (`ip neigh show`—which shows local-link neighbors, not a network-wide ARP database), (4) Name resolution (`getent hosts localhost` for NSS/`/etc/hosts` vs. `dig +short example.org A` / `nslookup` for DNS), (5) Reachability & path (`ping -c 2`, `traceroute -n -m 4`—may not be installed by default—or `tracepath`, noting ICMP can be filtered), and (6) Services & sockets (`curl -I --max-time 5`, `nc -zv 127.0.0.1 22`, `ss -tuln`, `sudo ss -tunap`).',
        'Key distinctions: a timeout (no reply) differs from connection refused (active RST); a failed `ping` does not prove a host is offline; `ss -tuln` shows `LISTEN` sockets while `ss -tunap` adds `ESTAB` flows and PIDs (subject to OS permissions); and a listening port is not automatically malicious.',
      ],
      diagrams: [
        {
          title: 'Diagram 3: Systematic Network Troubleshooting Flow',
          caption: 'Isolate failures layer by layer from local interface up to application sockets.',
          svg: `<svg viewBox="0 0 760 125" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Network troubleshooting flow">
  <rect width="760" height="125" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 3 · Troubleshooting Sequence</text>
  <rect x="24" y="44" width="130" height="56" rx="8" fill="#111827" stroke="#22d3ee"/><text x="89" y="76" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700">1. Interface/IP</text>
  <rect x="170" y="44" width="130" height="56" rx="8" fill="#111827" stroke="#38bdf8"/><text x="235" y="76" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">2. Route/GW</text>
  <rect x="316" y="44" width="130" height="56" rx="8" fill="#111827" stroke="#a855f7"/><text x="381" y="76" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="700">3. Neigh/DNS</text>
  <rect x="462" y="44" width="130" height="56" rx="8" fill="#111827" stroke="#fb923c"/><text x="527" y="76" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700">4. Service/Port</text>
  <rect x="608" y="44" width="128" height="56" rx="8" fill="#111827" stroke="#34d399"/><text x="672" y="76" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">5. ss Sockets</text>
</svg>`,
        },
        {
          title: 'Diagram 4: NSS Local Resolution vs. DNS Lookup',
          caption: 'getent consults /etc/hosts + NSSwitch, whereas dig queries DNS directly.',
          svg: `<svg viewBox="0 0 760 125" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DNS lookup and resolution">
  <rect width="760" height="125" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 4 · System Name Resolution (getent) vs. DNS Query (dig)</text>
  <rect x="24" y="44" width="340" height="58" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="194" y="68" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="monospace">getent hosts localhost</text>
  <text x="194" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10">Uses NSS (/etc/hosts → DNS per nsswitch.conf)</text>
  <rect x="396" y="44" width="340" height="58" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="566" y="68" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="monospace">dig +short example.org A</text>
  <text x="566" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10">Direct DNS query to /etc/resolv.conf nameserver</text>
</svg>`,
        },
        {
          title: 'Diagram 5: Listening (LISTEN) vs. Established (ESTAB) Sockets',
          caption: 'ss -tuln shows listening endpoints; ss -tunap adds active ESTAB connections and PIDs.',
          svg: `<svg viewBox="0 0 760 125" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Listening vs established socket states">
  <rect width="760" height="125" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 5 · Socket States: LISTEN vs. ESTAB</text>
  <rect x="24" y="44" width="340" height="58" rx="8" fill="#111827" stroke="#38bdf8"/>
  <text x="194" y="68" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700" font-family="monospace">LISTEN (ss -tuln)</text>
  <text x="194" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10">Bound port awaiting inbound connections</text>
  <rect x="396" y="44" width="340" height="58" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="566" y="68" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="700" font-family="monospace">ESTAB (sudo ss -tunap)</text>
  <text x="566" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10">Active 5-tuple session + PID (privilege-dependent)</text>
</svg>`,
        },
      ],
    },
    {
      id: 'topic-3',
      badge: 'T3',
      title: 'Bash Scripting Fundamentals',
      subtitle: 'Shebang, quoting, positional parameters, exit codes ($?), and streams',
      paragraphs: [
        'Defenders automate repetitive host checks with Bash scripts starting with `#!/usr/bin/env bash`. Run scripts via `bash script.sh` or `chmod +x script.sh && ./script.sh`. Always quote variables (`"$var"`) to prevent word splitting and wildcard expansion. Use `echo`/`printf` for output, `read` for input, `$0`/`$1`/`$2`/`$@`/`$#` for positional parameters, `$PATH` for environment lookup, `$(command)` for command substitution, and `$((...))` for integer arithmetic.',
        'Every command returns an exit status (`$?`, `0` = success, non-zero = failure). Because `$?` is overwritten by every subsequent command, capture it immediately (`rc=$?`) when you need to preserve it. Understand `set -u` (fail on unset variables), `set -e` (exit on simple command errors—does not catch every failure reliably, e.g. inside `if` conditions), and `set -o pipefail` (propagate pipeline failures).',
      ],
      diagram: {
        title: 'Diagram 6: Bash Script Execution & I/O Lifecycle',
        caption: 'Scripts read args/stdin, emit stdout/stderr, and return exit status $?.',
        svg: `<svg viewBox="0 0 760 125" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bash script execution and IO lifecycle">
  <rect width="760" height="125" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 6 · Bash Execution, Streams &amp; Exit Status ($?)</text>
  <rect x="24" y="44" width="215" height="58" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="131" y="68" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700" font-family="monospace">Args ($1, $@) + stdin (0)</text>
  <rect x="272" y="44" width="215" height="58" rx="8" fill="#111827" stroke="#38bdf8"/>
  <text x="379" y="68" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700" font-family="monospace">#!/usr/bin/env bash</text>
  <text x="379" y="88" text-anchor="middle" fill="#94a3b8" font-size="10">"$var" · $(cmd) · $((math))</text>
  <rect x="520" y="44" width="216" height="58" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="628" y="68" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="monospace">stdout (1) · stderr (2) · $?</text>
</svg>`,
      },
      codeBlocks: [
        {
          title: 'Capturing Exit Status Reliably in Bash',
          code: `#!/usr/bin/env bash
set -u

check_ping() {
  local h="\${1:-}"
  [[ -n "$h" ]] || return 2
  ping -c 1 -W 1 "$h" >/dev/null 2>&1
}

if check_ping "127.0.0.1"; then
  rc=$?
  echo "Ping OK (rc=$rc)"
else
  rc=$?
  echo "Ping fail (rc=$rc)"
fi`,
        },
      ],
    },
    {
      id: 'topic-4',
      badge: 'T4',
      title: 'Conditions, Loops & Functions',
      subtitle: 'if/elif/else, case, file/string/numeric tests, for/while/until, and local functions',
      paragraphs: [
        'Use `if`/`elif`/`else`/`fi` and `case` for branching. Common tests: numeric (`-eq`, `-gt`), string (`=`, `-z`, `-n`), and files (`-f` regular file, `-d` directory, `-e` exists). Use `for`, `while` (runs while true), and `until` (runs until true), with `break` and `continue`.',
        'Functions encapsulate reusable checks with `local` variables and explicit `return` codes. Remember: a function’s `stdout` (text printed) is separate from its `return` exit status (`0`–`255`). Never pass untrusted input to `eval`.',
      ],
      diagram: {
        title: 'Diagram 7: Conditions, Loops & Function Control Flow',
        caption: 'Validate inputs with [[ -f "$f" ]], loop safely, and return explicit exit codes.',
        svg: `<svg viewBox="0 0 760 125" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Conditions loops and function control flow">
  <rect width="760" height="125" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 7 · Bash Control Flow &amp; Input Validation</text>
  <rect x="24" y="44" width="225" height="58" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="136" y="70" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700" font-family="monospace">if [[ -f "$f" ]]; then</text>
  <rect x="268" y="44" width="225" height="58" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="380" y="70" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700" font-family="monospace">for / while / until</text>
  <rect x="512" y="44" width="224" height="58" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="624" y="70" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="monospace">local var · return rc</text>
</svg>`,
      },
    },
    {
      id: 'topic-5',
      badge: 'T5',
      title: 'Defensive Automation, Cron & Investigation Scenarios',
      subtitle: 'Cron syntax, health/log scripts, and evidence-based SOC triage',
      paragraphs: [
        'Cron schedules recurring jobs using `minute hour day-of-month month day-of-week command` (manage with `crontab -l` / `crontab -e`). Combine `date`, `uptime`, `free -h`, `df -h`, `systemctl is-active` (remembering service names vary, e.g., `ssh` vs. `sshd`), `journalctl`, `grep`, `awk`, `sort`, `uniq -c`, `wc`, `cut`, and `tee` for host health and log summaries.',
        'Security interpretation: unexpected listening ports (`ss -tuln`), repeated failed logins (`grep` + `sort | uniq -c`), and unusual outbound flows are investigation leads—not proof of compromise. Bash pattern matching is not equivalent to an EDR, IDS, or SIEM; always correlate logs, process PIDs, and firewall context.',
      ],
      diagram: {
        title: 'Diagram 8: Automated Defensive Monitoring Workflow',
        caption: 'Collect timestamped host/network/log telemetry into restricted local storage and correlate.',
        svg: `<svg viewBox="0 0 760 125" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Automated defensive monitoring workflow">
  <rect width="760" height="125" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 8 · Defensive Automation &amp; Cron Pipeline</text>
  <rect x="24" y="44" width="165" height="58" rx="8" fill="#111827" stroke="#22d3ee"/><text x="106" y="76" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700">Cron Schedule</text>
  <rect x="206" y="44" width="165" height="58" rx="8" fill="#111827" stroke="#38bdf8"/><text x="288" y="76" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Health &amp; Sockets</text>
  <rect x="388" y="44" width="165" height="58" rx="8" fill="#111827" stroke="#fb923c"/><text x="470" y="76" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700">Log Filter/Count</text>
  <rect x="570" y="44" width="166" height="58" rx="8" fill="#111827" stroke="#34d399"/><text x="653" y="76" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">Correlate Leads</text>
</svg>`,
      },
    },
  ],
  lab: {
    title: 'Guided Lab (14 Steps): Linux Networking, Bash Scripting & Cron',
    environment: 'Own Linux system or authorized local VM only',
    safetyNote: 'Never scan public IPs or unauthorized systems. Validate exact lab paths (~/m03_l03_lab) before cleanup.',
    steps: [
      { step: 1, title: 'Inspect interfaces', command: 'ip link', explanation: 'Identify actual interface names (e.g., lo, enp0s3, ens33) without assuming eth0.' },
      { step: 2, title: 'Inspect IP addresses', command: 'ip addr', explanation: 'Note IPv4/IPv6 CIDR addresses on lo and your primary NIC.' },
      { step: 3, title: 'Review local addresses', command: 'hostname -I', explanation: 'Observe space-separated host IP addresses (may contain multiple IPs).' },
      { step: 4, title: 'Inspect routes', command: 'ip route', explanation: 'Identify the default gateway and connected local subnet route.' },
      { step: 5, title: 'Inspect neighbor table', command: 'ip neigh', explanation: 'View cached local-link neighbors (not a network-wide ARP database).' },
      { step: 6, title: 'Test loopback', command: 'ping -c 2 127.0.0.1', explanation: 'Verify local IPv4 loopback stack health.' },
      { step: 7, title: 'Local name resolution check', command: 'getent hosts localhost', explanation: 'Uses NSS (/etc/hosts) rather than querying external DNS like dig localhost.' },
      { step: 8, title: 'Inspect listening sockets', command: 'ss -tuln', explanation: 'List listening TCP/UDP ports without requiring elevated privileges.' },
      { step: 9, title: 'Create lab workspace', command: 'mkdir -p ~/m03_l03_lab && cd ~/m03_l03_lab', explanation: 'Isolate all lab scripts and outputs in ~/m03_l03_lab.' },
      { step: 10, title: 'Write a safe Bash script', command: 'printf \'#!/usr/bin/env bash\\nset -u\\nfor f in "$@"; do [[ -f "$f" ]] && echo "Found: $f"; done\\n\' > check.sh && chmod +x check.sh', explanation: 'Practice shebang, quoting "$f", and [[ -f "$f" ]].' },
      { step: 11, title: 'Generate local system-health report', command: '{ date -u; hostname; uptime; ss -tuln; free -h; df -h; } > health_report.txt', explanation: 'Collect timestamped host and socket state into a local file.' },
      { step: 12, title: 'Analyze sample auth log', command: 'printf "Failed password for invalid user admin\\nFailed password for root\\n" > sample.log && grep -i "failed" sample.log | sort | uniq -c', explanation: 'Count repeated failed authentication patterns.' },
      { step: 13, title: 'Test harmless cron entry', command: '(crontab -l 2>/dev/null; echo "*/5 * * * * date >> ~/m03_l03_lab/cron_test.log") | crontab - && crontab -l', explanation: 'Verify the scheduled entry appears in crontab -l.' },
      { step: 14, title: 'Safe cleanup', command: 'crontab -l | grep -v "m03_l03_lab/cron_test.log" | crontab - && rm -rf ~/m03_l03_lab', explanation: 'Remove ONLY the test cron entry and ~/m03_l03_lab.' },
    ],
  },
  connections: [
    { title: 'SOC Host & Network Correlation', description: 'Combining ss -tuln, ip route, and auth log summaries prepares you for Linux incident triage.' },
  ],
  revisionNotes: [
    'Interface names vary (enp0s3, ens33, wlan0); lo uses 127.0.0.1 and ::1.',
    'ip route get <ip> shows the exact route; ip neigh shows local neighbors only.',
    'getent hosts localhost uses NSS; dig queries DNS; ss -tunap PIDs depend on privileges.',
    'Quote Bash variables ("$var"), capture $? immediately, and distinguish stdout from return codes.',
    'Cron format: minute hour day-of-month month day-of-week command.',
  ],
  glossary: [
    { term: 'Loopback (lo)', definition: 'Virtual local interface (127.0.0.1 / ::1) for host-internal communication.' },
    { term: 'Default Gateway', definition: 'Router next hop used for destinations outside local subnet routes.' },
    { term: 'DHCP', definition: 'Dynamic Host Configuration Protocol assigning IP, mask, gateway, and DNS.' },
    { term: 'Neighbor Table', definition: 'Kernel cache (ip neigh) mapping local-link IPs to MAC addresses.' },
    { term: 'Routing Table', definition: 'Kernel table (ip route) governing packet forwarding by longest-prefix match.' },
    { term: 'Socket / Ephemeral Port', definition: 'Transport endpoint (IP:port) and OS-assigned client source port.' },
    { term: 'Shebang', definition: '#!/usr/bin/env bash line specifying the script interpreter.' },
    { term: 'Quoting & Wildcard', definition: '"$var" prevents splitting; * and ? match filename patterns.' },
    { term: 'Positional Parameter', definition: 'Script/function arguments $0, $1, $2, $@, $#.' },
    { term: 'Command Substitution', definition: '$(command) captures command stdout into a string/variable.' },
    { term: 'Exit Code ($?)', definition: 'Numeric status (0=success, non-zero=failure) of the most recent command.' },
    { term: 'stdin / stdout / stderr', definition: 'Standard streams FD 0 (input), FD 1 (output), FD 2 (errors).' },
    { term: 'Pipe & Redirection', definition: '| connects stdout→stdin; >, >>, 2>, 2>&1 redirect streams.' },
    { term: 'systemctl & Cron', definition: 'Service manager (ssh/sshd varies) and time-based job scheduler (crontab).' },
  ],
  exercises: [
    'Run and interpret `ip route get 127.0.0.1`.',
    'Write a loop using `[[ -f "$f" ]]` to check files safely.',
    'Count unique lines using `sort | uniq -c`.',
    'Explain limitations of `ping` and write a daily `03:30` cron expression (`30 3 * * *`).',
  ],
  references: [
    { title: 'GNU Bash Reference Manual', url: 'https://www.gnu.org/software/bash/manual/' },
    { title: 'Linux man-pages: ip(8), ip-route(8), ss(8), ping(8), crontab(5), journalctl(1)', url: 'https://www.kernel.org/doc/man-pages/' },
    { title: 'systemd Documentation', url: 'https://systemd.io/' },
    { title: 'Linux Kernel Networking Documentation', url: 'https://docs.kernel.org/networking/' },
    { title: 'NIST SP 800-92 — Guide to Computer Security Log Management', url: 'https://csrc.nist.gov/publications/detail/sp/800-92/final' },
  ],
};
