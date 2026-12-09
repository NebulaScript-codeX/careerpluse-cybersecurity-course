export const lab02 = {
  id: 'lab-02',
  slug: 'sql-injection-authentication-bypass',
  title: 'SQL Injection – Authentication Bypass',
  shortDescription:
    'Investigate a simulated login portal and understand how unsafe SQL query construction leads to authentication bypass.',
  difficulty: 'Easy',
  category: 'Web',
  xp: 140,
  estimatedDuration: '20 min',
  acceptanceRate: '79%',
  tags: ['OWASP Top 10', 'SQLi', 'Web', 'Authentication'],
  moduleId: 'cybersecurity-module-07',
  scenario:
    'A legacy internal admin portal constructs SQL queries by concatenating user input directly into the query string. Your task is to test the login form in the simulated browser and retrieve the admin dashboard flag.',
  objective:
    'Demonstrate the simulated SQL injection bypass in the Browser tab and capture the flag.',
  learningObjectives: [
    'Understand how string-concatenated SQL queries break authentication',
    'Recognize classic boolean SQLi payloads',
    'Apply parameterized queries to remediate SQL injection',
  ],
  environment: 'Simulated Web App (https://portal.lab.local/login)',
  allowedTools: ['Simulated Browser'],
  hints: [
    { cost: 15, text: 'Look at how the username field is interpolated into `SELECT * FROM users WHERE username = ...`.' },
    { cost: 25, text: "Try entering `' OR '1'='1` in the username field." },
    { cost: 35, text: "Submit `' OR '1'='1` with any password to trigger the simulated bypass and view the flag." },
  ],
  solution: {
    steps: [
      "Open the Browser tab and enter `' OR '1'='1` as the username.",
      'Click Sign In to observe the resulting true condition in the SQL query and retrieve the flag.',
    ],
    explanation:
      'Parameterized queries (prepared statements) separate SQL code from user-supplied data, completely preventing attackers from altering query logic.',
  },
  workspaceTabs: ['Browser'],
  seedData: {
    browserType: 'sqli-login',
    url: 'https://portal.lab.local/login',
    flag: 'AEGIS{sqli_auth_bypass_fixed}',
  },
  validationChecks: [
    { id: 'c1', label: 'Trigger simulated SQLi authentication bypass', type: 'event', eventType: 'triggeredBrowserScenario', match: 'sqli-bypass' },
    { id: 'c2', label: 'Submit valid AEGIS flag', type: 'flag' },
  ],
  flag: 'AEGIS{sqli_auth_bypass_fixed}',
};
