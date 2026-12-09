export const lab05 = {
  id: 'lab-05',
  slug: 'xss-detection-and-prevention',
  title: 'XSS Detection & Prevention',
  shortDescription:
    'Investigate a simulated search application, identify unsafe output handling, and understand output encoding.',
  difficulty: 'Medium',
  category: 'Web',
  xp: 160,
  estimatedDuration: '20 min',
  acceptanceRate: '76%',
  tags: ['XSS', 'OWASP Top 10', 'Web', 'Output Encoding'],
  moduleId: 'cybersecurity-module-07',
  scenario:
    'A web search page reflects user query parameters directly into the HTML response without sanitization or encoding. Safely test the search input in the simulated browser to confirm the reflected XSS behavior.',
  objective:
    'Trigger the simulated XSS detection in the Browser tab and submit the resulting flag.',
  learningObjectives: [
    'Understand how reflected XSS occurs',
    'Distinguish reflected vs stored XSS',
    'Apply context-aware output encoding and CSP',
  ],
  environment: 'Simulated Web App (https://search.lab.local)',
  allowedTools: ['Simulated Browser'],
  hints: [
    { cost: 15, text: 'Enter a `<script>` tag inside the search box.' },
    { cost: 25, text: 'Try searching `<script>alert(1)</script>` in the simulated browser.' },
    { cost: 35, text: 'The simulated app safely detects the unencoded `<script>` payload and displays the AEGIS{...} flag.' },
  ],
  solution: {
    steps: [
      'Open the Browser tab and enter `<script>alert(1)</script>` in the search bar.',
      'Click Search to observe the simulated reflected XSS detection and retrieve the flag.',
    ],
    explanation:
      'Always encode user-controlled output (e.g., HTML entity encoding) and enforce a strict Content-Security-Policy (CSP) to prevent script execution.',
  },
  workspaceTabs: ['Browser'],
  seedData: {
    browserType: 'xss-search',
    url: 'https://search.lab.local',
    flag: 'AEGIS{xss_output_encoding}',
  },
  validationChecks: [
    { id: 'c1', label: 'Trigger simulated XSS detection', type: 'event', eventType: 'triggeredBrowserScenario', match: 'xss-detected' },
    { id: 'c2', label: 'Submit valid AEGIS flag', type: 'flag' },
  ],
  flag: 'AEGIS{xss_output_encoding}',
};
