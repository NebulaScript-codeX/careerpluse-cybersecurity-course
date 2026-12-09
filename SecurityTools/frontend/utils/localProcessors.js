// All local browser-side cybersecurity tool processors (no backend calls, no password transmission)

export function analyzeIpAddress(rawIp) {
  const ip = (rawIp || '').trim();
  if (!ip) throw new Error('Please enter an IPv4 or IPv6 address.');

  const ipv4Regex = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
  const m = ip.match(ipv4Regex);
  if (m) {
    const octets = m.slice(1).map(Number);
    if (octets.some((o) => o < 0 || o > 255)) {
      throw new Error('Invalid IPv4 address: octets must be between 0 and 255.');
    }
    const [a, b] = octets;
    let classification = 'Public';
    if (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) {
      classification = 'Private (RFC 1918)';
    } else if (a === 127) {
      classification = 'Loopback (127.0.0.0/8)';
    } else if (a === 169 && b === 254) {
      classification = 'Link-Local (APIPA)';
    } else if (a >= 224 && a <= 239) {
      classification = 'Multicast';
    } else if (a >= 240) {
      classification = 'Reserved';
    }

    const binary = octets.map((o) => o.toString(2).padStart(8, '0')).join('.');
    return {
      summary: `${ip} is a ${classification} IPv4 address.`,
      severity: classification.startsWith('Public') ? 'Info' : 'Low',
      parsed: {
        ipAddress: ip,
        version: 'IPv4',
        classification,
        binary,
        hex: '0x' + octets.map((o) => o.toString(16).padStart(2, '0')).join(''),
      },
      recommendations: [
        classification.startsWith('Public')
          ? 'Verify this external IP against threat intelligence if seen in inbound/outbound logs.'
          : 'Internal/non-routable IP; check local asset inventory.',
      ],
    };
  }

  if (ip.includes(':')) {
    const isLoopback = ip === '::1';
    const isLinkLocal = ip.toLowerCase().startsWith('fe80:');
    const isUniqueLocal = ip.toLowerCase().startsWith('fc') || ip.toLowerCase().startsWith('fd');
    const classification = isLoopback
      ? 'Loopback (::1)'
      : isLinkLocal
        ? 'Link-Local (fe80::/10)'
        : isUniqueLocal
          ? 'Unique Local (fc00::/7)'
          : 'Global Unicast / Public';
    return {
      summary: `${ip} is a ${classification} IPv6 address.`,
      severity: 'Info',
      parsed: { ipAddress: ip, version: 'IPv6', classification },
      recommendations: ['Ensure IPv6 firewall rules mirror IPv4 policies.'],
    };
  }

  throw new Error('Invalid IP address format.');
}

export function calculateSubnet(rawIp, rawCidr) {
  const ip = (rawIp || '').trim();
  const cidr = Number(rawCidr);
  const m = ip.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!m) throw new Error('Enter a valid IPv4 address.');
  const octets = m.slice(1).map(Number);
  if (octets.some((o) => o < 0 || o > 255)) throw new Error('IPv4 octets must be 0–255.');
  if (Number.isNaN(cidr) || cidr < 0 || cidr > 32) throw new Error('CIDR prefix must be between 0 and 32.');

  const ipInt = ((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0;
  const maskInt = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
  const wildcardInt = (~maskInt) >>> 0;
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | wildcardInt) >>> 0;

  const toIp = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
  const totalAddresses = Math.pow(2, 32 - cidr);
  const usableHosts = cidr >= 31 ? (cidr === 32 ? 1 : 2) : Math.max(0, totalAddresses - 2);

  return {
    summary: `Subnet ${toIp(networkInt)}/${cidr} has ${usableHosts.toLocaleString()} usable hosts.`,
    severity: 'Info',
    parsed: {
      networkAddress: toIp(networkInt),
      broadcastAddress: toIp(broadcastInt),
      subnetMask: toIp(maskInt),
      wildcardMask: toIp(wildcardInt),
      firstUsable: cidr >= 31 ? toIp(networkInt) : toIp(networkInt + 1),
      lastUsable: cidr >= 31 ? toIp(broadcastInt) : toIp(broadcastInt - 1),
      totalAddresses,
      usableHosts,
      binaryMask: maskInt.toString(2).padStart(32, '0').match(/.{8}/g).join('.'),
    },
    recommendations: ['Use least-privilege subnetting to segment critical servers from user workstations.'],
  };
}

const COMMON_PORTS = {
  21: { service: 'FTP', proto: 'TCP', risk: 'High', note: 'Cleartext credentials; prefer SFTP/FTPS.' },
  22: { service: 'SSH', proto: 'TCP', risk: 'Medium', note: 'Use key-based auth and disable root login.' },
  23: { service: 'Telnet', proto: 'TCP', risk: 'Critical', note: 'Unencrypted remote shell; disable immediately.' },
  25: { service: 'SMTP', proto: 'TCP', risk: 'Medium', note: 'Enforce TLS and SPF/DKIM/DMARC.' },
  53: { service: 'DNS', proto: 'TCP/UDP', risk: 'Medium', note: 'Restrict zone transfers and recursion.' },
  80: { service: 'HTTP', proto: 'TCP', risk: 'Medium', note: 'Redirect to HTTPS (443).' },
  443: { service: 'HTTPS', proto: 'TCP', risk: 'Low', note: 'Use TLS 1.2+ with strong ciphers.' },
  445: { service: 'SMB', proto: 'TCP', risk: 'Critical', note: 'Never expose SMB to the public internet.' },
  3306: { service: 'MySQL', proto: 'TCP', risk: 'High', note: 'Bind to localhost or private VPC only.' },
  3389: { service: 'RDP', proto: 'TCP/UDP', risk: 'High', note: 'Protect behind VPN and NLA + MFA.' },
};

export function analyzePort(portInput) {
  const port = Number(String(portInput || '').trim());
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('Enter a valid port number (1–65535).');
  }
  const info = COMMON_PORTS[port] || {
    service: 'Custom / Ephemeral',
    proto: 'TCP/UDP',
    risk: 'Info',
    note: 'Verify if this port is intentionally listening.',
  };
  return {
    summary: `Port ${port} (${info.service}) — Risk: ${info.risk}`,
    severity: info.risk === 'Critical' ? 'Critical' : info.risk === 'High' ? 'High' : 'Info',
    parsed: { port, ...info },
    recommendations: [info.note],
  };
}

export function analyzeHttpHeaders(raw) {
  const text = (raw || '').trim();
  if (!text) throw new Error('Paste raw HTTP response headers to analyze.');
  const lines = text.split(/\r?\n/).filter(Boolean);
  const headers = {};
  for (const line of lines) {
    const idx = line.indexOf(':');
    if (idx > 0) {
      headers[line.slice(0, idx).trim().toLowerCase()] = line.slice(idx + 1).trim();
    }
  }
  const required = [
    'content-security-policy',
    'strict-transport-security',
    'x-content-type-options',
    'x-frame-options',
    'referrer-policy',
    'permissions-policy',
  ];
  const present = required.filter((h) => headers[h]);
  const missing = required.filter((h) => !headers[h]);
  return {
    summary: `${present.length}/${required.length} recommended security headers present.`,
    severity: missing.length >= 3 ? 'High' : missing.length > 0 ? 'Medium' : 'Low',
    parsed: { presentHeaders: present, missingHeaders: missing, totalParsed: Object.keys(headers).length },
    recommendations: missing.map((h) => `Add the ${h} header to harden browser security.`),
  };
}

export function analyzeUrl(rawUrl) {
  const input = (rawUrl || '').trim();
  if (!input) throw new Error('Enter a URL to inspect.');
  let u;
  try {
    u = new URL(input);
  } catch {
    throw new Error('Invalid URL format. Include http:// or https://');
  }
  const warnings = [];
  if (u.protocol !== 'https:') warnings.push('URL does not use HTTPS.');
  if (u.hostname.startsWith('xn--')) warnings.push('Punycode (xn--) detected in hostname (possible homograph attack).');
  if (/\d+\.\d+\.\d+\.\d+/.test(u.hostname)) warnings.push('Raw IP address used instead of domain name.');
  if (u.username || u.password) warnings.push('Embedded credentials in URL.');

  return {
    summary: warnings.length ? `${warnings.length} suspicious indicator(s) found.` : 'No obvious URL anomalies detected.',
    severity: warnings.length ? 'Medium' : 'Low',
    parsed: {
      protocol: u.protocol,
      hostname: u.hostname,
      port: u.port || '(default)',
      pathname: u.pathname,
      queryParams: Object.fromEntries(u.searchParams.entries()),
      hash: u.hash || '(none)',
      warnings,
    },
    recommendations: warnings.length ? warnings : ['Always verify domain ownership before trusting links.'],
  };
}

export function decodeJwt(token) {
  const t = (token || '').trim();
  const parts = t.split('.');
  if (parts.length !== 3) throw new Error('Invalid JWT format. Expected 3 dot-separated parts.');
  const decodePart = (str) => {
    const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(b64));
  };
  try {
    const header = decodePart(parts[0]);
    const payload = decodePart(parts[1]);
    const nowSec = Math.floor(Date.now() / 1000);
    const expired = typeof payload.exp === 'number' ? payload.exp < nowSec : null;
    return {
      summary: `JWT decoded (alg: ${header.alg || 'unknown'}). Signature NOT verified.`,
      severity: header.alg === 'none' ? 'Critical' : 'Info',
      parsed: {
        header,
        payload,
        expired,
        verificationNote: 'Decoding only reads Base64URL claims; signature verification requires the secret/public key.',
      },
      recommendations: [
        'Never trust decoded JWT claims without verifying the cryptographic signature on the backend.',
      ],
    };
  } catch {
    throw new Error('Failed to Base64URL-decode JWT header or payload.');
  }
}

export function analyzeCookie(rawCookie) {
  const text = (rawCookie || '').trim();
  if (!text) throw new Error('Paste a Set-Cookie header value.');
  const lower = text.toLowerCase();
  const hasHttpOnly = lower.includes('httponly');
  const hasSecure = lower.includes('secure');
  const sameSiteMatch = lower.match(/samesite=(strict|lax|none)/i);
  const warnings = [];
  if (!hasHttpOnly) warnings.push('Missing HttpOnly (vulnerable to XSS cookie theft).');
  if (!hasSecure) warnings.push('Missing Secure flag (can be sent over HTTP).');
  if (!sameSiteMatch) warnings.push('Missing SameSite attribute (CSRF risk).');

  return {
    summary: warnings.length ? `${warnings.length} cookie security attribute(s) missing.` : 'Cookie has strong security flags.',
    severity: warnings.length >= 2 ? 'High' : warnings.length === 1 ? 'Medium' : 'Low',
    parsed: {
      httpOnly: hasHttpOnly,
      secure: hasSecure,
      sameSite: sameSiteMatch ? sameSiteMatch[1] : 'Missing',
      warnings,
    },
    recommendations: warnings.length ? warnings : ['Cookie attributes follow best practices.'],
  };
}

export function analyzeCors(rawHeaders) {
  const text = (rawHeaders || '').trim();
  if (!text) throw new Error('Paste CORS response headers.');
  const originMatch = text.match(/access-control-allow-origin:\s*(.+)/i);
  const credMatch = text.match(/access-control-allow-credentials:\s*(.+)/i);
  const origin = originMatch ? originMatch[1].trim() : '(not set)';
  const creds = credMatch ? credMatch[1].trim().toLowerCase() === 'true' : false;
  const warnings = [];
  if (origin === '*' && creds) warnings.push('CRITICAL: Wildcard origin (*) combined with Allow-Credentials: true.');
  else if (origin === '*') warnings.push('Wildcard origin (*) allows any site to read responses.');

  return {
    summary: warnings.length ? warnings[0] : `CORS origin set to ${origin}.`,
    severity: origin === '*' && creds ? 'Critical' : origin === '*' ? 'Medium' : 'Low',
    parsed: { allowOrigin: origin, allowCredentials: creds, warnings },
    recommendations: ['Restrict Access-Control-Allow-Origin to explicit trusted domains.'],
  };
}

export async function generateHashes(text) {
  if (!text) throw new Error('Enter text to hash.');
  const enc = new TextEncoder().encode(text);
  const algos = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];
  const results = {};
  for (const alg of algos) {
    const buf = await crypto.subtle.digest(alg, enc);
    results[alg] = Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return {
    summary: 'Generated SHA-1, SHA-256, SHA-384, and SHA-512 digests locally via WebCrypto.',
    severity: 'Info',
    parsed: results,
    recommendations: ['Use SHA-256 or SHA-512 for integrity checks; avoid SHA-1 for security-critical uses.'],
  };
}

export function identifyHash(rawHash) {
  const h = (rawHash || '').trim();
  if (!h) throw new Error('Paste a hash string to identify.');
  const len = h.length;
  const isHex = /^[a-f0-9]+$/i.test(h);
  const candidates = [];
  if (isHex && len === 32) candidates.push('MD5', 'NTLM');
  else if (isHex && len === 40) candidates.push('SHA-1');
  else if (isHex && len === 64) candidates.push('SHA-256');
  else if (isHex && len === 96) candidates.push('SHA-384');
  else if (isHex && len === 128) candidates.push('SHA-512');
  else if (h.startsWith('$2a$') || h.startsWith('$2b$')) candidates.push('bcrypt');
  else if (h.startsWith('$argon2')) candidates.push('Argon2');

  return {
    summary: candidates.length
      ? `Heuristic match: ${candidates.join(' / ')} (not guaranteed).`
      : 'Unknown or non-standard hash format.',
    severity: 'Info',
    parsed: { length: len, isHex, heuristicCandidates: candidates },
    recommendations: ['Hash identification is heuristic based on length and prefix.'],
  };
}

export function encodeDecode(mode, text) {
  if (!text) throw new Error('Enter input text.');
  let output = '';
  if (mode === 'base64_encode') output = btoa(unescape(encodeURIComponent(text)));
  else if (mode === 'base64_decode') output = decodeURIComponent(escape(atob(text.trim())));
  else if (mode === 'url_encode') output = encodeURIComponent(text);
  else if (mode === 'url_decode') output = decodeURIComponent(text);
  else if (mode === 'hex_encode') {
    output = Array.from(new TextEncoder().encode(text))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  } else if (mode === 'hex_decode') {
    const clean = text.replace(/\s+/g, '');
    if (clean.length % 2 !== 0) throw new Error('Invalid hex string length.');
    const bytes = clean.match(/.{2}/g).map((h) => parseInt(h, 16));
    output = new TextDecoder().decode(new Uint8Array(bytes));
  }
  return {
    summary: `Executed ${mode} successfully.`,
    severity: 'Info',
    parsed: { mode, output },
    recommendations: ['Remember that encoding (Base64/Hex/URL) is NOT encryption.'],
  };
}

export function analyzePasswordStrength(pw) {
  if (!pw) throw new Error('Enter a password to evaluate locally.');
  let pool = 0;
  if (/[a-z]/.test(pw)) pool += 26;
  if (/[A-Z]/.test(pw)) pool += 26;
  if (/[0-9]/.test(pw)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) pool += 32;
  const entropy = Math.round(pw.length * Math.log2(Math.max(1, pool)));
  const weaknesses = [];
  if (pw.length < 12) weaknesses.push('Length is under 12 characters.');
  if (/(.)\1{2,}/.test(pw)) weaknesses.push('Contains repeated characters.');
  if (/1234|abcd|qwerty|password/i.test(pw)) weaknesses.push('Contains common/sequential pattern.');

  const level = entropy >= 75 && weaknesses.length === 0 ? 'Strong' : entropy >= 50 ? 'Moderate' : 'Weak';
  return {
    summary: `Strength: ${level} (~${entropy} bits of entropy). Evaluated 100% locally.`,
    severity: level === 'Weak' ? 'High' : level === 'Moderate' ? 'Medium' : 'Low',
    parsed: { length: pw.length, estimatedEntropyBits: entropy, strength: level, weaknesses },
    recommendations: ['Use a 14+ character passphrase or password manager.'],
  };
}

export function generateSecurePassword(length = 16) {
  const len = Math.min(64, Math.max(8, Number(length) || 16));
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*()-_=+';
  const arr = new Uint32Array(len);
  crypto.getRandomValues(arr);
  const password = Array.from(arr, (n) => chars[n % chars.length]).join('');
  return {
    summary: `Generated ${len}-character CSPRNG password locally.`,
    severity: 'Info',
    parsed: { password, length: len },
    recommendations: ['Store generated passwords in a secure password manager.'],
  };
}

export function analyzeLogsLocal(rawLogs) {
  const text = (rawLogs || '').trim();
  if (!text) throw new Error('Paste log entries to analyze.');
  const lines = text.split(/\r?\n/).filter(Boolean);
  const ips = new Set();
  let failedLogins = 0;
  let errors = 0;
  const suspicious = [];

  for (const line of lines) {
    const ipMatches = line.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g);
    if (ipMatches) ipMatches.forEach((ip) => ips.add(ip));
    if (/failed|invalid|unauthorized|denied/i.test(line)) {
      failedLogins += 1;
      suspicious.push(line);
    }
    if (/error|critical|alert|fatal/i.test(line)) errors += 1;
  }

  return {
    summary: `Parsed ${lines.length} log lines: ${failedLogins} failed/denied events, ${ips.size} unique IPs.`,
    severity: failedLogins >= 3 ? 'High' : failedLogins > 0 ? 'Medium' : 'Low',
    parsed: {
      totalLines: lines.length,
      failedLogins,
      errorEvents: errors,
      uniqueIps: Array.from(ips),
      suspiciousLines: suspicious.slice(0, 20),
    },
    recommendations: failedLogins >= 3 ? ['Investigate repeated failed logins for brute-force activity.'] : ['No brute-force spike detected.'],
  };
}

export function analyzeEmailHeadersLocal(raw) {
  const text = (raw || '').trim();
  if (!text) throw new Error('Paste raw email headers.');
  const getHeader = (name) => {
    const m = text.match(new RegExp(`^${name}:\\s*(.+)$`, 'im'));
    return m ? m[1].trim() : '(not found)';
  };
  const spf = /spf=pass/i.test(text) ? 'pass' : /spf=fail/i.test(text) ? 'fail' : 'unknown';
  const dkim = /dkim=pass/i.test(text) ? 'pass' : /dkim=fail/i.test(text) ? 'fail' : 'unknown';
  const dmarc = /dmarc=pass/i.test(text) ? 'pass' : /dmarc=fail/i.test(text) ? 'fail' : 'unknown';

  return {
    summary: `SPF: ${spf}, DKIM: ${dkim}, DMARC: ${dmarc}`,
    severity: spf === 'fail' || dmarc === 'fail' ? 'High' : 'Low',
    parsed: {
      from: getHeader('From'),
      to: getHeader('To'),
      returnPath: getHeader('Return-Path'),
      spf,
      dkim,
      dmarc,
    },
    recommendations:
      spf === 'fail' || dmarc === 'fail'
        ? ['Treat this email as potential spoofing/phishing.']
        : ['Authentication headers passed.'],
  };
}

export function analyzeSecureCodeLocal(code) {
  const text = (code || '').trim();
  if (!text) throw new Error('Paste a code snippet for static pattern inspection.');
  const findings = [];
  if (/\beval\s*\(/.test(text)) findings.push('Use of eval() can lead to arbitrary code execution.');
  if (/innerHTML\s*=/.test(text)) findings.push('Direct innerHTML assignment risks Cross-Site Scripting (XSS).');
  if (/SELECT\s+.*\+\s*/i.test(text)) findings.push('String concatenation in SQL query risks SQL Injection.');
  if (/(password|api_key|secret)\s*=\s*['"][^'"]+['"]/i.test(text)) findings.push('Potential hardcoded secret detected.');

  return {
    summary: findings.length
      ? `${findings.length} insecure pattern(s) flagged (static heuristic).`
      : 'No common insecure patterns matched.',
    severity: findings.length ? 'High' : 'Low',
    parsed: { findings },
    recommendations: ['Static pattern checks are educational; use full SAST/DAST in CI/CD.'],
  };
}
