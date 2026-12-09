/**
 * Student-facing lesson content for Module 03, Lesson 04 (cs-m03-l04),
 * stored in MongoDB `Lesson` collection via seedDatabase.js and served via
 * GET /api/progress/lesson/:lessonId/content.
 * Contains ZERO answer keys or grading rubrics.
 */

export const M03_L4_LESSON_CONTENT = {
  lessonSlug: 'cs-m03-l04',
  lessonNumber: 4,
  title: 'Essential Linux Security Utilities',
  estimatedTime: '75–100 min',
  difficulty: 'Beginner to Intermediate',
  xp: 150,
  prerequisites: [
    'M03 L1–L3 — Linux OS, Filesystem, Users/Permissions, Networking & Bash Automation',
  ],
  objectives: [
    'Audit users, groups, and privilege boundaries using id, groups, getent, who, last, lastb (noting distro/privilege differences), and sudo -l.',
    'Inspect file permissions, POSIX ACLs (getfacl/setfacl), and metadata (stat, file, lsattr) without masking errors via || true.',
    'Generate, compare, and interpret cryptographic file-integrity baselines (sha256sum -c) while understanding local-baseline tampering risks.',
    'Investigate processes, open files, and services using ps, lsof, fuser, and systemctl.',
    'Analyze authentication and system logs using journalctl, grep, awk, sort, and uniq -c, and execute a guarded defensive audit.',
  ],
  slides: [
    {
      id: 1,
      eyebrow: 'Slide 01 · Security Utilities',
      title: 'Essential Linux Security Utilities Overview',
      subtitle: 'Identity, permissions, integrity, processes, and logs in one toolkit.',
      badge: 'Module 03 · L04',
      narration:
        'Linux ships powerful built-in utilities for defensive auditing. Distinguishing missing tools, permission errors, and empty results is essential for accurate triage.',
      keyPoints: [
        'Avoid unnecessary || true that hides meaningful command failures',
        'Distinguish missing tools (command not found) from permission denied',
        'Never expose /etc/shadow contents during routine audits',
      ],
    },
    {
      id: 2,
      eyebrow: 'Slide 02 · Identity & Privileges',
      title: 'User, Group & Privilege Auditing',
      subtitle: 'id, getent, who, last, lastb, and sudo -l.',
      badge: 'Identity Audit',
      narration:
        'Use getent passwd/group to query NSS account databases, who/last for active and historical logins, lastb (root-restricted, distro-dependent) for failed logins, and sudo -l for invoking-user privileges.',
      keyPoints: [
        'getent queries both local files and configured directory services',
        'lastb requires elevated privileges and /var/log/btmp',
        'Unexpected UID 0 or sudo entries are leads requiring correlation',
      ],
    },
    {
      id: 3,
      eyebrow: 'Slide 03 · Permissions & Integrity',
      title: 'ACLs, Metadata & SHA-256 Baselines',
      subtitle: 'stat, file, getfacl, and sha256sum -c verification.',
      badge: 'Integrity',
      narration:
        'Generate an initial sha256sum baseline, compare later with sha256sum -c, and interpret legitimate updates vs. unexplained changes. Locally stored baselines can be modified by an attacker with sufficient privileges.',
      keyPoints: [
        'sha256sum file > baseline.sha256; sha256sum -c baseline.sha256',
        'Store trusted baselines off-host or read-only when possible',
        'SUID/SGID findings require contextual package verification',
      ],
    },
    {
      id: 4,
      eyebrow: 'Slide 04 · Processes & Logs',
      title: 'lsof, fuser, systemctl & journalctl',
      subtitle: 'Correlating open files, sockets, services, and logs.',
      badge: 'IR & Logs',
      narration:
        'lsof and fuser (availability varies by distro) map open files and sockets to PIDs. Combine with systemctl and journalctl/grep/awk/sort/uniq -c for structured log analysis.',
      keyPoints: [
        'lsof -i / fuser may need installation or root for all PIDs',
        'journalctl -u ssh (or sshd) filters service-specific logs',
        'Guarded cleanup validates exact lab paths before removal',
      ],
    },
  ],
  topics: [
    {
      id: 't1',
      badge: 'T1',
      title: 'Linux Security Utilities Overview',
      subtitle: 'Built-in defensive toolkit and distinguishing errors from empty results',
      paragraphs: [
        'Linux security auditing relies on native utilities across five pillars: identity (`id`, `getent`, `who`, `last`, `sudo -l`), permissions/metadata (`stat`, `file`, `getfacl`, `find`), cryptographic integrity (`sha256sum`), process/file mapping (`ps`, `lsof`, `fuser`, `systemctl`), and log analysis (`journalctl`, `grep`, `awk`, `sort`, `uniq`).',
        'Always distinguish three outcomes: a missing tool (`command not found`—availability of `lastb`, `lsof`, `fuser`, `setfacl`, and `systemctl` varies by distribution), a permission error (`Permission denied`), and a legitimate empty result. Avoid appending `|| true` blindly, as it masks real failures.',
      ],
      diagram: {
        title: 'Diagram 1: Security Auditing Workflow',
        caption: 'Five-pillar Linux security auditing workflow from identity to log correlation.',
        svg: `<svg viewBox="0 0 760 135" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Security auditing workflow">
  <rect width="760" height="135" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 1 · Five-Pillar Linux Security Audit</text>
  <rect x="24" y="46" width="130" height="62" rx="8" fill="#111827" stroke="#22d3ee"/><text x="89" y="80" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700">1. Identity</text>
  <rect x="170" y="46" width="130" height="62" rx="8" fill="#111827" stroke="#38bdf8"/><text x="235" y="80" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">2. Perms/ACLs</text>
  <rect x="316" y="46" width="130" height="62" rx="8" fill="#111827" stroke="#34d399"/><text x="381" y="80" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">3. Integrity</text>
  <rect x="462" y="46" width="130" height="62" rx="8" fill="#111827" stroke="#fb923c"/><text x="527" y="80" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700">4. Processes</text>
  <rect x="608" y="46" width="128" height="62" rx="8" fill="#111827" stroke="#a855f7"/><text x="672" y="80" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="700">5. Logs</text>
</svg>`,
      },
    },
    {
      id: 't2',
      badge: 'T2',
      title: 'User, Group & Privilege Auditing',
      subtitle: 'getent, who, last, lastb, and sudo -l without exposing /etc/shadow',
      paragraphs: [
        'Use `id`, `groups`, and `getent passwd` / `getent group` to inspect accounts and group memberships. Check active sessions with `who` or `w`, successful login history with `last`, and failed login history with `sudo lastb` (requires `/var/log/btmp` and root privileges, and may not be enabled on all distributions). Never print or expose `/etc/shadow` contents during audits.',
      ],
      diagram: {
        title: 'Diagram 2: User and Privilege Inspection',
        caption: 'Correlate account databases, login history, and sudo -l scope.',
        svg: `<svg viewBox="0 0 760 135" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="User and privilege inspection">
  <rect width="760" height="135" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 2 · Identity &amp; Privilege Audit Sources</text>
  <rect x="24" y="46" width="225" height="64" rx="8" fill="#111827" stroke="#22d3ee"/><text x="136" y="74" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="monospace">getent passwd / group</text><text x="136" y="94" text-anchor="middle" fill="#94a3b8" font-size="10">No /etc/shadow exposure</text>
  <rect x="268" y="46" width="225" height="64" rx="8" fill="#111827" stroke="#fb923c"/><text x="380" y="74" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="700" font-family="monospace">who · last · sudo lastb</text><text x="380" y="94" text-anchor="middle" fill="#94a3b8" font-size="10">Session &amp; auth history</text>
  <rect x="512" y="46" width="224" height="64" rx="8" fill="#111827" stroke="#34d399"/><text x="624" y="74" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="monospace">sudo -l</text><text x="624" y="94" text-anchor="middle" fill="#94a3b8" font-size="10">Invoking user sudo scope</text>
</svg>`,
      },
    },
    {
      id: 't3',
      badge: 'T3',
      title: 'File Permissions, ACLs & Metadata',
      subtitle: 'stat, file, getfacl/setfacl, and contextual SUID/SGID investigation',
      paragraphs: [
        'Use `stat` for timestamps (mtime/ctime/atime), inode, and octal/symbolic mode; `file` for magic-byte type verification; and `getfacl` / `setfacl` (from the `acl` package, which may need installation) for POSIX ACLs. Remember that SUID/SGID entries require contextual investigation against package managers—not every SUID binary is malicious.',
      ],
      diagrams: [
        {
          title: 'Diagram 3: File Permissions and ACLs',
          caption: 'Combine stat metadata with getfacl to see both standard modes and extended ACLs.',
          svg: `<svg viewBox="0 0 760 130" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="File permissions and ACLs">
  <rect width="760" height="130" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 3 · Metadata &amp; ACL Inspection</text>
  <rect x="24" y="44" width="225" height="62" rx="8" fill="#111827" stroke="#22d3ee"/><text x="136" y="78" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="monospace">stat &lt;file&gt;</text>
  <rect x="268" y="44" width="225" height="62" rx="8" fill="#111827" stroke="#38bdf8"/><text x="380" y="78" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700" font-family="monospace">file &lt;file&gt;</text>
  <rect x="512" y="44" width="224" height="62" rx="8" fill="#111827" stroke="#a855f7"/><text x="624" y="78" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="700" font-family="monospace">getfacl / setfacl</text>
</svg>`,
        },
        {
          title: 'Diagram 4: SUID, SGID and Sticky-Bit Comparison',
          caption: 'Special permission bits alter effective execution identity, group inheritance, and /tmp deletion.',
          svg: `<svg viewBox="0 0 760 130" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SUID SGID and sticky bit comparison">
  <rect width="760" height="130" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 4 · SUID (4000) · SGID (2000) · Sticky (1000)</text>
  <rect x="24" y="44" width="225" height="62" rx="8" fill="#111827" stroke="#f87171"/><text x="136" y="78" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="700">SUID: Owner UID on exec</text>
  <rect x="268" y="44" width="225" height="62" rx="8" fill="#111827" stroke="#38bdf8"/><text x="380" y="78" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">SGID: Group / Dir inherit</text>
  <rect x="512" y="44" width="224" height="62" rx="8" fill="#111827" stroke="#34d399"/><text x="624" y="78" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">Sticky: /tmp delete guard</text>
</svg>`,
        },
      ],
    },
    {
      id: 't4',
      badge: 'T4',
      title: 'File Integrity & Cryptographic Verification',
      subtitle: 'Generating baselines, comparing checksums, and off-host trust limits',
      paragraphs: [
        'Cryptographic hashes (`sha256sum`) detect unauthorized file modifications. Workflow: (1) generate an initial baseline (`sha256sum target.conf > baseline.sha256`), (2) later verify with `sha256sum -c baseline.sha256` (outputs `OK` or `FAILED`), and (3) distinguish legitimate package/config updates from unexplained changes.',
        'Security limitation: locally stored integrity baselines can be modified by an attacker who gains sufficient privileges on that host. Store trusted baselines off-host or on immutable/read-only media.',
      ],
      diagram: {
        title: 'Diagram 5: File Integrity Verification',
        caption: 'Generate baseline → verify with sha256sum -c → investigate FAILED mismatches.',
        svg: `<svg viewBox="0 0 760 130" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="File integrity verification">
  <rect width="760" height="130" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 5 · SHA-256 Baseline &amp; Verification</text>
  <rect x="24" y="44" width="225" height="62" rx="8" fill="#111827" stroke="#22d3ee"/><text x="136" y="78" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700" font-family="monospace">sha256sum &gt; baseline</text>
  <rect x="268" y="44" width="225" height="62" rx="8" fill="#111827" stroke="#34d399"/><text x="380" y="78" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="monospace">sha256sum -c baseline</text>
  <rect x="512" y="44" width="224" height="62" rx="8" fill="#111827" stroke="#fb923c"/><text x="624" y="78" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700">OK vs. FAILED (Triage)</text>
</svg>`,
        },
      codeBlocks: [
        {
          title: 'Complete File Integrity Baseline & Comparison Workflow',
          code: `# 1. Generate initial baseline
sha256sum app.conf > baseline.sha256

# 2. Verify unchanged state (prints: app.conf: OK)
sha256sum -c baseline.sha256

# 3. After controlled edit, re-verify (prints: app.conf: FAILED)
sha256sum -c baseline.sha256`,
        },
      ],
    },
    {
      id: 't5',
      badge: 'T5',
      title: 'Process, Service & System Inspection',
      subtitle: 'ps, lsof, fuser, and systemctl with privilege and distro awareness',
      paragraphs: [
        'Use `ps -ef` / `ps aux` to inspect processes, `lsof` (list open files and sockets, e.g. `sudo lsof -i :22`) and `fuser` to map files/ports to PIDs (noting `lsof`/`fuser` may not be installed by default), and `systemctl status` on systemd-based hosts.',
      ],
      diagram: {
        title: 'Diagram 6: Process and Service Investigation',
        caption: 'Map listening sockets or open files to PIDs, /proc executables, and systemd units.',
        svg: `<svg viewBox="0 0 760 130" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Process and service investigation">
  <rect width="760" height="130" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 6 · Process &amp; Open-File Mapping</text>
  <rect x="24" y="44" width="225" height="62" rx="8" fill="#111827" stroke="#22d3ee"/><text x="136" y="78" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700" font-family="monospace">ps -ef / /proc/&lt;pid&gt;</text>
  <rect x="268" y="44" width="225" height="62" rx="8" fill="#111827" stroke="#fb923c"/><text x="380" y="78" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700" font-family="monospace">lsof -i · fuser</text>
  <rect x="512" y="44" width="224" height="62" rx="8" fill="#111827" stroke="#34d399"/><text x="624" y="78" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="monospace">systemctl status</text>
</svg>`,
      },
    },
    {
      id: 't6',
      badge: 'T6',
      title: 'Security Log Analysis',
      subtitle: 'journalctl, grep, awk, sort, and uniq -c pipelines',
      paragraphs: [
        'Combine `journalctl -u ssh -n 50` (or `/var/log/auth.log` / `/var/log/secure`) with `grep`, `awk`, `sort`, and `uniq -c` to summarize repeated events without jumping to conclusions.',
      ],
      diagram: {
        title: 'Diagram 7: Security Log Analysis Pipeline',
        caption: 'Filter logs with journalctl/grep, extract fields with awk, and count with sort | uniq -c.',
        svg: `<svg viewBox="0 0 760 130" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Security log analysis pipeline">
  <rect width="760" height="130" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 7 · Log Filtering &amp; Frequency Pipeline</text>
  <rect x="24" y="44" width="165" height="62" rx="8" fill="#111827" stroke="#22d3ee"/><text x="106" y="78" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700" font-family="monospace">journalctl / grep</text>
  <rect x="206" y="44" width="165" height="62" rx="8" fill="#111827" stroke="#38bdf8"/><text x="288" y="78" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700" font-family="monospace">awk (extract)</text>
  <rect x="388" y="44" width="165" height="62" rx="8" fill="#111827" stroke="#fb923c"/><text x="470" y="78" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700" font-family="monospace">sort | uniq -c</text>
  <rect x="570" y="44" width="166" height="62" rx="8" fill="#111827" stroke="#34d399"/><text x="653" y="78" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">Correlate Leads</text>
</svg>`,
      },
    },
    {
      id: 't7',
      badge: 'T7',
      title: 'Guided Defensive Security Audit',
      subtitle: 'Combining identity, ACLs, integrity, processes, and logs safely',
      paragraphs: [
        'An integrated defensive audit correlates identity (`id`, `sudo -l`), permissions (`stat`, `getfacl`), integrity (`sha256sum -c`), processes (`ps`, `lsof`), and logs (`journalctl`) before documenting findings.',
      ],
      diagram: {
        title: 'Diagram 8: Integrated Defensive Audit',
        caption: 'Synthesize identity, permissions, integrity, processes, and logs into verified findings.',
        svg: `<svg viewBox="0 0 760 130" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Integrated defensive audit">
  <rect width="760" height="130" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 8 · Integrated Host Security Audit</text>
  <rect x="24" y="44" width="225" height="62" rx="8" fill="#111827" stroke="#22d3ee"/><text x="136" y="78" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700">Identity + Perms + Integrity</text>
  <rect x="268" y="44" width="225" height="62" rx="8" fill="#111827" stroke="#fb923c"/><text x="380" y="78" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700">Processes + Logs</text>
  <rect x="512" y="44" width="224" height="62" rx="8" fill="#111827" stroke="#34d399"/><text x="624" y="78" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">Documented Findings</text>
</svg>`,
      },
    },
  ],
  lab: {
    title: 'Guided Defensive Lab (3 Exercises + Guarded Cleanup)',
    environment: 'Authorized local Linux VM only',
    safetyNote: 'Validate exact lab path ~/m03_l04_lab before cleanup. Never use broad or unvalidated deletion paths.',
    steps: [
      {
        step: 1,
        title: 'Exercise 1 — Identity & Privilege Audit',
        command: 'mkdir -p ~/m03_l04_lab && cd ~/m03_l04_lab && id && getent passwd "$USER" && sudo -l',
        explanation: 'Inspect your UID/GID, NSS account entry (without /etc/shadow), and sudo scope.',
      },
      {
        step: 2,
        title: 'Exercise 2 — File Integrity Baseline & Comparison',
        command: 'echo "port=22" > app.conf && sha256sum app.conf > baseline.sha256 && sha256sum -c baseline.sha256 && echo "port=2222" >> app.conf && sha256sum -c baseline.sha256',
        explanation: 'Observe OK before modification and FAILED after modification.',
      },
      {
        step: 3,
        title: 'Exercise 3 — Guarded Lab Cleanup',
        command: 'LAB_DIR="$HOME/m03_l04_lab" && [[ "$PWD" == "$LAB_DIR" ]] && cd "$HOME" && rm -rf -- "$LAB_DIR"',
        explanation: 'Validates exact $LAB_DIR path before removing only files created by this lesson.',
      },
    ],
  },
  connections: [
    { title: 'Completing Module 03 (Linux for Hackers)', description: 'Prepares you for Module 04 (Programming for Security) and live DFIR/SOC triage.' },
  ],
  revisionNotes: [
    'Distinguish missing tools, permission errors, and empty results; avoid masking errors with || true.',
    'Never expose /etc/shadow; use getent passwd/group and sudo -l.',
    'sha256sum -c verifies integrity baselines; store baselines off-host to prevent local tampering.',
    'Validate exact lab paths before cleanup.',
  ],
  glossary: [
    { term: 'getent', definition: 'Queries Name Service Switch (NSS) databases like passwd and group.' },
    { term: 'last / lastb', definition: 'Displays successful (wtmp) and failed (btmp, root-only) login history.' },
    { term: 'stat / file', definition: 'Inspects inode metadata/timestamps and magic-byte file types.' },
    { term: 'getfacl / setfacl', definition: 'Reads and modifies POSIX Access Control Lists.' },
    { term: 'sha256sum', definition: 'Computes and verifies (-c) SHA-256 cryptographic file hashes.' },
    { term: 'lsof / fuser', definition: 'Maps open files and network sockets to owning PIDs.' },
    { term: 'journalctl', definition: 'Queries systemd journal logs.' },
    { term: 'awk / sort / uniq -c', definition: 'Extracts fields, sorts lines, and counts unique occurrences.' },
  ],
  exercises: [
    'Explain why `|| true` can hide important audit failures.',
    'Demonstrate generating and verifying a `sha256sum` baseline.',
    'Explain why a local `baseline.sha256` file cannot be trusted if root was compromised.',
  ],
  references: [
    { title: 'GNU Coreutils — sha256sum, stat, sort, uniq', url: 'https://www.gnu.org/software/coreutils/manual/' },
    { title: 'Linux man-pages — getent(1), lsof(8), fuser(1), getfacl(1), journalctl(1)', url: 'https://www.kernel.org/doc/man-pages/' },
  ],
};
