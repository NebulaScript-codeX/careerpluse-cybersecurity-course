export const lab03 = {
  id: 'lab-03',
  slug: 'leaked-hash-investigation',
  title: 'Leaked Hash Investigation',
  shortDescription:
    'Analyze a supplied hash dataset and identify the matching password using a predefined simulated dictionary result.',
  difficulty: 'Easy',
  category: 'Password',
  xp: 130,
  estimatedDuration: '15 min',
  acceptanceRate: '81%',
  tags: ['Hashing', 'John the Ripper', 'Passwords', 'Cryptography'],
  moduleId: 'cybersecurity-module-17',
  scenario:
    'During a security audit, your team discovered a legacy backup file `leaked_hashes.txt` containing unsalted SHA-256 hashes. Use the simulated terminal to inspect the file and run the dictionary audit.',
  objective:
    'Identify the weak password in `leaked_hashes.txt` using `john` and retrieve the verification flag.',
  learningObjectives: [
    'Understand why unsalted fast hashes are vulnerable to dictionary attacks',
    'Use simulated password auditing workflows',
    'Recommend bcrypt/Argon2id with per-user salts',
  ],
  environment: 'Isolated Audit Sandbox',
  allowedTools: ['ls', 'cat', 'john', 'grep'],
  hints: [
    { cost: 15, text: 'Run `ls` and `cat leaked_hashes.txt` to inspect the leaked hash.' },
    { cost: 25, text: 'Run `john --wordlist=rockyou.txt leaked_hashes.txt` in the terminal.' },
    { cost: 35, text: 'The simulated `john` output reveals both the cracked password and the AEGIS{...} flag.' },
  ],
  solution: {
    steps: [
      'Inspect `leaked_hashes.txt` with `cat leaked_hashes.txt`.',
      'Run `john --wordlist=rockyou.txt leaked_hashes.txt` to view the cracked result.',
    ],
    explanation:
      'Fast hashes like MD5 or unsalted SHA-256 can be tested billions of times per second. Modern systems must use memory-hard, salted algorithms like Argon2id or bcrypt.',
  },
  workspaceTabs: ['Terminal'],
  seedData: {
    files: {
      'leaked_hashes.txt': 'admin:5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
    },
    commands: {
      'john --wordlist=rockyou.txt leaked_hashes.txt': `Using default input encoding: UTF-8\nLoaded 1 password hash (Raw-SHA256)\npassword123       (admin)\n1g 0:00:00:00 DONE\nFlag: AEGIS{sha256_salted_crack}`,
    },
  },
  validationChecks: [
    { id: 'c1', label: 'Inspect leaked_hashes.txt', type: 'event', eventType: 'readFile', match: 'leaked_hashes.txt' },
    { id: 'c2', label: 'Run dictionary audit with john', type: 'event', eventType: 'ranCommand', match: 'john' },
    { id: 'c3', label: 'Submit valid AEGIS flag', type: 'flag' },
  ],
  flag: 'AEGIS{sha256_salted_crack}',
};
