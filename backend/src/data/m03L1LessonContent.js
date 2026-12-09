/**
 * Student-facing lesson content for Module 03, Lesson 01 (cs-m03-l01),
 * stored in MongoDB `Lesson` collection via seedDatabase.js and served via
 * GET /api/progress/lesson/:lessonId/content.
 * Contains ZERO answer keys or grading rubrics.
 */

export const M03_L1_LESSON_CONTENT = {
  lessonSlug: 'cs-m03-l01',
  lessonNumber: 1,
  title: 'Linux Fundamentals for Cybersecurity: Operating System, Filesystem & Command Line',
  estimatedTime: '90–120 min',
  difficulty: 'Beginner to Intermediate',
  xp: 150,
  prerequisites: [
    'M02 — Computer Networking (M02 L1–L5)',
  ],
  objectives: [
    'Explain Linux architecture, the kernel, system calls, userland, and major distributions.',
    'Navigate the Linux unified filesystem hierarchy and distinguish absolute vs. relative paths.',
    'Identify Linux file types, symbolic links, and security-sensitive filesystem locations.',
    'Use essential terminal commands, standard streams (stdin/stdout/stderr), pipes, redirection, and quoting.',
    'Manage Linux users, groups, symbolic/octal permissions, umask, ACLs, and special bits (SUID, SGID, Sticky Bit).',
    'Inspect processes, signals, systemd services, and distribution-aware logs safely without destroying volatile evidence.',
    'Apply foundational Linux hardening practices and perform safe, read-only host investigation.',
  ],
  slides: [
    {
      id: 1,
      eyebrow: 'Slide 01 · Kernel & Distros',
      title: 'Linux Kernel vs. Operating System Distribution',
      subtitle: 'Understanding user space, kernel space, system calls, and GNU/Linux userland.',
      badge: 'Module 03 · L01',
      narration:
        'Linux itself is the operating-system kernel—managing CPU scheduling, memory, devices, and filesystems. A Linux distribution packages that kernel with system libraries, a shell, utilities, and a package manager.',
      keyPoints: [
        'Kernel manages hardware, processes, memory, and syscalls',
        'Distribution = Kernel + GNU/userland + package manager + defaults',
        'User space apps request kernel services via system calls',
      ],
    },
    {
      id: 2,
      eyebrow: 'Slide 02 · Distributions',
      title: 'Ubuntu, Debian, Kali, Fedora & Arch',
      subtitle: 'Different ecosystems, release models, and cybersecurity roles.',
      badge: 'Distributions',
      narration:
        'Ubuntu and Kali Linux both derive from Debian, Fedora serves as an upstream contributor to the Red Hat ecosystem, and Arch Linux follows a rolling-release model. Kali’s preinstalled tools do not replace core Linux literacy.',
      keyPoints: [
        'Ubuntu & Kali derive from Debian (apt / .deb)',
        'Fedora feeds the Red Hat ecosystem (dnf / .rpm)',
        'Arch uses a rolling-release model (pacman)',
      ],
    },
    {
      id: 3,
      eyebrow: 'Slide 03 · Filesystem',
      title: 'The Unified Linux Filesystem Tree (/)',
      subtitle: 'Mount points, absolute vs. relative paths, and security-sensitive directories.',
      badge: 'Filesystem',
      narration:
        'Linux mounts all storage under a single root (/). Key paths include /etc (configuration), /var/log (logs), /tmp (temporary storage), and /proc (virtual kernel/process state). Modern distros often symlink /bin and /sbin into /usr.',
      keyPoints: [
        'Absolute paths start with /; relative paths use . and ..',
        '/etc/shadow separates password hashes from /etc/passwd',
        '/tmp cleanup behavior varies by distribution and configuration',
      ],
    },
    {
      id: 4,
      eyebrow: 'Slide 04 · Shell & Streams',
      title: 'Shells, Standard Streams, Pipes & Redirection',
      subtitle: 'stdin (0), stdout (1), stderr (2), and safe command chaining.',
      badge: 'CLI & Pipes',
      narration:
        'A terminal emulator hosts a shell (such as Bash or Zsh). Pipes (|) connect stdout of one command to stdin of the next while leaving stderr separate unless redirected (2>&1).',
      keyPoints: [
        'stdin = 0, stdout = 1, stderr = 2',
        '> overwrites; >> appends; 2>/dev/null discards stderr',
        '&& runs on success; || runs on failure; ; runs regardless',
      ],
    },
    {
      id: 5,
      eyebrow: 'Slide 05 · Permissions',
      title: 'Users, Groups, Symbolic/Octal Modes & ACLs',
      subtitle: 'File vs. directory rwx semantics, umask, and Access Control Lists.',
      badge: 'Permissions',
      narration:
        'Linux permissions separate Owner, Group, and Others. Directory execute (x) controls traversal, whereas file execute (x) controls running programs. ACLs (getfacl/setfacl) extend traditional permissions per user or group.',
      keyPoints: [
        'rwxr-x--- = 750 (Owner 7, Group 5, Others 0)',
        'Typical umask 022 → 644 files (from 666) and 755 dirs (from 777)',
        'sudo enables scoped elevation, but policy & logging determine least privilege',
      ],
    },
    {
      id: 6,
      eyebrow: 'Slide 06 · Special Bits',
      title: 'SUID (4000), SGID (2000) & Sticky Bit (1000)',
      subtitle: 'Privilege boundaries, shared /tmp protection, and SUID-script realities.',
      badge: 'Special Bits',
      narration:
        'SUID lets compiled executables run with the owner’s effective UID; SGID inherits directory group ownership; Sticky Bit on /tmp prevents users from deleting others’ files. Linux commonly ignores SUID on ordinary shell scripts for security.',
      keyPoints: [
        'SUID (4000): compiled binaries run as owner (ignored on ordinary scripts)',
        'SGID (2000): directory group inheritance or group execution',
        'Sticky Bit (1000): restricts file deletion in shared dirs like /tmp',
      ],
    },
    {
      id: 7,
      eyebrow: 'Slide 07 · Processes',
      title: 'Processes, Signals, systemd & Logs',
      subtitle: 'PID/PPID trees, SIGTERM vs. SIGKILL, and distribution-aware logging.',
      badge: 'Processes',
      narration:
        'Every process has a reusable PID and a parent PPID. Prefer SIGTERM (15) before SIGKILL (9) when authorized, and never kill a suspicious process during an investigation before preserving volatile evidence.',
      keyPoints: [
        'PIDs are reusable; inspect /proc/<pid>/exe and cmdline',
        'SSH service may be ssh or sshd; not all Linux uses systemd',
        'Logs: /var/log/auth.log (Debian/Ubuntu), /var/log/secure (RHEL/Fedora), journalctl',
      ],
    },
    {
      id: 8,
      eyebrow: 'Slide 08 · Hardening',
      title: 'Linux Security Foundations & Hardening',
      subtitle: 'Least privilege, patching, SSH keys, and service minimization.',
      badge: 'Hardening',
      narration:
        'Hardening reduces attack surface through patching (apt update && apt upgrade—metadata update alone does not install patches), SSH key-based auth, service minimization, firewalls, and monitoring.',
      keyPoints: [
        'apt update refreshes metadata; apt upgrade installs updates',
        'Never edit remote SSH config without a verified recovery path',
        'A process running from /tmp is an investigation lead, not proof of malware',
      ],
    },
    {
      id: 9,
      eyebrow: 'Slide 09 · Guided Lab',
      title: 'Hands-On Lab: Files, Permissions, Processes & Logs',
      subtitle: 'Safe, read-only host inspection inside ~/careerplus_m03_l01_lab.',
      badge: 'Hands-On Lab',
      narration:
        'Practice creating a safe lab directory, filtering sample auth logs with grep and tee, applying chmod 640, inspecting processes and services, and cleaning up only your known practice directory.',
      keyPoints: [
        'Work strictly inside ~/careerplus_m03_l01_lab',
        'Do not modify /etc, /bin, or /boot',
        'Complete the 14-question assessment (≥ 60%) for +150 XP',
      ],
    },
  ],
  topics: [
    {
      id: 'topic-1',
      badge: 'T1',
      title: 'Introduction to Linux: Kernel, Architecture & Distributions',
      subtitle: 'User space vs. kernel space, system calls, distributions, and Linux vs. Windows',
      paragraphs: [
        'Linux is an operating-system kernel—the core privileged software that manages CPU scheduling, virtual memory, device drivers, network stacks, and filesystems. When people say "Linux" in practice, they usually mean a Linux distribution: the Linux kernel packaged together with GNU/Linux userland utilities, system libraries (such as glibc), a shell (such as Bash), background daemons, and a package manager.',
        'Code runs in two separated privilege rings: User Space (where shells, editors, browsers, and security tools execute with restricted privileges) and Kernel Space (where the kernel has direct hardware access). When an ordinary CLI tool like `ls` or `cat` needs to read a directory or open a file, it calls a standard library function that invokes a System Call (syscall), transitioning safely into the kernel to perform the operation and return the result.',
        'Distributions differ in package ecosystems, release models, and default utilities (not every distribution ships identical GNU utilities or configs): Ubuntu derives from Debian (apt/.deb); Kali Linux is Debian-derived and tailored for penetration testing and security auditing; Fedora is an important upstream contributor to the Red Hat ecosystem (dnf/.rpm); and Arch Linux follows a rolling-release model (pacman). Linux dominates servers, cloud infrastructure, containers, networking appliances, DFIR, and security automation.',
        'Comparing Linux and Windows: Linux uses a unified `/` tree while Windows uses drive letters (`C:\\`); Linux uses POSIX owner/group/other + ACLs while Windows uses NTFS ACLs and SIDs; both support powerful CLI and GUI administration (e.g., PowerShell/SSH on Windows vs. Bash/cockpit on Linux—never assume Linux is text-only or Windows is GUI-only).',
      ],
      table: {
        headers: ['Distribution', 'Base / Ecosystem', 'Package Manager', 'Release Model', 'Cybersecurity Relevance'],
        rows: [
          ['Ubuntu', 'Debian-derived', 'apt (.deb)', 'Fixed LTS & interim', 'Widely used in cloud servers, containers & SOC labs'],
          ['Debian', 'Independent', 'apt (.deb)', 'Stable / Testing / Unstable', 'High-stability server & appliance foundation'],
          ['Kali Linux', 'Debian-derived', 'apt (.deb)', 'Rolling', 'Prepackaged auditing & pentesting toolkit (not a substitute for OS literacy)'],
          ['Fedora', 'Red Hat upstream', 'dnf (.rpm)', 'Rapid fixed (~6 mo)', 'Upstream contributor to RHEL security features (SELinux, systemd)'],
          ['Arch Linux', 'Independent', 'pacman', 'Rolling release', 'Minimalist custom builds & bleeding-edge tooling'],
        ],
      },
      diagrams: [
        {
          title: 'Diagram 1: Linux Kernel and Userland Architecture',
          caption:
            'User-space applications and shells invoke system libraries and system calls to request hardware, filesystem, and process services from the Linux kernel.',
          svg: `<svg viewBox="0 0 760 215" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linux kernel and userland architecture">
  <rect width="760" height="215" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 1 · User Space vs. Kernel Space &amp; System Calls</text>

  <rect x="24" y="42" width="712" height="58" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="40" y="63" fill="#67e8f9" font-size="12" font-weight="700" font-family="system-ui, sans-serif">User Space (Unprivileged)</text>
  <text x="40" y="84" fill="#cbd5e1" font-size="11" font-family="monospace">Shell (Bash/Zsh) · CLI Utilities (ls, grep) · Security Tools · Daemons · System Libraries (glibc)</text>

  <rect x="230" y="108" width="300" height="26" rx="6" fill="#172554" stroke="#38bdf8"/>
  <text x="380" y="125" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700" font-family="system-ui, sans-serif">System Call Interface (open, read, execve, socket)</text>

  <rect x="24" y="142" width="712" height="32" rx="8" fill="#064e3b" fill-opacity="0.45" stroke="#34d399"/>
  <text x="380" y="162" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Linux Kernel Space: Process Scheduler · Memory Manager · VFS · Network Stack · Drivers</text>

  <rect x="24" y="180" width="712" height="24" rx="6" fill="#1e293b"/>
  <text x="380" y="196" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="system-ui, sans-serif">Physical / Virtual Hardware: CPU · RAM · Disks · NICs</text>
</svg>`,
        },
        {
          title: 'Diagram 2: Linux Distribution Ecosystem',
          caption:
            'Major distribution families share the Linux kernel while differing in package managers, release cadence, and upstream/downstream relationships.',
          svg: `<svg viewBox="0 0 760 165" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linux distribution ecosystem">
  <rect width="760" height="165" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 2 · Linux Distribution Families</text>

  <rect x="24" y="46" width="225" height="98" rx="8" fill="#111827" stroke="#38bdf8"/>
  <text x="136" y="68" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Debian Family (apt / .deb)</text>
  <text x="136" y="90" text-anchor="middle" fill="#cbd5e1" font-size="11" font-family="system-ui, sans-serif">Debian → Ubuntu</text>
  <text x="136" y="110" text-anchor="middle" fill="#cbd5e1" font-size="11" font-family="system-ui, sans-serif">Debian → Kali Linux</text>
  <text x="136" y="130" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Servers, Cloud &amp; Security Auditing</text>

  <rect x="268" y="46" width="225" height="98" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="380" y="68" text-anchor="middle" fill="#fdba74" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Red Hat Family (dnf / .rpm)</text>
  <text x="380" y="92" text-anchor="middle" fill="#cbd5e1" font-size="11" font-family="system-ui, sans-serif">Fedora (Upstream) → RHEL</text>
  <text x="380" y="114" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Enterprise &amp; SELinux-hardened hosts</text>

  <rect x="512" y="46" width="224" height="98" rx="8" fill="#111827" stroke="#a855f7"/>
  <text x="624" y="68" text-anchor="middle" fill="#d8b4fe" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Arch Family (pacman)</text>
  <text x="624" y="92" text-anchor="middle" fill="#cbd5e1" font-size="11" font-family="system-ui, sans-serif">Arch Linux (Rolling Release)</text>
  <text x="624" y="114" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Minimalist &amp; bleeding-edge builds</text>
</svg>`,
        },
      ],
    },
    {
      id: 'topic-2',
      badge: 'T2',
      title: 'Linux Filesystem Hierarchy & File Types',
      subtitle: 'Unified tree (/), mount points, paths, symlinks, and security-sensitive locations',
      paragraphs: [
        'Linux organizes all files and mounted devices under a single unified filesystem tree rooted at `/`. Storage partitions, USB drives, and network shares attach at mount points (such as `/mnt` or `/home`). An absolute path begins at `/` (e.g., `/etc/ssh/sshd_config`), whereas a relative path resolves from your current working directory using `.` (current) and `..` (parent), such as `../logs/app.log` or `./sample.txt`. Files and directories starting with a dot (e.g., `.bash_history`, `.ssh`) are hidden from default `ls` output.',
        'Modern distributions often merge `/bin` and `/sbin` into `/usr/bin` and `/usr/sbin` via symbolic links. Also note that `/tmp` cleanup behavior varies by distribution and configuration (some use `tmpfs` cleared on reboot; others use `systemd-tmpfiles` age-based cleanup)—never assume `/tmp` is always wiped on reboot.',
        'In `ls -l`, the first character indicates the file type: `-` (regular file), `d` (directory), `l` (symbolic link), `b` (block device), `c` (character device), `s` (socket), and `p` (FIFO/named pipe). A symbolic link points to another path; unexpected symlinks in sensitive directories (like `/etc` or `~/.ssh`) warrant investigation.',
      ],
      table: {
        headers: ['Directory', 'Purpose', 'Security Significance'],
        rows: [
          ['/', 'Filesystem root', 'Overall filesystem structure'],
          ['/home', 'Standard user directories', 'User files, .ssh keys, shell history'],
          ['/root', 'Root user’s home', 'Administrative data & scripts'],
          ['/etc', 'System configuration', 'SSH, sudoers, passwd/shadow & service configs'],
          ['/var/log', 'Log storage', 'Authentication, system & security investigation'],
          ['/tmp', 'Temporary files', 'World-writable (sticky bit); often abused for staging'],
          ['/usr, /bin, /sbin', 'Apps, libraries & system binaries', 'Binary integrity (often merged via symlinks into /usr)'],
          ['/boot', 'Kernel & bootloader files', 'Bootloader and kernel integrity'],
          ['/dev, /proc, /sys', 'Device & virtual kernel/process trees', 'Runtime process/hardware inspection (/proc/<pid>)'],
          ['/opt', 'Optional third-party software', 'Additional enterprise/security tools'],
        ],
      },
      diagrams: [
        {
          title: 'Diagram 3: Linux Filesystem Hierarchy (/)',
          caption:
            'Every directory, device, and virtual kernel interface attaches beneath the single root (/).',
          svg: `<svg viewBox="0 0 760 175" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linux filesystem hierarchy">
  <rect width="760" height="175" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 3 · Unified Linux Filesystem Tree (/)</text>

  <rect x="340" y="38" width="80" height="30" rx="6" fill="#0e7490" stroke="#22d3ee"/>
  <text x="380" y="57" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="monospace">/</text>

  <line x1="380" y1="68" x2="380" y2="84" stroke="#38bdf8" stroke-width="1.5"/>
  <line x1="65" y1="84" x2="695" y2="84" stroke="#38bdf8" stroke-width="1.5"/>

  <rect x="24" y="96" width="82" height="54" rx="6" fill="#111827" stroke="#38bdf8"/>
  <text x="65" y="117" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="monospace">/etc</text>
  <text x="65" y="135" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Configs</text>

  <rect x="122" y="96" width="90" height="54" rx="6" fill="#111827" stroke="#38bdf8"/>
  <text x="167" y="117" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="monospace">/var/log</text>
  <text x="167" y="135" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Logs</text>

  <rect x="228" y="96" width="82" height="54" rx="6" fill="#111827" stroke="#38bdf8"/>
  <text x="269" y="117" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="monospace">/home</text>
  <text x="269" y="135" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Users</text>

  <rect x="326" y="96" width="82" height="54" rx="6" fill="#111827" stroke="#fb923c"/>
  <text x="367" y="117" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="700" font-family="monospace">/tmp</text>
  <text x="367" y="135" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Sticky Bit</text>

  <rect x="424" y="96" width="94" height="54" rx="6" fill="#111827" stroke="#34d399"/>
  <text x="471" y="117" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="monospace">/usr/bin</text>
  <text x="471" y="135" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Binaries</text>

  <rect x="534" y="96" width="86" height="54" rx="6" fill="#111827" stroke="#a855f7"/>
  <text x="577" y="117" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="700" font-family="monospace">/proc</text>
  <text x="577" y="135" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Virtual PID</text>

  <rect x="636" y="96" width="100" height="54" rx="6" fill="#111827" stroke="#94a3b8"/>
  <text x="686" y="117" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700" font-family="monospace">/boot /opt</text>
  <text x="686" y="135" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Kernel / Apps</text>
</svg>`,
        },
        {
          title: 'Diagram 4: Security-Sensitive Filesystem Locations',
          caption:
            'Defenders monitor ownership, permissions, and unexpected symlinks across account, SSH, log, and writable paths.',
          svg: `<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Security-sensitive filesystem locations">
  <rect width="760" height="155" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 4 · High-Value Security Paths &amp; File Types</text>

  <rect x="24" y="44" width="170" height="90" rx="8" fill="#111827" stroke="#f87171"/>
  <text x="38" y="66" fill="#fca5a5" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Accounts &amp; Auth</text>
  <text x="38" y="86" fill="#cbd5e1" font-size="10.5" font-family="monospace">/etc/passwd</text>
  <text x="38" y="104" fill="#cbd5e1" font-size="10.5" font-family="monospace">/etc/shadow</text>
  <text x="38" y="122" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Restricted hash store</text>

  <rect x="206" y="44" width="170" height="90" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="220" y="66" fill="#fdba74" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">SSH Keys &amp; Config</text>
  <text x="220" y="86" fill="#cbd5e1" font-size="10.5" font-family="monospace">/etc/ssh/sshd_config</text>
  <text x="220" y="104" fill="#cbd5e1" font-size="10.5" font-family="monospace">~/.ssh/authorized_keys</text>
  <text x="220" y="122" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">600 private keys</text>

  <rect x="388" y="44" width="170" height="90" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="402" y="66" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Logs &amp; Writable</text>
  <text x="402" y="86" fill="#cbd5e1" font-size="10.5" font-family="monospace">/var/log/</text>
  <text x="402" y="104" fill="#cbd5e1" font-size="10.5" font-family="monospace">/tmp · /dev/shm</text>
  <text x="402" y="122" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Audit &amp; staging watch</text>

  <rect x="570" y="44" width="166" height="90" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="584" y="66" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">ls -l File Types</text>
  <text x="584" y="86" fill="#cbd5e1" font-size="10" font-family="monospace">- file  d dir  l link</text>
  <text x="584" y="104" fill="#cbd5e1" font-size="10" font-family="monospace">b blk   c chr  s sock</text>
  <text x="584" y="122" fill="#cbd5e1" font-size="10" font-family="monospace">p named pipe (FIFO)</text>
</svg>`,
        },
      ],
    },
    {
      id: 'topic-3',
      badge: 'T3',
      title: 'Terminal, Shell, Streams, Pipes & Essential Commands',
      subtitle: 'Bash/Zsh, navigation, searching, stdin/stdout/stderr, pipes, and quoting',
      paragraphs: [
        'A terminal emulator provides the window/input interface, while a shell (such as Bash, Zsh, or POSIX `sh`) interprets commands formatted as `command [options] [arguments]`. Core navigation (`pwd`, `ls -la`, `cd ..`, `cd ~`) and file operations (`touch`, `mkdir -p`, `cp`, `mv`, `rm`) require care—always verify paths before running `rm` or `mv`.',
        'Inspect files with `cat` (full dump), `less` (interactive pager), `head`/`tail` (edges), `tail -f` (live log following), `file` (magic-byte type), and `stat` (metadata/timestamps). Search with `find`, `grep -n` (line numbers), `grep -r` (recursive), `which` (executable in `$PATH`), `whereis`, and `type` (distinguishes shell built-ins, aliases, and executables).',
        'Every process opens three standard streams: `stdin` (FD 0), `stdout` (FD 1), and `stderr` (FD 2). `>` overwrites stdout, `>>` appends, `2>` redirects stderr, `> out.txt 2>&1` merges stderr into stdout, and `<` feeds stdin. A pipe (`|`) connects stdout of command1 to stdin of command2—stderr stays separate unless explicitly redirected. For chaining, `&&` runs the next command on success, `||` runs on failure, and `;` runs regardless. Always quote paths containing spaces (`"my file.txt"`), noting single quotes prevent variable expansion while double quotes allow `$VAR` expansion.',
      ],
      diagram: {
        title: 'Diagram 5: Standard Streams, Pipes & Redirection Flow',
        caption:
          'Pipes (|) pass stdout (FD 1) to the next command’s stdin (FD 0), while stderr (FD 2) remains separate unless redirected.',
        svg: `<svg viewBox="0 0 760 165" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Standard streams and command pipelines">
  <rect width="760" height="165" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 5 · Standard Streams (0, 1, 2) &amp; Pipeline Flow</text>

  <rect x="24" y="52" width="190" height="62" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="119" y="76" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="monospace">grep "Failed" auth.log</text>
  <text x="119" y="96" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Reads stdin (0) or file</text>

  <line x1="214" y1="74" x2="296" y2="74" stroke="#34d399" stroke-width="2"/>
  <text x="255" y="66" text-anchor="middle" fill="#6ee7b7" font-size="10" font-family="monospace">stdout (1) |</text>

  <line x1="119" y1="114" x2="119" y2="138" stroke="#f87171" stroke-width="1.5"/>
  <text x="195" y="142" fill="#fca5a5" font-size="10" font-family="monospace">stderr (2) → 2&gt;/dev/null (separate)</text>

  <rect x="298" y="52" width="160" height="62" rx="8" fill="#111827" stroke="#38bdf8"/>
  <text x="378" y="76" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700" font-family="monospace">head -n 10</text>
  <text x="378" y="96" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Receives via stdin (0)</text>

  <line x1="458" y1="83" x2="538" y2="83" stroke="#fb923c" stroke-width="2"/>
  <text x="498" y="75" text-anchor="middle" fill="#fdba74" font-size="10" font-family="monospace">&gt; (overwrite)</text>

  <rect x="540" y="52" width="196" height="62" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="638" y="76" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="monospace">summary.txt</text>
  <text x="638" y="96" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">&gt;&gt; appends instead</text>
</svg>`,
      },
    },
    {
      id: 'topic-4',
      badge: 'T4',
      title: 'Users, Groups, Permissions, Special Bits & ACLs',
      subtitle: 'UID/GID, /etc/shadow, sudo, symbolic/octal modes, SUID/SGID/Sticky, and ACLs',
      paragraphs: [
        'Linux identifies accounts by numeric UID and GID: `root` is UID 0, standard users typically start at UID 1000, and service/system accounts run with lower UIDs. `/etc/passwd` stores account metadata, `/etc/group` stores groups, and `/etc/shadow` isolates password hashes (its exact permissions vary by distribution). `sudo` enables scoped privilege elevation—it does not automatically guarantee least privilege; security depends on `/etc/sudoers` policy and logging.',
        'Permissions apply differently to files vs. directories: on regular files, `r` reads content, `w` modifies content, and `x` executes; on directories, `r` lists entries, `w` creates/removes/renames entries (subject to other controls), and `x` allows searching/traversing into the directory. In `rwxr-x---`, Owner=`rwx` (7), Group=`r-x` (5), Others=`---` (0) → octal `750`. Common modes include `755`, `644`, `600` (private SSH keys), `700`, and `640`. `umask` subtracts default bits from typical base modes (666 for files, 777 for directories): a common `022` umask produces `644` files and `755` directories.',
        'Special permission bits: SUID (`4000`) lets a compiled executable run with the file owner’s effective UID (Linux commonly ignores SUID on ordinary shell scripts for security reasons); SGID (`2000`) runs with group privileges or enforces group inheritance on directories; Sticky Bit (`1000`, e.g. on `/tmp`) prevents users from deleting or renaming files owned by others. When standard Owner/Group/Others is insufficient, Access Control Lists (ACLs via `getfacl`/`setfacl`) grant per-user or per-group permissions.',
      ],
      diagrams: [
        {
          title: 'Diagram 6: Symbolic & Octal Permission Breakdown (rwxr-x--- = 750)',
          caption:
            'Each triad sums r=4, w=2, x=1 across Owner, Group, and Others.',
          svg: `<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="File permission symbolic and octal breakdown">
  <rect width="760" height="155" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 6 · Symbolic (-rwxr-x---) to Octal (750) Calculation</text>

  <rect x="24" y="44" width="120" height="86" rx="8" fill="#111827" stroke="#94a3b8"/>
  <text x="84" y="74" text-anchor="middle" fill="#e2e8f0" font-size="18" font-weight="700" font-family="monospace">-</text>
  <text x="84" y="98" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="system-ui, sans-serif">File Type</text>
  <text x="84" y="116" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Regular file</text>

  <rect x="160" y="44" width="180" height="86" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="250" y="72" text-anchor="middle" fill="#67e8f9" font-size="16" font-weight="700" font-family="monospace">rwx = 7</text>
  <text x="250" y="94" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Owner (4 + 2 + 1)</text>
  <text x="250" y="114" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Read, Write, Execute</text>

  <rect x="356" y="44" width="180" height="86" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="446" y="72" text-anchor="middle" fill="#6ee7b7" font-size="16" font-weight="700" font-family="monospace">r-x = 5</text>
  <text x="446" y="94" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Group (4 + 0 + 1)</text>
  <text x="446" y="114" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Read &amp; Execute</text>

  <rect x="552" y="44" width="184" height="86" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="644" y="72" text-anchor="middle" fill="#fdba74" font-size="16" font-weight="700" font-family="monospace">--- = 0</text>
  <text x="644" y="94" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Others (0 + 0 + 0)</text>
  <text x="644" y="114" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">No access</text>
</svg>`,
        },
        {
          title: 'Diagram 7: SUID (4000), SGID (2000) & Sticky Bit (1000) Comparison',
          caption:
            'Special bits modify effective execution identity, directory group inheritance, and shared-directory deletion rules.',
          svg: `<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SUID SGID and sticky bit comparison">
  <rect width="760" height="155" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 7 · Special Permission Bits</text>

  <rect x="24" y="44" width="225" height="90" rx="8" fill="#111827" stroke="#f87171"/>
  <text x="136" y="66" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="700" font-family="system-ui, sans-serif">SUID (4000 · s)</text>
  <text x="136" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Runs binary as file owner</text>
  <text x="136" y="110" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Ignored on ordinary scripts</text>

  <rect x="268" y="44" width="225" height="90" rx="8" fill="#111827" stroke="#38bdf8"/>
  <text x="380" y="66" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="700" font-family="system-ui, sans-serif">SGID (2000 · s)</text>
  <text x="380" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Group exec / dir group inherit</text>
  <text x="380" y="110" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Shared team folders</text>

  <rect x="512" y="44" width="224" height="90" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="624" y="66" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Sticky Bit (1000 · t)</text>
  <text x="624" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Only owner/root can delete</text>
  <text x="624" y="110" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Protects /tmp (drwxrwxrwt)</text>
</svg>`,
        },
      ],
    },
    {
      id: 'topic-5',
      badge: 'T5',
      title: 'Linux Processes, Signals, Services & Logging',
      subtitle: 'PID/PPID trees, SIGTERM vs. SIGKILL, systemd, journalctl, and /proc investigation',
      paragraphs: [
        'A program is an executable file on disk; a process is a running instance with a reusable Process ID (PID) and Parent Process ID (PPID). Inspect processes using `ps aux`, `ps -ef`, `top`, `htop`, `pgrep`, and `pstree`. Signals control processes: `SIGTERM` (`kill -15`) requests graceful shutdown, whereas `SIGKILL` (`kill -9`) forces kernel termination (neither guarantees instantaneous exit if a process is in uninterruptible I/O). During a security investigation, never kill a suspicious process immediately—preserve volatile `/proc/<pid>/exe`, `cmdline`, and network context first.',
        'Background daemons are commonly managed by `systemd` (`systemctl status ssh`, `systemctl is-active ssh`), though service names vary across distributions (`ssh` vs. `sshd`) and not every Linux system (e.g., Alpine/containers) uses `systemd`. Logs live in `/var/log/auth.log` (Debian/Ubuntu), `/var/log/secure` (RHEL/Fedora), `journalctl`, and `dmesg`. A process running from `/tmp` is an investigation lead—not automatic proof of malware.',
      ],
      diagrams: [
        {
          title: 'Diagram 8: Linux Process Parent-Child Tree (PID / PPID)',
          caption:
            'Every process descends from PID 1 (init/systemd) via fork/exec, enabling analysts to trace how a suspicious child was spawned.',
          svg: `<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linux process parent-child tree">
  <rect width="760" height="155" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 8 · Process Hierarchy (PID &amp; PPID)</text>

  <rect x="24" y="54" width="150" height="58" rx="8" fill="#111827" stroke="#38bdf8"/>
  <text x="99" y="78" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700" font-family="monospace">systemd (PID 1)</text>
  <text x="99" y="98" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui, sans-serif">Root ancestor</text>

  <rect x="220" y="54" width="155" height="58" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="297" y="78" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="monospace">sshd (PID 812)</text>
  <text x="297" y="98" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">PPID: 1</text>

  <rect x="420" y="54" width="155" height="58" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="497" y="78" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="monospace">bash (PID 4310)</text>
  <text x="497" y="98" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">PPID: 812</text>

  <rect x="620" y="54" width="116" height="58" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="678" y="78" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="700" font-family="monospace">ps (4321)</text>
  <text x="678" y="98" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">PPID: 4310</text>

  <line x1="174" y1="83" x2="218" y2="83" stroke="#38bdf8" stroke-width="2"/>
  <line x1="375" y1="83" x2="418" y2="83" stroke="#34d399" stroke-width="2"/>
  <line x1="575" y1="83" x2="618" y2="83" stroke="#22d3ee" stroke-width="2"/>
</svg>`,
        },
        {
          title: 'Diagram 9: Process Signals & Service Lifecycle',
          caption:
            'Prefer SIGTERM (15) for clean shutdown before SIGKILL (9), and preserve volatile /proc evidence before terminating suspicious processes.',
          svg: `<svg viewBox="0 0 760 145" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Process signals and service lifecycle">
  <rect width="760" height="145" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 9 · Signals (SIGTERM vs. SIGKILL) &amp; Volatile Evidence</text>

  <rect x="24" y="44" width="225" height="78" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="136" y="66" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="monospace">SIGTERM (kill -15)</text>
  <text x="136" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Graceful cleanup &amp; exit</text>
  <text x="136" y="106" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Preferred first signal</text>

  <rect x="268" y="44" width="225" height="78" rx="8" fill="#111827" stroke="#f87171"/>
  <text x="380" y="66" text-anchor="middle" fill="#fca5a5" font-size="11.5" font-weight="700" font-family="monospace">SIGKILL (kill -9)</text>
  <text x="380" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="system-ui, sans-serif">Forced kernel termination</text>
  <text x="380" y="106" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">Destroys /proc runtime state</text>

  <rect x="512" y="44" width="224" height="78" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="624" y="66" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">IR Rule: Inspect First</text>
  <text x="624" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="monospace">/proc/&lt;pid&gt;/exe · cmdline</text>
  <text x="624" y="106" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui, sans-serif">sha256sum before killing</text>
</svg>`,
        },
      ],
    },
    {
      id: 'topic-6',
      badge: 'T6',
      title: 'Linux Security Foundations & Hardening',
      subtitle: 'Least privilege, patching, SSH security, service minimization, and defensive workflow',
      paragraphs: [
        'Linux hardening reduces attack surface through least privilege, strong account management, secure file permissions, timely patching (`sudo apt update && sudo apt upgrade` on Debian/Ubuntu—note `apt update` alone only refreshes metadata—or `sudo dnf upgrade` on Fedora), SSH key-based authentication (never edit remote SSH config without a recovery path), service minimization, firewall rules, and centralized logging.',
        'Remember: Kali Linux is not a substitute for Linux knowledge. Preinstalled security tools cannot replace fluency in filesystems, permissions, shell pipelines, processes, and logs.',
      ],
      diagram: {
        title: 'Diagram 10: Linux Security Hardening & Investigation Workflow',
        caption:
          'Combine account/permission audits, patching, service minimization, and log/process correlation.',
        svg: `<svg viewBox="0 0 760 145" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linux security hardening and investigation workflow">
  <rect width="760" height="145" rx="12" fill="#0b1220" stroke="#1e293b"/>
  <text x="24" y="26" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui, sans-serif">Diagram 10 · Linux Hardening Pillars &amp; Host Investigation</text>

  <rect x="24" y="46" width="165" height="74" rx="8" fill="#111827" stroke="#22d3ee"/>
  <text x="106" y="70" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Accounts &amp; Perms</text>
  <text x="106" y="92" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Least privilege · 600 keys</text>

  <rect x="206" y="46" width="165" height="74" rx="8" fill="#111827" stroke="#34d399"/>
  <text x="288" y="70" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Patch &amp; Services</text>
  <text x="288" y="92" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">apt upgrade · disable unused</text>

  <rect x="388" y="46" width="165" height="74" rx="8" fill="#111827" stroke="#fb923c"/>
  <text x="470" y="70" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">SSH &amp; Firewall</text>
  <text x="470" y="92" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">Key auth · recovery path</text>

  <rect x="570" y="46" width="166" height="74" rx="8" fill="#111827" stroke="#a855f7"/>
  <text x="653" y="70" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Logs &amp; Processes</text>
  <text x="653" y="92" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui, sans-serif">journalctl · /proc · correlate</text>
</svg>`,
      },
    },
  ],
  lab: {
    title: 'Guided Lab: Exploring Linux Files, Permissions, Processes & Logs',
    environment: 'Personal Linux system or authorized local VM (20–30 minutes)',
    safetyNote:
      'Work ONLY inside ~/careerplus_m03_l01_lab. Do not modify /etc, /bin, or /boot. Never execute unfamiliar binaries.',
    steps: [
      {
        step: 1,
        title: 'Create practice directory & verify identity',
        command: 'mkdir -p ~/careerplus_m03_l01_lab && cd ~/careerplus_m03_l01_lab && pwd && uname -srm && whoami && id',
        explanation: 'Confirm your working directory, kernel version, username, UID, and group memberships.',
      },
      {
        step: 2,
        title: 'Create and filter a sample log with pipes and tee',
        command: 'printf "INFO: sshd started\\nWARN: Failed password for user analyst\\n" > sample_auth.log && grep "Failed" sample_auth.log | tee failed_events.txt',
        explanation: 'Practice output redirection (>), grep filtering, piping (|), and tee.',
      },
      {
        step: 3,
        title: 'Inspect and modify file permissions',
        command: 'ls -l sample_auth.log && chmod 640 sample_auth.log && ls -l sample_auth.log',
        explanation: 'Observe how chmod 640 sets rw- for owner, r-- for group, and --- for others.',
      },
      {
        step: 4,
        title: 'Inspect processes, service state, and logs safely',
        command: 'ps -ef | head -n 5 && systemctl is-active ssh; sudo tail -n 5 /var/log/auth.log',
        explanation: 'Note PID/PPID columns. Service names (ssh vs. sshd) and log paths (/var/log/auth.log vs. /var/log/secure or journalctl) vary by distribution.',
      },
      {
        step: 5,
        title: 'Safe cleanup (verify exact path first)',
        command: 'pwd && rm -rf ~/careerplus_m03_l01_lab',
        explanation: 'Verify you are removing ONLY ~/careerplus_m03_l01_lab.',
      },
    ],
  },
  connections: [
    {
      title: 'Connecting Networking (M02) to Linux Hosts (M03)',
      description: 'Network sockets (`ss -tulnp`), `/etc/ssh/sshd_config`, and `/var/log/auth.log` tie M02 packet/service visibility directly to Linux host forensics.',
    },
  ],
  revisionNotes: [
    'Linux is the kernel; a distribution bundles the kernel with userland, libraries, shell, and package manager.',
    'Unified / tree: /etc (config), /var/log (logs), /tmp (sticky bit, cleanup varies), /proc (virtual runtime state).',
    'Streams: stdin (0), stdout (1), stderr (2). Pipes connect stdout → stdin; && runs on success, || on failure, ; always.',
    'Permissions: rwxr-x--- = 750; SUID (4000) is ignored on ordinary shell scripts; Sticky Bit (1000) protects /tmp.',
    'Investigate processes (/proc/<pid>/exe, cmdline) before killing; apt update refreshes metadata only.',
  ],
  glossary: [
    { term: 'Kernel', definition: 'Core privileged OS component managing CPU, memory, devices, and filesystems.' },
    { term: 'Distribution', definition: 'Linux kernel packaged with userland utilities, libraries, shell, and package manager.' },
    { term: 'Userland', definition: 'Unprivileged user-space utilities, libraries, and applications.' },
    { term: 'Shell / Bash', definition: 'Command interpreter (e.g., Bash, Zsh) translating user commands into kernel syscalls.' },
    { term: 'System Call', definition: 'Controlled interface for user-space programs to request kernel services.' },
    { term: 'Absolute / Relative Path', definition: 'Absolute paths start at /; relative paths resolve from . (current) or .. (parent).' },
    { term: 'Mount Point', definition: 'Directory where a storage filesystem attaches to the unified / tree.' },
    { term: 'Symbolic Link', definition: 'Pointer file referencing another file or directory path (type l in ls -l).' },
    { term: 'UID / GID / Root', definition: 'Numeric user/group IDs; root is UID 0 with full system privileges.' },
    { term: 'sudo', definition: 'Scoped privilege elevation tool governed by sudoers policy and logging.' },
    { term: 'chmod / chown / umask', definition: 'Commands to change permissions, ownership, and default creation masks (666 files / 777 dirs).' },
    { term: 'SUID / SGID / Sticky Bit', definition: 'Special bits (4000/2000/1000) for owner-UID binary exec, group inheritance, and /tmp delete protection.' },
    { term: 'ACL', definition: 'Access Control List (getfacl/setfacl) extending permissions per user or group.' },
    { term: 'PID / PPID / Daemon', definition: 'Process ID, Parent PID, and background service process.' },
    { term: 'Signal / systemd / journalctl', definition: 'Process control signals (SIGTERM/SIGKILL), service manager, and journal log query tool.' },
    { term: 'Least Privilege & Hardening', definition: 'Minimizing access rights and attack surface via patching, SSH keys, and monitoring.' },
  ],
  exercises: [
    'Convert `-rw-r-----` into octal (`640`) and explain `chmod 750`.',
    'Write a command to count matching authentication log entries (`grep -c "Failed" /var/log/auth.log`).',
    'Explain why world-writable scripts are risky and why SUID on ordinary shell scripts is ignored by Linux.',
    'Interview Prep: Contrast kernel vs. distribution, terminal vs. shell, `/etc/passwd` vs. `/etc/shadow`, SIGTERM vs. SIGKILL, and how to investigate an unfamiliar process in `/tmp`.',
  ],
  references: [
    { title: 'The Linux Kernel Documentation', url: 'https://docs.kernel.org/' },
    { title: 'GNU Bash Reference Manual', url: 'https://www.gnu.org/software/bash/manual/' },
    { title: 'Filesystem Hierarchy Standard (FHS 3.0)', url: 'https://refspecs.linuxfoundation.org/FHS_3.0/fhs/index.html' },
    { title: 'Linux man-pages Project', url: 'https://www.kernel.org/doc/man-pages/' },
    { title: 'Ubuntu Server Documentation', url: 'https://ubuntu.com/server/docs' },
    { title: 'systemd Documentation', url: 'https://systemd.io/' },
  ],
};
