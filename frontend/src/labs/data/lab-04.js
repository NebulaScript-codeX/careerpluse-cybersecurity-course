export const lab04 = {
  id: 'lab-04',
  slug: 'detect-brute-force-attacker',
  title: 'Detect the Brute-Force Attacker',
  shortDescription:
    'Investigate authentication logs, identify suspicious login attempts, and determine the source IP of the brute-force attack.',
  difficulty: 'Medium',
  category: 'BlueTeam',
  xp: 160,
  estimatedDuration: '20 min',
  acceptanceRate: '74%',
  tags: ['SOC', 'SIEM', 'Logs', 'Brute Force'],
  moduleId: 'cybersecurity-module-19',
  scenario:
    'You are a SOC analyst at a financial institution. The SIEM has generated multiple failed SSH authentication alerts. Investigate the authentication logs, identify the attacker IP, and mark the critical evidence.',
  objective:
    'Filter the authentication logs, select the malicious brute-force log entry, and submit the flag found in the alert details.',
  learningObjectives: [
    'Triage authentication logs for brute-force patterns',
    'Distinguish normal user typos from automated attacks',
    'Recommend rate limiting, fail2ban, and MFA',
  ],
  environment: 'SOC SIEM Log Viewer',
  allowedTools: ['Log / SIEM Viewer'],
  hints: [
    { cost: 15, text: 'Filter logs by Severity = Critical or search for "Failed password".' },
    { cost: 25, text: 'Look for repeated failed root login attempts from 185.220.101.42.' },
    { cost: 35, text: 'Click the Critical log entry from 185.220.101.42 to inspect its expanded details and flag.' },
  ],
  solution: {
    steps: [
      'Open the Logs tab and filter by Critical severity or search "185.220.101.42".',
      'Click the suspicious log entry to record it as evidence and read the flag.',
    ],
    explanation:
      'High-frequency failed logins targeting privileged accounts (root/admin) from a single external IP indicate automated brute-force activity. Defend with key-based SSH, fail2ban, and IP allowlisting.',
  },
  workspaceTabs: ['Logs'],
  seedData: {
    logs: [
      { id: 'l1', timestamp: '2026-12-04 09:12:01', source: '10.0.1.14', severity: 'Info', eventId: '4624', message: 'Accepted publickey for deploy from 10.0.1.14', detail: 'Normal CI/CD deployment login.' },
      { id: 'l2', timestamp: '2026-12-04 09:14:10', source: '185.220.101.42', severity: 'Warning', eventId: '4625', message: 'Failed password for invalid user admin from 185.220.101.42', detail: 'Attempt #12 in 4 seconds.' },
      { id: 'l3', timestamp: '2026-12-04 09:14:15', source: '185.220.101.42', severity: 'Critical', eventId: '4625', message: 'Brute-force threshold exceeded: 140 failed root logins from 185.220.101.42', detail: 'Evidence Flag: AEGIS{bruteforce_185_220_101_42}', isEvidence: true },
      { id: 'l4', timestamp: '2026-12-04 09:16:00', source: '10.0.2.8', severity: 'Info', eventId: '4624', message: 'Accepted password for analyst from 10.0.2.8', detail: 'Standard workstation login.' },
    ],
  },
  validationChecks: [
    { id: 'c1', label: 'Identify and select brute-force evidence log', type: 'event', eventType: 'selectedLog', match: 'l3' },
    { id: 'c2', label: 'Submit valid AEGIS flag', type: 'flag' },
  ],
  flag: 'AEGIS{bruteforce_185_220_101_42}',
};
