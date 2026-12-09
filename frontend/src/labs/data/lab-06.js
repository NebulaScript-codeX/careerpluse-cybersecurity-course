export const lab06 = {
  id: 'lab-06',
  slug: 'pcap-credential-investigation',
  title: 'PCAP Credential Investigation',
  shortDescription:
    'Investigate simulated network packets and identify insecurely transmitted authentication credentials.',
  difficulty: 'Medium',
  category: 'Forensics',
  xp: 170,
  estimatedDuration: '20 min',
  acceptanceRate: '72%',
  tags: ['Wireshark', 'PCAP', 'Forensics', 'HTTP'],
  moduleId: 'cybersecurity-module-02',
  scenario:
    'A network capture (`capture.pcap`) was recorded on a test segment. An employee reported logging into an unencrypted internal portal. Inspect the packets to locate the plaintext HTTP credentials.',
  objective:
    'Filter for HTTP traffic in the PCAP viewer, inspect the POST `/login` packet, and submit the flag.',
  learningObjectives: [
    'Filter packet captures by protocol and port',
    'Identify plaintext credentials in unencrypted HTTP traffic',
    'Explain how TLS prevents passive credential sniffing',
  ],
  environment: 'Simulated Wireshark PCAP Analyzer',
  allowedTools: ['PCAP Analyzer'],
  hints: [
    { cost: 15, text: 'Type `http` in the PCAP filter bar.' },
    { cost: 25, text: 'Look for the `POST /login` packet (Packet #4).' },
    { cost: 35, text: 'Click Packet #4 to inspect its payload and reveal the AEGIS{...} flag.' },
  ],
  solution: {
    steps: [
      'Filter packets by `http` in the PCAP tab.',
      'Select Packet #4 (`POST /login`) to view the synthetic plaintext credentials and flag.',
    ],
    explanation:
      'Unencrypted HTTP transmits headers and form bodies in plaintext. Enforcing HTTPS (TLS) encrypts all traffic in transit.',
  },
  workspaceTabs: ['PCAP'],
  seedData: {
    packets: [
      { no: 1, time: '0.000', src: '192.168.1.10', dst: '192.168.1.1', protocol: 'DNS', length: 74, info: 'Standard query A portal.internal', payload: 'Query: portal.internal' },
      { no: 2, time: '0.012', src: '192.168.1.10', dst: '10.0.0.50', protocol: 'TCP', length: 66, info: '52412 -> 80 [SYN]', payload: 'TCP Handshake SYN' },
      { no: 3, time: '0.018', src: '10.0.0.50', dst: '192.168.1.10', protocol: 'TCP', length: 66, info: '80 -> 52412 [SYN, ACK]', payload: 'TCP Handshake SYN-ACK' },
      { no: 4, time: '0.045', src: '192.168.1.10', dst: '10.0.0.50', protocol: 'HTTP', length: 214, info: 'POST /login HTTP/1.1', payload: 'username=demo_user&password=LabPass2026!\nFlag: AEGIS{plaintext_http_creds_tls}', isEvidence: true },
      { no: 5, time: '0.089', src: '10.0.0.50', dst: '192.168.1.10', protocol: 'HTTP', length: 180, info: 'HTTP/1.1 200 OK', payload: '{"status":"ok"}' },
    ],
  },
  validationChecks: [
    { id: 'c1', label: 'Inspect plaintext HTTP POST /login packet', type: 'event', eventType: 'selectedPacket', match: '4' },
    { id: 'c2', label: 'Submit valid AEGIS flag', type: 'flag' },
  ],
  flag: 'AEGIS{plaintext_http_creds_tls}',
};
