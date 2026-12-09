import { CtfChallenge } from '../../backend/src/models/CtfChallenge.js';

export const ctfChallengesSeed = [
  {
    challengeId: 'CTF-WEB-01',
    title: 'Hidden Admin Cookie',
    category: 'Web Exploitation',
    difficulty: 'Easy',
    description: 'An internal web portal sets a Base64-encoded session cookie for debugging.',
    instructions: 'Download http_response.txt and decode the Base64 token to reveal the flag.',
    points: 100,
    xpReward: 120,
    flagFormat: 'CP{...}',
    caseSensitive: true,
    hints: [
      { hintId: 'H1', text: 'Look at the Set-Cookie header value.', penaltyPoints: 10 },
      { hintId: 'H2', text: 'Decode Q1B7dzNiX2MwMGsxM19kM2MwZDNkfQ== from Base64.', penaltyPoints: 20 },
    ],
    files: [
      {
        fileName: 'http_response.txt',
        description: 'Captured HTTP response headers from staging portal',
        content: 'HTTP/1.1 200 OK\nServer: nginx/1.24\nSet-Cookie: debug_token=Q1B7dzNiX2MwMGsxM19kM2MwZDNkfQ==; Path=/\nContent-Type: text/html\n',
      },
    ],
    flag: 'CP{w3b_c00k13_d3c0d3d}',
  },
  {
    challengeId: 'CTF-CRY-01',
    title: 'Layered Cipher',
    category: 'Cryptography',
    difficulty: 'Easy',
    description: 'An intercepted message was encoded in Hexadecimal.',
    instructions: 'Convert the hex string in cipher.txt to ASCII to recover the flag.',
    points: 100,
    xpReward: 120,
    flagFormat: 'CP{...}',
    caseSensitive: true,
    hints: [
      { hintId: 'H1', text: 'Each pair of hex digits represents one ASCII character (43 50 = CP).', penaltyPoints: 10 },
    ],
    files: [
      {
        fileName: 'cipher.txt',
        description: 'Hex-encoded secret message',
        content: '43507b6833785f6433633064335f6d34737433727d',
      },
    ],
    flag: 'CP{h3x_d3c0d3_m4st3r}',
  },
  {
    challengeId: 'CTF-FOR-01',
    title: 'Suspicious DNS Exfiltration',
    category: 'Digital Forensics',
    difficulty: 'Medium',
    description: 'A compromised host exfiltrated a secret via DNS subdomain queries.',
    instructions: 'Inspect dns_queries.log and combine the Base64 chunks in order.',
    points: 150,
    xpReward: 180,
    flagFormat: 'CP{...}',
    caseSensitive: true,
    hints: [
      { hintId: 'H1', text: 'Filter for queries to *.exfil.corp.local and decode the subdomain.', penaltyPoints: 15 },
    ],
    files: [
      {
        fileName: 'dns_queries.log',
        description: 'DNS resolver query log excerpt',
        content:
          '2026-03-10T01:00:01Z QUERY A www.google.com\n' +
          '2026-03-10T01:00:04Z QUERY TXT Q1B7ZG5zX2V4ZjFsX2YwdW5kfQ==.exfil.corp.local\n' +
          '2026-03-10T01:00:09Z QUERY A github.com\n',
      },
    ],
    flag: 'CP{dns_exf1l_f0und}',
  },
  {
    challengeId: 'CTF-REV-01',
    title: 'Strings in the Binary',
    category: 'Reverse Engineering',
    difficulty: 'Medium',
    description: 'A compiled binary checks a hardcoded license key.',
    instructions: 'Analyze the strings_dump.txt output to find the valid license flag.',
    points: 150,
    xpReward: 180,
    flagFormat: 'CP{...}',
    caseSensitive: true,
    hints: [
      { hintId: 'H1', text: 'Search for strings starting with CP{.', penaltyPoints: 15 },
    ],
    files: [
      {
        fileName: 'strings_dump.txt',
        description: 'Output of `strings auth_check.bin`',
        content:
          '/lib64/ld-linux-x86-64.so.2\nEnter license key:\nInvalid key!\nCP{r3v_str1ngs_unl0ck3d}\nAccess Granted!\n',
      },
    ],
    flag: 'CP{r3v_str1ngs_unl0ck3d}',
  },
  {
    challengeId: 'CTF-NET-01',
    title: 'Rogue Beacon Port',
    category: 'Network Security',
    difficulty: 'Medium',
    description: 'An internal host is beaconing to an external IP on an unusual port.',
    instructions: 'Inspect netflow.csv and submit the flag formatted as CP{IP:PORT} of the anomalous flow.',
    points: 150,
    xpReward: 180,
    flagFormat: 'CP{IP:PORT}',
    caseSensitive: true,
    hints: [
      { hintId: 'H1', text: 'Look for high-frequency outbound connections to a non-standard port.', penaltyPoints: 15 },
    ],
    files: [
      {
        fileName: 'netflow.csv',
        description: 'NetFlow summary export',
        content:
          'src_ip,dst_ip,dst_port,proto,packets\n' +
          '10.0.1.15,8.8.8.8,53,UDP,12\n' +
          '10.0.1.15,198.51.100.42,4444,TCP,950\n' +
          '10.0.1.20,1.1.1.1,443,TCP,40\n',
      },
    ],
    flag: 'CP{198.51.100.42:4444}',
  },
  {
    challengeId: 'CTF-OSINT-01',
    title: 'Leaked Commit Metadata',
    category: 'OSINT',
    difficulty: 'Easy',
    description: 'A developer accidentally committed an internal flag in a public repo.',
    instructions: 'Review git_log.txt to find the leaked flag.',
    points: 100,
    xpReward: 120,
    flagFormat: 'CP{...}',
    caseSensitive: true,
    hints: [
      { hintId: 'H1', text: 'Check the diff in commit a9f31c2.', penaltyPoints: 10 },
    ],
    files: [
      {
        fileName: 'git_log.txt',
        description: 'Public repository commit history',
        content:
          'commit a9f31c2\nAuthor: dev-intern <intern@corp.local>\n+ API_SECRET="CP{0s1nt_g1t_l34k}"\n',
      },
    ],
    flag: 'CP{0s1nt_g1t_l34k}',
  },
  {
    challengeId: 'CTF-BIN-01',
    title: 'Stack Canary Crash',
    category: 'Binary Exploitation',
    difficulty: 'Hard',
    description: 'A vulnerable C program crashed when given an oversized input.',
    instructions: 'Inspect crash_report.txt to find the overwritten EIP/RIP hex value and wrap it in CP{...}.',
    points: 250,
    xpReward: 300,
    flagFormat: 'CP{0x...}',
    caseSensitive: false,
    hints: [
      { hintId: 'H1', text: 'Look at the RIP register value at segmentation fault.', penaltyPoints: 25 },
    ],
    files: [
      {
        fileName: 'crash_report.txt',
        description: 'GDB crash register dump',
        content: 'Program received signal SIGSEGV.\nRAX: 0x0\nRBX: 0x41414141\nRIP: 0xdeadbeef\n',
      },
    ],
    flag: 'CP{0xdeadbeef}',
  },
  {
    challengeId: 'CTF-STEG-01',
    title: 'Acrostic Memo',
    category: 'Steganography',
    difficulty: 'Medium',
    description: 'An internal memo hides a secret word in the first letter of each line.',
    instructions: 'Read memo.txt, take the first letter of each line, and wrap it in CP{...}.',
    points: 150,
    xpReward: 180,
    flagFormat: 'CP{...}',
    caseSensitive: false,
    hints: [
      { hintId: 'H1', text: 'Read vertically down the first character of each sentence.', penaltyPoints: 15 },
    ],
    files: [
      {
        fileName: 'memo.txt',
        description: 'Suspiciously phrased office memo',
        content:
          'Servers are patched.\n' +
          'Every log is archived.\n' +
          'Credentials rotated.\n' +
          'Updates deployed.\n' +
          'Review complete.\n' +
          'Endpoints verified.\n',
      },
    ],
    flag: 'CP{SECURE}',
  },
  {
    challengeId: 'CTF-GEN-01',
    title: 'SUID Binary Hunt',
    category: 'General Security',
    difficulty: 'Easy',
    description: 'A misconfigured SUID binary on a Linux host allows privilege escalation.',
    instructions: 'Inspect suid_list.txt and submit the SUID binary name wrapped in CP{...}.',
    points: 100,
    xpReward: 120,
    flagFormat: 'CP{...}',
    caseSensitive: true,
    hints: [
      { hintId: 'H1', text: 'Look for the "s" bit in permissions (-rwsr-xr-x) on an unusual binary.', penaltyPoints: 10 },
    ],
    files: [
      {
        fileName: 'suid_list.txt',
        description: 'Output of `ls -la /usr/local/bin`',
        content:
          '-rwxr-xr-x 1 root root 14200 Mar 10 backup.sh\n' +
          '-rwsr-xr-x 1 root root 28400 Mar 10 custom_vim\n' +
          '-rwxr-xr-x 1 root root  9120 Mar 10 healthcheck\n',
      },
    ],
    flag: 'CP{custom_vim}',
  },
];

export async function seedCtfChallenges() {
  for (const ch of ctfChallengesSeed) {
    await CtfChallenge.findOneAndUpdate(
      { challengeId: ch.challengeId },
      { $set: ch },
      { upsert: true }
    );
  }
  console.log(`Seeded ${ctfChallengesSeed.length} CTF challenges.`);
}
