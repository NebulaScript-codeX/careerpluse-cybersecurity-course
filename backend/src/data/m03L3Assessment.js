/**
 * Backend-only assessment definition and grading key for Module 03, Lesson 03.
 * 14 questions totaling exactly 100 points. Pass mark: 60%.
 * NEVER expose `correct`, `correctOrder`, `rubric`, or `explanation`
 * in pre-submission API responses or frontend bundles.
 */

export const M03_L3_ASSESSMENT = {
  lessonId: 'cs-m03-l03',
  courseId: 'cybersecurity',
  moduleId: '03',
  lessonNumber: 3,
  prerequisiteLessonIds: ['cs-m03-l02'],
  title: 'Module 03 · Lesson 03 Assessment: Linux Networking & Bash Automation',
  sourceStatus: 'proposed',
  passPercent: 60,
  totalPoints: 100,
  xpReward: 150,
  minutesSpent: 90,
  questions: [
    // Q1 — 5 Marks (MCQ — Linux Network Interfaces)
    {
      id: 'cs-m03-l03-q1',
      type: 'mcq',
      points: 5,
      prompt: 'Which interface and IPv4 address represent the standard Linux local loopback interface?',
      options: [
        { id: 'a', label: 'lo with 127.0.0.1' },
        { id: 'b', label: 'eth0 with 192.168.1.1' },
        { id: 'c', label: 'tun0 with 0.0.0.0' },
        { id: 'd', label: 'wlan0 with 169.254.0.1' },
      ],
      correct: 'a',
      explanation: 'lo is the loopback interface (127.0.0.1 for IPv4, ::1 for IPv6).',
    },
    // Q2 — 5 Marks (MCQ — Bash Exit Codes)
    {
      id: 'cs-m03-l03-q2',
      type: 'mcq',
      points: 5,
      prompt: 'What does `$?` represent in Bash?',
      options: [
        { id: 'a', label: 'The PID of the current shell' },
        { id: 'b', label: 'The exit status of the most recently executed command' },
        { id: 'c', label: 'The total number of positional arguments' },
        { id: 'd', label: 'The path to /etc/resolv.conf' },
      ],
      correct: 'b',
      explanation: '$? holds the exit status of the most recent command (0 = success, non-zero = failure).',
    },
    // Q3 — 6 Marks (Diagram Interpretation — Routing)
    {
      id: 'cs-m03-l03-q3',
      type: 'mcq',
      points: 6,
      prompt: 'In Diagram 2 (host 192.168.10.25/24, gateway 192.168.10.1), how are destinations `192.168.10.80` and `198.51.100.10` routed?',
      options: [
        { id: 'a', label: 'Both are sent through the default gateway 192.168.10.1' },
        { id: 'b', label: '192.168.10.80 is delivered on the local subnet 192.168.10.0/24; 198.51.100.10 uses the default gateway 192.168.10.1' },
        { id: 'c', label: '198.51.100.10 is delivered on the local subnet; 192.168.10.80 uses the gateway' },
        { id: 'd', label: 'Both are routed to loopback 127.0.0.1' },
      ],
      correct: 'b',
      explanation: '192.168.10.80 is in 192.168.10.0/24 (local link), while 198.51.100.10 is off-subnet and uses the default gateway.',
    },
    // Q4 — 6 Marks (Matching — Networking Commands)
    {
      id: 'cs-m03-l03-q4',
      type: 'match',
      points: 6,
      prompt: 'Match each Linux networking command to its primary output.',
      pairs: [
        { id: 'p1', left: 'ss -tuln', correctRight: 'Listening TCP and UDP sockets' },
        { id: 'p2', left: 'ip neigh', correctRight: 'Local-link neighbor / ARP cache table' },
        { id: 'p3', left: 'dig +short example.org A', correctRight: 'DNS A record lookup' },
        { id: 'p4', left: 'ip route get 192.0.2.50', correctRight: 'Selected route and next hop for a destination' },
      ],
      rightOptions: [
        'Listening TCP and UDP sockets',
        'Local-link neighbor / ARP cache table',
        'DNS A record lookup',
        'Selected route and next hop for a destination',
      ],
      explanation: 'ss -tuln lists listeners, ip neigh shows local neighbors, dig queries DNS, and ip route get shows the selected route.',
    },
    // Q5 — 6 Marks (Ordering — Connectivity Troubleshooting)
    {
      id: 'cs-m03-l03-q5',
      type: 'order',
      points: 6,
      prompt: 'Order the systematic Linux connectivity troubleshooting sequence from first (1) to last (4).',
      items: [
        { id: 's1', label: 'Verify interface link and IP configuration (ip link, ip addr)' },
        { id: 's2', label: 'Check routing table and default gateway (ip route)' },
        { id: 's3', label: 'Verify DNS / name resolution (getent, dig)' },
        { id: 's4', label: 'Test service reachability and listening sockets (nc, curl -I, ss -tuln)' },
      ],
      correctOrder: ['s1', 's2', 's3', 's4'],
      explanation: 'Troubleshoot bottom-up: Interface/IP → Route/Gateway → DNS → Service/Sockets.',
    },
    // Q6 — 8 Marks (Classification — Bash Operators & Redirection)
    {
      id: 'cs-m03-l03-q6',
      type: 'match',
      points: 8,
      prompt: 'Match each Bash operator to its exact behavior.',
      pairs: [
        { id: 'p1', left: '|', correctRight: 'Connects stdout of command1 to stdin of command2' },
        { id: 'p2', left: '>>', correctRight: 'Appends stdout to a file without overwriting' },
        { id: 'p3', left: '2>', correctRight: 'Redirects stderr (file descriptor 2)' },
        { id: 'p4', left: '$(command)', correctRight: 'Command substitution capturing stdout' },
      ],
      rightOptions: [
        'Connects stdout of command1 to stdin of command2',
        'Appends stdout to a file without overwriting',
        'Redirects stderr (file descriptor 2)',
        'Command substitution capturing stdout',
      ],
      explanation: '| pipes stdout→stdin, >> appends stdout, 2> redirects stderr, and $(command) performs command substitution.',
    },
    // Q7 — 8 Marks (Network Configuration Analysis)
    {
      id: 'cs-m03-l03-q7',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt: 'A host has `10.0.5.14/24`, gateway `10.0.5.1`, and `/etc/resolv.conf`. Explain how it routes to `10.0.5.20` vs. `192.0.2.10`, and what `/etc/resolv.conf` provides.',
      rubric: {
        requiredConceptGroups: [
          ['10.0.5.20', 'local', 'subnet'],
          ['192.0.2.10', 'gateway', '10.0.5.1'],
          ['resolv.conf', 'dns', 'nameserver'],
        ],
        minGroupsMatched: 3,
      },
      explanation: '10.0.5.20 is local to 10.0.5.0/24; 192.0.2.10 routes via 10.0.5.1; /etc/resolv.conf configures DNS nameservers.',
    },
    // Q8 — 8 Marks (Listening Port Investigation)
    {
      id: 'cs-m03-l03-q8',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt: '`ss -tuln` shows a listener on `0.0.0.0:9443`. Explain how to identify the owning process/PID, check authorization, and why this alone does not prove malware.',
      rubric: {
        requiredConceptGroups: [
          ['ss -tunap', 'ss -tulnp', 'pid', 'sudo'],
          ['0.0.0.0', 'all interfaces', 'authorized', 'systemctl'],
          ['lead', 'not', 'malware', 'prove'],
        ],
        minGroupsMatched: 3,
      },
      explanation: 'Use sudo ss -tunap/tulnp to identify PID/process, verify service authorization, and treat it as a lead rather than automatic malware.',
    },
    // Q9 — 7 Marks (Bash Script Output Analysis)
    {
      id: 'cs-m03-l03-q9',
      type: 'short_answer',
      points: 7,
      minLength: 35,
      prompt: 'Explain the exit status (`$?`) of `grep -c "Failed" file.log` when: (1) matches are found, (2) zero matches are found, and (3) `file.log` is missing.',
      rubric: {
        requiredConceptGroups: [
          ['0', 'match'],
          ['1', 'no match', 'zero'],
          ['2', 'missing', 'error'],
        ],
        minGroupsMatched: 3,
      },
      explanation: 'grep returns 0 on match, 1 on no match, and 2 on file/syntax error.',
    },
    // Q10 — 8 Marks (Conditional & Loop Logic)
    {
      id: 'cs-m03-l03-q10',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt: 'Write a safe Bash `for` loop checking `[[ -f "$f" ]]` over `"$@"`, and explain why quoting `"$f"` matters.',
      rubric: {
        requiredConceptGroups: [
          ['for', 'in', '"$@"'],
          ['[[ -f "$f" ]]', '-f'],
          ['word splitting', 'spaces', 'glob', 'quote'],
        ],
        minGroupsMatched: 2,
      },
      explanation: 'Loop over "$@" with [[ -f "$f" ]]; quoting prevents word splitting on spaces and unintended glob expansion.',
    },
    // Q11 — 8 Marks (Defensive Log Analysis)
    {
      id: 'cs-m03-l03-q11',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt: 'You count 400 repeated failed SSH logins using `grep` + `sort | uniq -c`. Explain what this evidence shows, what it does NOT prove, and what to correlate next.',
      rubric: {
        requiredConceptGroups: [
          ['failed', 'attempts', 'not prove', 'compromise'],
          ['accepted', 'success', 'correlate', 'account', 'firewall'],
        ],
        minGroupsMatched: 2,
      },
      explanation: 'Failed logins show brute-force/probing attempts, not compromise; correlate with Accepted logins, account state, and firewall logs.',
    },
    // Q12 — 7 Marks (Automation Script Design)
    {
      id: 'cs-m03-l03-q12',
      type: 'short_answer',
      points: 7,
      minLength: 40,
      prompt: 'Outline a safe Bash health-report script (timestamp, error handling, restricted output) and write a cron expression to run it daily at 03:30.',
      rubric: {
        requiredConceptGroups: [
          ['date', 'timestamp', 'set -u', 'chmod'],
          ['30 3 * * *'],
        ],
        minGroupsMatched: 2,
      },
      explanation: 'Include UTC date, set -u/error checks, restricted output dir, and cron `30 3 * * *`.',
    },
    // Q13 — 8 Marks (Troubleshooting Scenario)
    {
      id: 'cs-m03-l03-q13',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt: '`ping -c 2 192.0.2.10` succeeds, but `curl -I https://example.org` fails with name resolution error. Diagnose the failing layer and name two commands to inspect it.',
      rubric: {
        requiredConceptGroups: [
          ['dns', 'name resolution', 'layer'],
          ['/etc/resolv.conf', 'dig', 'nslookup', 'getent'],
        ],
        minGroupsMatched: 2,
      },
      explanation: 'IP/routing works; DNS resolution is failing. Inspect /etc/resolv.conf and test with dig/nslookup/getent.',
    },
    // Q14 — 10 Marks (Integrated Linux Network Security Investigation)
    {
      id: 'cs-m03-l03-q14',
      type: 'short_answer',
      points: 10,
      minLength: 50,
      prompt: 'Integrated Scenario: A Linux host shows repeated failed SSH logins and an unexpected outbound `ESTAB` connection on port 4444. Outline a safe investigation using `ss -tunap`, `ps`/`/proc`, auth logs, and correlation before concluding compromise.',
      rubric: {
        requiredConceptGroups: [
          ['ss -tunap', 'pid', '4444'],
          ['ps', '/proc', 'exe', 'cmdline'],
          ['auth.log', 'secure', 'journalctl'],
          ['correlate', 'not proof', 'lead'],
        ],
        minGroupsMatched: 3,
      },
      explanation: 'Identify the PID via sudo ss -tunap, inspect /proc/<pid>/exe and parent process, correlate auth/journalctl logs, and validate before concluding compromise.',
    },
  ],
};
