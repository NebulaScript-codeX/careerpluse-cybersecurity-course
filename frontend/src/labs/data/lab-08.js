export const lab08 = {
  id: 'lab-08',
  slug: 'ransomware-incident-triage',
  title: 'Ransomware Incident Triage',
  shortDescription:
    'Investigate a simulated ransomware incident using system logs and terminal outputs to identify indicators and containment steps.',
  difficulty: 'Hard',
  category: 'IncidentResponse',
  xp: 220,
  estimatedDuration: '30 min',
  acceptanceRate: '62%',
  tags: ['Incident Response', 'Ransomware', 'Triage', 'Logs'],
  moduleId: 'cybersecurity-module-20',
  scenario:
    'An endpoint (`WS-FIN-09`) triggered an EDR alert for rapid file renaming. Use both the Terminal and Logs tabs to trace the initial indicator, identify the malicious process, and retrieve the triage flag.',
  objective:
    'Inspect the endpoint logs and run `ps` / `cat triage_note.txt` in the terminal to gather evidence and submit the flag.',
  learningObjectives: [
    'Follow structured Incident Response triage',
    'Correlate process activity with file-system alerts',
    'Recommend immediate host isolation and containment',
  ],
  environment: 'Simulated IR Workstation (WS-FIN-09)',
  allowedTools: ['Terminal', 'Log / SIEM Viewer'],
  hints: [
    { cost: 20, text: 'In the Logs tab, select the Critical alert showing `encryptor_sim.exe`.' },
    { cost: 30, text: 'In the Terminal, run `cat triage_note.txt` or `ps` to inspect the active process.' },
    { cost: 40, text: 'Both the Critical log detail and `cat triage_note.txt` reveal the AEGIS{...} flag.' },
  ],
  solution: {
    steps: [
      'Select the Critical log entry in the Logs tab.',
      'Run `cat triage_note.txt` in the Terminal tab and submit the flag.',
    ],
    explanation:
      'Immediate host network isolation stops lateral spread while preserving volatile memory and logs for forensic root-cause analysis.',
  },
  workspaceTabs: ['Terminal', 'Logs'],
  seedData: {
    files: {
      'triage_note.txt': 'Host: WS-FIN-09\nMalicious Process: encryptor_sim.exe\nContainment: Isolate host from VLAN 10\nFlag: AEGIS{ransomware_triage_contained}',
    },
    commands: {
      ps: `PID   USER     COMMAND\n1042  finance  explorer.exe\n4410  finance  encryptor_sim.exe --silent`,
    },
    logs: [
      { id: 'r1', timestamp: '2026-12-04 11:02:11', source: 'WS-FIN-09', severity: 'Warning', eventId: '4688', message: 'New process spawned: powershell.exe -enc ...', detail: 'Suspicious encoded PowerShell execution.' },
      { id: 'r2', timestamp: '2026-12-04 11:02:45', source: 'WS-FIN-09', severity: 'Critical', eventId: '11', message: 'Rapid file encryption detected by encryptor_sim.exe', detail: 'Containment Flag: AEGIS{ransomware_triage_contained}', isEvidence: true },
    ],
  },
  validationChecks: [
    { id: 'c1', label: 'Inspect Critical ransomware log', type: 'event', eventType: 'selectedLog', match: 'r2' },
    { id: 'c2', label: 'Read triage_note.txt in Terminal', type: 'event', eventType: 'readFile', match: 'triage_note.txt' },
    { id: 'c3', label: 'Submit valid AEGIS flag', type: 'flag' },
  ],
  flag: 'AEGIS{ransomware_triage_contained}',
};
