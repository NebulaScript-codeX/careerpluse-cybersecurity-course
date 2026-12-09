/**
 * Student-facing lesson content for Module 03, Lesson 02 (cs-m03-l02),
 * stored in MongoDB `Lesson` collection via seedDatabase.js and served via
 * GET /api/progress/lesson/:lessonId/content.
 * Contains ZERO answer keys or grading rubrics.
 */

export const M03_L2_LESSON_CONTENT = {
  lessonSlug: 'cs-m03-l02',
  lessonNumber: 2,
  title: 'Linux Users, Groups, Permissions & Privilege Management',
  estimatedTime: '90–120 min',
  difficulty: 'Beginner to Intermediate',
  xp: 150,
  prerequisites: [
    'M03 L1 — Linux Fundamentals for Cybersecurity: Operating System, Filesystem & Command Line',
  ],
  objectives: [
    'Manage Linux users, primary/supplementary groups, UIDs/GIDs, and account databases (/etc/passwd, /etc/group, /etc/shadow).',
    'Apply file vs. directory ownership and permissions (rwx, octal, umask), including why directory traversal requires execute (x).',
    'Explain SUID, SGID, Sticky Bit, and POSIX ACLs (getfacl/setfacl), noting filesystem/script execution nuances.',
    'Audit sudoers policies (visudo, sudo -l) and evaluate privilege escalation risks without treating every SUID binary as malicious.',
    'Perform safe permission auditing and Linux hardening inside a controlled local VM.',
  ],
  slides: [
    {
      id: 1,
      eyebrow: 'Slide 01 · Identity',
      title: 'Users, Groups, UIDs & Account Databases',
      subtitle: 'UID 0 (root), standard users, system accounts, and shadow storage.',
      badge: 'Module 03 · L02',
      narration:
        'Linux enforces access control around numeric UIDs and GIDs. Root is UID 0, standard users typically start at UID 1000, and service accounts run with lower UIDs. Password hashes live in /etc/shadow.',
      keyPoints: [
        'UID 0 = root; standard users ≥ 1000; system accounts < 1000',
        'A non-interactive shell (/usr/sbin/nologin) reduces login risk but is not a complete control',
        'Every user has one primary group and zero or more supplementary groups',
      ],
    },
    {
      id: 2,
      eyebrow: 'Slide 02 · Permissions',
      title: 'Ownership, rwx, Octal & Directory Traversal',
      subtitle: 'Why write permission alone on a directory does not allow entry without execute (x).',
      badge: 'Permissions',
      narration:
        'On files, r/w/x control reading, modifying, and executing. On directories, r lists entries, w creates/renames/deletes entries, and x is required to traverse into the directory.',
      keyPoints: [
        'Directory write (w) without execute (x) blocks traversal',
        'chmod 750 = rwxr-x---; chmod 600 = rw------- (SSH private keys)',
        'umask 022 typically yields 644 files and 755 directories',
      ],
    },
    {
      id: 3,
      eyebrow: 'Slide 03 · Special Bits & ACLs',
      title: 'SUID, SGID, Sticky Bit & POSIX ACLs',
      subtitle: 'Privilege elevation bits, directory group inheritance, and per-user ACLs.',
      badge: 'SUID · SGID · ACL',
      narration:
        'SUID on compiled executables changes effective UID to the file owner (execution behavior varies for scripts and mount options like nosuid). SGID differs between executables and directories. Sticky bit restricts deletion in /tmp.',
      keyPoints: [
        'SUID (4000): effective UID = owner (varies for scripts/filesystems)',
        'SGID (2000): effective GID on binaries; group inheritance on directories',
        'ACLs (getfacl/setfacl) grant granular per-user or per-group access',
      ],
    },
    {
      id: 4,
      eyebrow: 'Slide 04 · Sudo & Escalation',
      title: 'Sudo Security & Privilege Escalation Risks',
      subtitle: 'visudo syntax validation, sudo -l scope, and wildcards/NOPASSWD risks.',
      badge: 'Sudo Security',
      narration:
        'Always edit /etc/sudoers with visudo to prevent syntax lockouts. sudo -l displays permissions applicable to the invoking user. Broad NOPASSWD rules or shell-capable binaries in sudoers create escalation paths.',
      keyPoints: [
        'visudo validates syntax before saving /etc/sudoers',
        'sudo -l lists allowed commands for the invoking user',
        'Avoid granting sudo to editors/interpreters (vim, python, find) without strict scoping',
      ],
    },
    {
      id: 5,
      eyebrow: 'Slide 05 · Auditing',
      title: 'Permission Auditing & Hardening',
      subtitle: 'Finding SUID/SGID and world-writable files as investigation leads.',
      badge: 'Auditing',
      narration:
        'Use find to locate SUID/SGID binaries and world-writable files. Remember: SUID/SGID and world-writable results are investigation leads—not automatic evidence of compromise.',
      keyPoints: [
        'Not every SUID executable is malicious (e.g., sudo, passwd)',
        'Correlate unexpected SUID binaries with package managers & timestamps',
        'Enforce least privilege, 600 SSH keys, and regular account reviews',
      ],
    },
    {
      id: 6,
      eyebrow: 'Slide 06 · Guided Lab',
      title: 'Local VM Identity, Permission & Sudo Audit Lab',
      subtitle: 'Safe hands-on inspection inside a controlled local VM.',
      badge: 'Hands-On Lab',
      narration:
        'Inspect your UID/GID, test directory traversal vs. read/write, check sudo -l, and run a read-only SUID audit in your local VM.',
      keyPoints: [
        'Work strictly inside a controlled local VM',
        'Direct assessment access (≥ 60% to pass & earn +150 XP)',
        'Retakes allowed without revoking completion',
      ],
    },
  ],
  topics: [
    {
      id: 'topic-1',
      badge: 'T1',
      title: 'Linux Users, Groups & Identity Management',
      subtitle: 'UID/GID, /etc/passwd, /etc/group, /etc/shadow, and service-account shells',
      paragraphs: [
        'Linux enforces access control using numeric User IDs (UIDs) and Group IDs (GIDs). The `root` superuser always has UID 0. Standard interactive users typically start at UID 1000, while system/service accounts occupy lower UIDs so daemons run with isolated privileges.',
        'Account metadata is stored in `/etc/passwd` (world-readable), group memberships in `/etc/group`, and password hashes in `/etc/shadow` (restricted). Assigning a non-interactive shell such as `/usr/sbin/nologin` or `/bin/false` to a service account reduces interactive login capability, though it is not a complete security control on its own (services can still be exploited via network sockets or file permissions).',
      ],
      table: {
        headers: ['File / Command', 'Purpose', 'Security Note'],
        rows: [
          ['/etc/passwd', 'Usernames, UID, GID, home dir, login shell', 'Does not store password hashes on modern systems'],
          ['/etc/shadow', 'Password hashes & aging policy', 'Restricted permissions; readable only by privileged accounts'],
          ['/etc/group', 'Group names, GIDs, supplementary members', 'Controls shared resource access'],
          ['id / whoami / groups', 'Inspect current UID, GID, and groups', 'Verify privilege context before auditing'],
        ],
      },
      diagrams: [
        {
          title: 'Diagram 1: Linux Identity & Account Database Model',
          caption: 'Numeric UIDs/GIDs map usernames and groups to kernel access-control checks.',
          svg: `<svg viewBox="0 0 760 145" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linux identity and account database model">
  <rect width="760" height="145" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 1 · UID / GID &amp; Account Databases</text>
  <rect x="24" y="44" width="225" height="80" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="136" y="68" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="700" font-family="monospace">/etc/passwd</text>
  <text x="136" y="90" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">UID · Primary GID · Shell</text>
  <rect x="268" y="44" width="225" height="80" rx="8" fill="#111827" stroke="#f87171"/>
  <text x="380" y="68" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="700" font-family="monospace">/etc/shadow</text>
  <text x="380" y="90" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Salted Hashes (Restricted)</text>
  <rect x="512" y="44" width="224" height="80" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="624" y="68" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700" font-family="monospace">/etc/group</text>
  <text x="624" y="90" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Primary &amp; Supplementary GIDs</text>
</svg>`,
        },
        {
          title: 'Diagram 2: UID Privilege Tiers',
          caption: 'UID 0 holds unrestricted kernel privilege; system accounts isolate daemons from standard users.',
          svg: `<svg viewBox="0 0 760 125" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="UID privilege tiers">
  <rect width="760" height="125" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 2 · Linux UID Tiers</text>
  <rect x="24" y="42" width="220" height="62" rx="8" fill="#450a0a" fill-opacity="0.4" stroke="#f87171"/>
  <text x="134" y="68" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="700" font-family="monospace">UID 0 (root)</text>
  <text x="134" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Full administrative privilege</text>
  <rect x="270" y="42" width="220" height="62" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="380" y="68" text-anchor="middle" fill="#fdba74" font-size="12" font-weight="700" font-family="monospace">UID 1–999 (System)</text>
  <text x="380" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Isolated service accounts</text>
  <rect x="516" y="42" width="220" height="62" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="626" y="68" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700" font-family="monospace">UID ≥ 1000 (Users)</text>
  <text x="626" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Standard interactive users</text>
</svg>`,
        },
      ],
    },
    {
      id: 'topic-2',
      badge: 'T2',
      title: 'Linux File Permissions & Ownership',
      subtitle: 'Owner/Group/Others, file vs. directory rwx, octal modes, and umask',
      paragraphs: [
        'Every file and directory has an owning user, an owning group, and three permission triads: Owner, Group, and Others. On regular files, `r` (4) reads data, `w` (2) modifies data, and `x` (1) executes. On directories, `r` lists filenames, `w` creates/renames/deletes entries, and `x` is required to traverse (`cd` or access paths inside) the directory—directory write permission alone does not allow traversal without `x`.',
        'Use `chmod` (symbolic like `u+x,o-rwx` or octal like `750`, `644`, `600`), `chown user:group file`, and `umask` (commonly `022`, yielding `644` files from `666` and `755` directories from `777`).',
      ],
      diagram: {
        title: 'Diagram 3: File vs. Directory Permission Semantics',
        caption: 'Directory execute (x) controls traversal; file execute (x) controls program execution.',
        svg: `<svg viewBox="0 0 760 140" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="File vs directory permission semantics">
  <rect width="760" height="140" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 3 · Regular File vs. Directory rwx</text>
  <rect x="24" y="42" width="340" height="78" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="40" y="64" fill="#67e8f9" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Regular File</text>
  <text x="40" y="86" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">r (4): Read content · w (2): Modify · x (1): Execute</text>
  <text x="40" y="106" fill="#94a3b8" font-size="10" font-family="monospace">chmod 600 id_ed25519  (rw-------)</text>
  <rect x="396" y="42" width="340" height="78" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="412" y="64" fill="#6ee7b7" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Directory</text>
  <text x="412" y="86" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">r: List · w: Create/Delete · x: Traverse (required)</text>
  <text x="412" y="106" fill="#94a3b8" font-size="10" font-family="monospace">chmod 750 /srv/app    (rwxr-x---)</text>
</svg>`,
      },
    },
    {
      id: 'topic-3',
      badge: 'T3',
      title: 'Advanced Permissions: SUID, SGID, Sticky Bit & ACL',
      subtitle: 'Special bits, script/filesystem nuances, and POSIX ACLs',
      paragraphs: [
        'SUID (`4000`) on compiled executables changes the effective user identity to the file owner during execution; however, execution behavior can vary for scripts (Linux commonly ignores SUID on interpreted scripts) and filesystems mounted with `nosuid`. SGID (`2000`) has different behavior on executable files (runs with group GID) versus directories (new files inherit the directory’s group). Sticky Bit (`1000`) on shared directories like `/tmp` restricts deletion or renaming of entries to the file owner, directory owner, or root.',
        'When standard Owner/Group/Others triads are too coarse, POSIX Access Control Lists (`getfacl`, `setfacl -m u:analyst:r-- file`) grant per-user or per-group permissions.',
      ],
      diagram: {
        title: 'Diagram 4: SUID, SGID, Sticky Bit & ACLs',
        caption: 'Special bits modify effective execution identity, directory inheritance, and shared deletion.',
        svg: `<svg viewBox="0 0 760 140" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SUID SGID Sticky Bit and ACLs">
  <rect width="760" height="140" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 4 · Special Bits &amp; POSIX ACLs</text>
  <rect x="24" y="42" width="170" height="78" rx="8" fill="#111827" stroke="#f87171"/>
  <text x="109" y="66" text-anchor="middle" fill="#fca5a5" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">SUID (4000)</text>
  <text x="109" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Effective UID = owner</text>
  <rect x="206" y="42" width="170" height="78" rx="8" fill="#111827" stroke="#38bdf8"/>
  <text x="291" y="66" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">SGID (2000)</text>
  <text x="291" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Exec GID / Dir inherit</text>
  <rect x="388" y="42" width="170" height="78" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="473" y="66" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Sticky (1000)</text>
  <text x="473" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Protects /tmp deletes</text>
  <rect x="570" y="42" width="166" height="78" rx="8" fill="#111827" stroke="#a855f7"/>
  <text x="653" y="66" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">POSIX ACLs</text>
  <text x="653" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="monospace">getfacl / setfacl</text>
</svg>`,
      },
    },
    {
      id: 'topic-4',
      badge: 'T4',
      title: 'Privilege Escalation Risks & Sudo Security',
      subtitle: 'visudo, sudo -l, NOPASSWD risks, and GTFOBins-style binary abuse',
      paragraphs: [
        'Always edit `/etc/sudoers` (or `/etc/sudoers.d/*`) using `visudo`, which locks the file and validates syntax before saving so a typo cannot break administrative access. Running `sudo -l` displays the sudo permissions applicable to the invoking user.',
        'Overly broad sudo rules—such as `ALL=(ALL) NOPASSWD: ALL` or granting sudo to shell-capable utilities (`vim`, `less`, `find`, `python3`)—allow trivial privilege escalation to root. Enforce least-privilege command paths and centralize sudoers logging.',
      ],
      diagrams: [
        {
          title: 'Diagram 5: Sudo Policy Evaluation Flow',
          caption: 'sudo checks /etc/sudoers and /etc/sudoers.d/, logs the attempt, and elevates only matching commands.',
          svg: `<svg viewBox="0 0 760 135" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sudo policy evaluation flow">
  <rect width="760" height="135" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 5 · Sudo Authorization &amp; Auditing</text>
  <rect x="24" y="46" width="165" height="64" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="106" y="74" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="monospace">sudo &lt;cmd&gt;</text>
  <text x="106" y="94" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Invoking user</text>
  <rect x="230" y="46" width="210" height="64" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="335" y="74" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="700" font-family="monospace">/etc/sudoers</text>
  <text x="335" y="94" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Edited via visudo</text>
  <rect x="480" y="46" width="256" height="64" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="608" y="74" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Scoped Exec + Audit Log</text>
  <text x="608" y="94" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">auth.log / secure / journald</text>
  <line x1="189" y1="78" x2="228" y2="78" stroke="#22d3ee" stroke-width="2"/>
  <line x1="440" y1="78" x2="478" y2="78" stroke="#fb923c" stroke-width="2"/>
</svg>`,
        },
        {
          title: 'Diagram 6: Common Privilege Escalation Paths',
          caption: 'Misconfigured sudoers, writable privileged scripts, and unexpected SUID binaries.',
          svg: `<svg viewBox="0 0 760 135" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Common privilege escalation paths">
  <rect width="760" height="135" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 6 · Privilege Escalation Risk Vectors</text>
  <rect x="24" y="44" width="225" height="68" rx="8" fill="#111827" stroke="#f87171"/>
  <text x="136" y="70" text-anchor="middle" fill="#fca5a5" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Overbroad Sudo</text>
  <text x="136" y="92" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">NOPASSWD / shell escapes</text>
  <rect x="268" y="44" width="225" height="68" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="380" y="70" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Writable Root Scripts</text>
  <text x="380" y="92" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Cron/systemd scripts 777/666</text>
  <rect x="512" y="44" width="224" height="68" rx="8" fill="#111827" stroke="#a855f7"/>
  <text x="624" y="70" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Unexpected SUID</text>
  <text x="624" y="92" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Non-package SUID binaries</text>
</svg>`,
        },
      ],
    },
    {
      id: 'topic-5',
      badge: 'T5',
      title: 'Linux Permission Auditing & Security Hardening',
      subtitle: 'Auditing SUID/SGID and world-writable files as leads, not automatic proof',
      paragraphs: [
        'Defenders audit permissions using `find / -perm -4000 2>/dev/null` (SUID) and `find / -xdev -type f -perm -0002 2>/dev/null` (world-writable files). Crucially, SUID/SGID and world-writable search results are investigation leads, not automatic evidence of compromise—legitimate OS tools like `sudo`, `passwd`, and `mount` carry SUID.',
      ],
      diagram: {
        title: 'Diagram 7: Permission Auditing Workflow',
        caption: 'Enumerate SUID/world-writable leads, verify package ownership, and remediate misconfigurations.',
        svg: `<svg viewBox="0 0 760 135" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Permission auditing workflow">
  <rect width="760" height="135" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 7 · Permission Audit &amp; Triage</text>
  <rect x="24" y="46" width="215" height="64" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="131" y="72" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700" font-family="monospace">find / -perm -4000</text>
  <text x="131" y="92" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Collect leads (not proof)</text>
  <rect x="272" y="46" width="215" height="64" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="379" y="72" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Verify Package / Hash</text>
  <text x="379" y="92" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">dpkg -S / rpm -qf / sha256</text>
  <rect x="520" y="46" width="216" height="64" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="628" y="72" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Remediate &amp; Harden</text>
  <text x="628" y="92" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">chmod u-s / scope sudo</text>
</svg>`,
      },
      codeBlocks: [
        {
          title: 'Safe Read-Only Permission Audit Commands',
          code: `# Check invoking user's sudo privileges
sudo -l

# Find SUID binaries (investigation leads, not automatic compromise)
find /usr/bin /usr/sbin -perm -4000 -ls 2>/dev/null

# Check ACLs on a sensitive file
getfacl /etc/ssh/sshd_config`,
        },
      ],
    },
    {
      id: 'topic-6',
      badge: 'T6',
      title: 'Practical Investigation & Defensive Scenarios',
      subtitle: 'Correlating account changes, sudo logs, and permission anomalies',
      paragraphs: [
        'When investigating a suspected privilege escalation, correlate `/var/log/auth.log` (or `/var/log/secure` / `journalctl`), `sudo -l`, `/etc/passwd` (checking for unexpected UID 0 accounts), and `find` permission results before making changes.',
      ],
      diagram: {
        title: 'Diagram 8: Defensive Privilege Investigation',
        caption: 'Correlate identity, sudoers, filesystem permissions, and auth logs.',
        svg: `<svg viewBox="0 0 760 135" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Defensive privilege investigation">
  <rect width="760" height="135" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 8 · Multi-Source Privilege Investigation</text>
  <rect x="24" y="46" width="165" height="64" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="106" y="76" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700" font-family="system-ui, sans-serif">1. Accounts (UID 0)</text>
  <rect x="206" y="46" width="165" height="64" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="288" y="76" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700" font-family="system-ui, sans-serif">2. Sudoers &amp; Logs</text>
  <rect x="388" y="46" width="165" height="64" rx="8" fill="#111827" stroke="#a855f7"/>
  <text x="470" y="76" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="700" font-family="system-ui, sans-serif">3. SUID &amp; Writable</text>
  <rect x="570" y="46" width="166" height="64" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="653" y="76" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="system-ui, sans-serif">4. Remediate</text>
</svg>`,
      },
    },
  ],
  lab: {
    title: 'Guided Local VM Lab: Users, Permissions & Sudo Auditing',
    environment: 'Controlled local Linux VM ONLY',
    safetyNote: 'Work only inside ~/careerplus_m03_l02_lab. Do not modify system files in /etc.',
    steps: [
      {
        step: 1,
        title: 'Inspect UID, GID, and group memberships',
        command: 'id && groups',
        explanation: 'Verify your numeric UID, primary GID, and supplementary groups.',
      },
      {
        step: 2,
        title: 'Test directory execute (x) vs. write (w) behavior',
        command: 'mkdir -p ~/careerplus_m03_l02_lab/testdir && chmod 600 ~/careerplus_m03_l02_lab/testdir && ls -ld ~/careerplus_m03_l02_lab/testdir',
        explanation: 'Without execute (x) on testdir, you cannot traverse into it even with rw-. Restore with chmod 700.',
      },
      {
        step: 3,
        title: 'Audit sudo privileges & clean up',
        command: 'sudo -l; rm -rf ~/careerplus_m03_l02_lab',
        explanation: 'Review what commands sudo permits for your user, then remove only your lab directory.',
      },
    ],
  },
  connections: [
    {
      title: 'Least Privilege & Hardening',
      description: 'Proper UID separation, 600 SSH keys, and scoped visudo rules prevent local privilege escalation.',
    },
  ],
  revisionNotes: [
    'Root is UID 0; /etc/shadow isolates password hashes; nologin shells reduce login risk but are not a complete control.',
    'Directory execute (x) is required for traversal; write (w) alone is insufficient.',
    'SUID (4000) changes effective UID on compiled binaries (varies for scripts/filesystems); SGID (2000) inherits directory group; Sticky Bit (1000) protects /tmp.',
    'Always edit sudoers with visudo; sudo -l shows permissions for the invoking user.',
    'SUID/world-writable find results are investigation leads, not automatic proof of compromise.',
  ],
  glossary: [
    { term: 'UID 0', definition: 'Numeric user ID of the root superuser.' },
    { term: 'visudo', definition: 'Safe editor for /etc/sudoers that validates syntax before saving.' },
    { term: 'sudo -l', definition: 'Lists sudo permissions applicable to the invoking user.' },
    { term: 'SUID / SGID / Sticky Bit', definition: 'Special bits (4000/2000/1000) for effective UID, group inheritance, and /tmp deletion protection.' },
    { term: 'POSIX ACL', definition: 'Fine-grained per-user/group permissions managed via getfacl/setfacl.' },
  ],
  exercises: [
    'Explain why `chmod 600` on a directory prevents `cd` into it.',
    'List two risks of `NOPASSWD` sudo rules on shell-capable utilities.',
  ],
  references: [
    { title: 'Linux man-pages — chmod(1), chown(1), sudoers(5)', url: 'https://www.kernel.org/doc/man-pages/' },
    { title: 'Ubuntu Server Security — User Management', url: 'https://ubuntu.com/server/docs' },
  ],
};
