export const lab07 = {
  id: 'lab-07',
  slug: 'secure-insecure-ssh-configuration',
  title: 'Secure an Insecure SSH Configuration',
  shortDescription:
    'Review an insecure sshd_config file, harden weak settings, and validate the final configuration.',
  difficulty: 'Medium',
  category: 'Hardening',
  xp: 180,
  estimatedDuration: '20 min',
  acceptanceRate: '70%',
  tags: ['SSH', 'Linux', 'Hardening', 'sshd_config'],
  moduleId: 'cybersecurity-module-03',
  scenario:
    'A newly provisioned Linux server has an insecure `/etc/ssh/sshd_config` that allows root login and password authentication. Harden the configuration in the Editor tab.',
  objective:
    'Set `PermitRootLogin no`, `PasswordAuthentication no`, and `Protocol 2`, then click Validate Config to receive the flag.',
  learningObjectives: [
    'Identify insecure SSH daemon defaults',
    'Disable root SSH login and password authentication',
    'Enforce key-based authentication',
  ],
  environment: 'Monaco Config Editor (/etc/ssh/sshd_config)',
  allowedTools: ['Config Editor'],
  hints: [
    { cost: 15, text: 'Change `PermitRootLogin yes` to `PermitRootLogin no`.' },
    { cost: 25, text: 'Change `PasswordAuthentication yes` to `PasswordAuthentication no`.' },
    { cost: 35, text: 'Click "Validate Config" in the Editor after making both changes to reveal the flag.' },
  ],
  solution: {
    steps: [
      'In the Editor tab, set `PermitRootLogin no` and `PasswordAuthentication no`.',
      'Click "Validate Config" to pass the hardening rules and obtain the flag.',
    ],
    explanation:
      'Disabling direct root login and password authentication forces administrators to use SSH keys and sudo, drastically reducing brute-force risk.',
  },
  workspaceTabs: ['Editor'],
  seedData: {
    language: 'ini',
    filename: '/etc/ssh/sshd_config',
    initialContent: `# OpenSSH Server Configuration\nPort 22\nProtocol 2\nPermitRootLogin yes\nPasswordAuthentication yes\nX11Forwarding no\nMaxAuthTries 6`,
    requiredRules: ['PermitRootLogin no', 'PasswordAuthentication no'],
    flag: 'AEGIS{ssh_hardened_root_disabled}',
  },
  validationChecks: [
    { id: 'c1', label: 'Harden sshd_config and pass validation', type: 'event', eventType: 'modifiedConfig', match: 'valid' },
    { id: 'c2', label: 'Submit valid AEGIS flag', type: 'flag' },
  ],
  flag: 'AEGIS{ssh_hardened_root_disabled}',
};
