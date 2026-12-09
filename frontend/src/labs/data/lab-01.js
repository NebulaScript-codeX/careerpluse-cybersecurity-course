export const lab01 = {
  id: 'lab-01',
  slug: 'network-reconnaissance-service-discovery',
  title: 'Network Reconnaissance & Service Discovery',
  shortDescription:
    'Investigate a simulated target host, identify open ports, and discover exposed services and versions.',
  difficulty: 'Easy',
  category: 'Recon',
  xp: 120,
  estimatedDuration: '15 min',
  acceptanceRate: '84%',
  tags: ['Nmap', 'Recon', 'Service Discovery', 'Ports'],
  moduleId: 'cybersecurity-module-05',
  scenario:
    'You are conducting an authorized external reconnaissance assessment on a staging server (10.10.20.15). Your team needs an accurate inventory of open TCP ports and running service versions before vulnerability testing begins.',
  objective:
    'Use the simulated terminal to scan 10.10.20.15, identify the exposed services, and retrieve the hidden service banner flag.',
  learningObjectives: [
    'Perform host and port discovery using Nmap',
    'Enumerate service versions and banners safely',
    'Identify outdated or risky exposed services',
  ],
  environment: 'Isolated Staging Lab (10.10.20.15)',
  allowedTools: ['nmap', 'curl', 'nc', 'cat', 'ls'],
  hints: [
    { cost: 15, text: 'Start by running `nmap -sV 10.10.20.15` in the terminal.' },
    { cost: 25, text: 'Notice port 80 (HTTP) is open. Try fetching its banner or page with `curl http://10.10.20.15`.' },
    { cost: 35, text: 'Check `cat scope.txt` or the HTTP response from `curl http://10.10.20.15` to find the AEGIS{...} flag.' },
  ],
  solution: {
    steps: [
      'Run `nmap -sV 10.10.20.15` to discover open ports 21 (vsftpd 2.3.4), 22 (OpenSSH 8.2), and 80 (Apache 2.4.49).',
      'Run `curl http://10.10.20.15` to inspect the exposed staging banner containing the flag.',
    ],
    explanation:
      'Service version enumeration (-sV) reveals exact software versions so defenders can patch outdated services like vsftpd 2.3.4 or Apache 2.4.49 before attackers exploit them.',
  },
  workspaceTabs: ['Terminal'],
  seedData: {
    files: {
      'scope.txt': 'Authorized Target: 10.10.20.15\nRules: Passive/Active Recon only.',
    },
    commands: {
      'nmap -sV 10.10.20.15': `Starting Nmap 7.94 ( https://nmap.org )\nNmap scan report for staging.lab (10.10.20.15)\nHost is up (0.0042s latency).\nPORT   STATE SERVICE VERSION\n21/tcp open  ftp     vsftpd 2.3.4\n22/tcp open  ssh     OpenSSH 8.2p1\n80/tcp open  http    Apache httpd 2.4.49\nService detection performed.`,
      'curl http://10.10.20.15': `HTTP/1.1 200 OK\nServer: Apache/2.4.49 (Unix)\nX-Lab-Flag: AEGIS{nmap_ssh_http_vsftpd}\n\n<html><body><h1>Staging Portal</h1></body></html>`,
    },
  },
  validationChecks: [
    { id: 'c1', label: 'Run Nmap service scan on target', type: 'event', eventType: 'ranCommand', match: 'nmap' },
    { id: 'c2', label: 'Inspect exposed HTTP service', type: 'event', eventType: 'ranCommand', match: 'curl' },
    { id: 'c3', label: 'Submit valid AEGIS flag', type: 'flag' },
  ],
  flag: 'AEGIS{nmap_ssh_http_vsftpd}',
};
