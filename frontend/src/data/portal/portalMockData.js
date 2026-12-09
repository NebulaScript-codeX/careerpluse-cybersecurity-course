export const portalStudentStats = {
  level: 3,
  rank: 'Cyber Initiate',
  xp: 350,
  nextLevelXp: 500,
  streak: 4,
  streakFreezeAvailable: 1,
  dailyXpTarget: 150,
  dailyXpEarned: 90,
  weeklyDays: [
    { day: 'Mon', completed: true, isToday: false },
    { day: 'Tue', completed: true, isToday: false },
    { day: 'Wed', completed: true, isToday: false },
    { day: 'Thu', completed: true, isToday: false },
    { day: 'Fri', completed: false, isToday: true },
    { day: 'Sat', completed: false, isToday: false },
    { day: 'Sun', completed: false, isToday: false },
  ],
};

export const dailyQuestData = {
  id: 'dq-01',
  title: 'Foundations Defender',
  description: 'Complete 1 lesson in Cybersecurity Foundations and pass its checkpoint.',
  bonusXp: 75,
  requirement: '1 / 1 Lesson Completed',
  readyToClaim: true,
};

export const quickReviewItems = [
  {
    id: 'rev-01',
    topic: 'CIA Triad vs. Non-Repudiation',
    module: 'Module 01 • Lesson 02',
    reason: 'Missed 1 checkpoint question',
  },
  {
    id: 'rev-02',
    topic: 'Cyber Kill Chain: C2 Phase',
    module: 'Module 01 • Lesson 04',
    reason: 'Scheduled spaced repetition',
  },
];

export const recentActivities = [
  {
    id: 'act-1',
    type: 'lesson',
    title: 'Completed: The CIA Triad & Core Security Principles',
    time: '2 hours ago',
    xp: '+175 XP',
  },
  {
    id: 'act-2',
    type: 'quiz',
    title: 'Passed Knowledge Checkpoint: Cybersecurity Domains',
    time: 'Yesterday',
    xp: '+50 XP',
  },
  {
    id: 'act-3',
    type: 'lab',
    title: 'Attempted Lab: SHA-256 File Integrity Verification',
    time: '2 days ago',
    xp: '+75 XP',
  },
  {
    id: 'act-4',
    type: 'investigation',
    title: 'Solved Case: Exposed Cloud Storage Bucket',
    time: '3 days ago',
    xp: '+100 XP',
  },
];

export const practiceLabsData = [
  {
    id: 'lab-01',
    title: 'SHA-256 Integrity Verification',
    category: 'Foundations',
    difficulty: 'Beginner',
    duration: '15 min',
    status: 'Completed',
  },
  {
    id: 'lab-02',
    title: 'Linux File Permissions & SUID Audit',
    category: 'Linux',
    difficulty: 'Beginner',
    duration: '25 min',
    status: 'Available',
  },
  {
    id: 'lab-03',
    title: 'Packet Capture Analysis with Wireshark',
    category: 'Networking',
    difficulty: 'Intermediate',
    duration: '30 min',
    status: 'Available',
  },
  {
    id: 'lab-04',
    title: 'SQL Injection Discovery & Mitigation',
    category: 'Web Security',
    difficulty: 'Intermediate',
    duration: '35 min',
    status: 'Locked',
  },
];

export const investigationsData = [
  {
    id: 'inv-01',
    title: 'Case #101: Suspicious Outbound C2 Beacon',
    difficulty: 'Beginner',
    status: 'Open',
    scenario:
      'Analyze firewall and DNS logs to identify an infected workstation communicating with an external C2 server.',
  },
  {
    id: 'inv-02',
    title: 'Case #102: Credential Stuffing Spike on Login API',
    difficulty: 'Intermediate',
    status: 'Solved',
    scenario:
      'Review authentication logs to distinguish automated botnet traffic from legitimate user logins.',
  },
  {
    id: 'inv-03',
    title: 'Case #103: Unauthorized Privilege Escalation',
    difficulty: 'Advanced',
    status: 'Locked',
    scenario:
      'Trace sudoers modifications and cron persistence on a compromised Linux web server.',
  },
];

export const ctfChallengesData = [
  {
    id: 'ctf-01',
    title: 'Hidden Header',
    category: 'Web',
    difficulty: 'Easy',
    points: 100,
    hint: 'Inspect the HTTP response headers carefully.',
    flag: 'CP{http_h3ad3rs_l3ak}',
  },
  {
    id: 'ctf-02',
    title: 'Base64 Onion',
    category: 'Crypto',
    difficulty: 'Easy',
    points: 150,
    hint: 'Decode multiple layers of Base64.',
    flag: 'CP{l4y3r3d_enc0ding}',
  },
  {
    id: 'ctf-03',
    title: 'Open Port Mystery',
    category: 'Network',
    difficulty: 'Medium',
    points: 250,
    hint: 'Check non-standard high ports in the service banner.',
    flag: 'CP{b4nn3r_gr4b_win}',
  },
];

export const securityToolsData = [
  {
    name: 'Nmap',
    category: 'Network Discovery',
    description: 'Industry-standard port scanner and service/OS fingerprinting utility.',
    command: 'nmap -sC -sV -oN scan.txt 10.10.10.5',
  },
  {
    name: 'Wireshark',
    category: 'Packet Analysis',
    description: 'Deep packet inspection tool for analyzing live network traffic and PCAPs.',
    command: 'tcp.port == 443 && tls.handshake',
  },
  {
    name: 'Burp Suite',
    category: 'Web Security',
    description: 'Intercepting proxy and web vulnerability testing platform.',
    command: 'Proxy → Intercept → Send to Repeater',
  },
  {
    name: 'Metasploit',
    category: 'Exploitation',
    description: 'Modular penetration testing framework for validating vulnerabilities.',
    command: 'msfconsole -q -x "search cve:2024"',
  },
  {
    name: 'SQLmap',
    category: 'Database Testing',
    description: 'Automated SQL injection detection and database enumeration tool.',
    command: 'sqlmap -u "https://target/item?id=1" --batch --dbs',
  },
  {
    name: 'Ghidra',
    category: 'Reverse Engineering',
    description: 'Software reverse engineering suite for binary disassembly and decompilation.',
    command: 'Analyze → Decompile → Inspect main()',
  },
];

export const portfolioProjectsData = [
  {
    id: 'proj-01',
    title: 'Enterprise Network Hardening & Firewall Policy',
    difficulty: 'Beginner',
    objectives: ['Segment VLANs', 'Write least-privilege firewall rules', 'Document architecture'],
    milestones: ['Topology Design', 'Rule Implementation', 'Verification Report'],
  },
  {
    id: 'proj-02',
    title: 'OWASP Top 10 Web App Pentest Report',
    difficulty: 'Intermediate',
    objectives: ['Identify XSS & SQLi', 'Assess business impact', 'Write remediation guide'],
    milestones: ['Recon & Mapping', 'Exploitation', 'Executive Summary'],
  },
  {
    id: 'proj-03',
    title: 'SOC SIEM Detection & Alert Playbook',
    difficulty: 'Intermediate',
    objectives: ['Write detection rules', 'Build triage playbook', 'Simulate attack'],
    milestones: ['Log Ingestion', 'Rule Tuning', 'Incident Playbook'],
  },
];

export const achievementsData = [
  { id: 'ach-1', title: 'First Lesson Completed', description: 'Completed your first cybersecurity lesson.', unlocked: true },
  { id: 'ach-2', title: '4-Day Streak', description: 'Maintained a 4-day consecutive learning streak.', unlocked: true },
  { id: 'ach-3', title: 'Foundations Mastered', description: 'Complete all 5 lessons in Module 01.', unlocked: false },
  { id: 'ach-4', title: 'First Blood CTF', description: 'Solve your first CTF Arena challenge.', unlocked: false },
];

export const leaderboardData = {
  weekly: [
    { rank: 1, name: 'Rohan Mehta', xp: 1240, badge: 'SOC Ninja' },
    { rank: 2, name: 'Ananya Iyer', xp: 980, badge: 'Packet Hunter' },
    { rank: 3, name: 'Aarav Sharma', xp: 350, badge: 'Cyber Initiate', isCurrentUser: true },
    { rank: 4, name: 'Kabir Verma', xp: 290, badge: 'Cyber Initiate' },
  ],
  monthly: [
    { rank: 1, name: 'Ananya Iyer', xp: 4120, badge: 'Red Teamer' },
    { rank: 2, name: 'Rohan Mehta', xp: 3890, badge: 'SOC Ninja' },
    { rank: 3, name: 'Kabir Verma', xp: 1650, badge: 'Analyst' },
    { rank: 4, name: 'Aarav Sharma', xp: 350, badge: 'Cyber Initiate', isCurrentUser: true },
  ],
  allTime: [
    { rank: 1, name: 'Ananya Iyer', xp: 12450, badge: 'Master Defender' },
    { rank: 2, name: 'Rohan Mehta', xp: 10900, badge: 'Security Lead' },
    { rank: 3, name: 'Kabir Verma', xp: 6400, badge: 'Analyst' },
    { rank: 4, name: 'Aarav Sharma', xp: 350, badge: 'Cyber Initiate', isCurrentUser: true },
  ],
};
