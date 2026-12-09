/**
 * Backend-only assessment definition and grading key for Module 03, Lesson 01.
 * 14 questions totaling exactly 100 points. Pass mark: 60%.
 * NEVER expose `correct`, `correctOrder`, `rubric`, or `explanation`
 * in pre-submission API responses or frontend bundles.
 */

export const M03_L1_ASSESSMENT = {
  lessonId: 'cs-m03-l01',
  courseId: 'cybersecurity',
  moduleId: '03',
  lessonNumber: 1,
  prerequisiteLessonIds: ['cs-m02-l05'],
  title: 'Module 03 · Lesson 01 Assessment: Linux Fundamentals for Cybersecurity',
  sourceStatus: 'complete',
  passPercent: 60,
  totalPoints: 100,
  xpReward: 150,
  minutesSpent: 95,
  questions: [
    // Q1 — 5 Marks (MCQ — Kernel vs Distribution)
    {
      id: 'cs-m03-l01-q1',
      type: 'mcq',
      points: 5,
      prompt: 'Which statement accurately distinguishes the Linux kernel from a Linux distribution?',
      options: [
        { id: 'a', label: 'The kernel manages core OS resources (CPU, memory, devices), while a distribution packages the kernel with userland utilities, libraries, and a package manager' },
        { id: 'b', label: 'A distribution is the privileged hardware driver layer, while the kernel is the GUI desktop' },
        { id: 'c', label: 'Every Linux distribution ships identical GNU utilities and configuration files' },
        { id: 'd', label: 'Kali Linux uses a completely separate non-Linux kernel' },
      ],
      correct: 'a',
      explanation: 'The Linux kernel manages core OS resources; distributions package the kernel with userland software, libraries, shells, and package managers.',
    },
    // Q2 — 6 Marks (Multiple Select — Standard Streams)
    {
      id: 'cs-m03-l01-q2',
      type: 'multi_select',
      points: 6,
      prompt: 'Select ALL valid Linux standard streams.',
      options: [
        { id: 'a', label: 'stdin (file descriptor 0)' },
        { id: 'b', label: 'stdout (file descriptor 1)' },
        { id: 'c', label: 'stderr (file descriptor 2)' },
        { id: 'd', label: 'standard registry (file descriptor 3)' },
      ],
      correct: ['a', 'b', 'c'],
      explanation: 'The three standard streams are stdin (0), stdout (1), and stderr (2).',
    },
    // Q3 — 9 Marks (Matching — Filesystem Directories, 2.25 marks each)
    {
      id: 'cs-m03-l01-q3',
      type: 'match',
      points: 9,
      prompt: 'Match each Linux directory to its primary purpose.',
      pairs: [
        { id: 'p1', left: '/etc', correctRight: 'System and service configuration files' },
        { id: 'p2', left: '/var/log', correctRight: 'System, authentication, and application logs' },
        { id: 'p3', left: '/tmp', correctRight: 'Shared temporary file storage (often sticky-bit protected)' },
        { id: 'p4', left: '/proc', correctRight: 'Virtual filesystem exposing live kernel and process state' },
      ],
      rightOptions: [
        'System and service configuration files',
        'System, authentication, and application logs',
        'Shared temporary file storage (often sticky-bit protected)',
        'Virtual filesystem exposing live kernel and process state',
      ],
      explanation: '/etc holds configs, /var/log holds logs, /tmp holds temporary files, and /proc exposes virtual kernel/process state.',
    },
    // Q4 — 7 Marks (Ordering — Safe Service and Log Inspection)
    {
      id: 'cs-m03-l01-q4',
      type: 'order',
      points: 7,
      prompt: 'Order a safe, read-only Linux service and log inspection workflow from first (1) to last (4).',
      items: [
        { id: 's1', label: 'Verify current user and privilege context (whoami, id)' },
        { id: 's2', label: 'Check service state without altering configuration (systemctl is-active / status)' },
        { id: 's3', label: 'Inspect recent authentication or service logs (journalctl / tail)' },
        { id: 's4', label: 'Document findings without modifying system files' },
      ],
      correctOrder: ['s1', 's2', 's3', 's4'],
      explanation: 'Verify identity/privileges → check service state → inspect logs → document findings safely.',
    },
    // Q5 — 6 Marks (Classification — Paths and File Types)
    {
      id: 'cs-m03-l01-q5',
      type: 'match',
      points: 6,
      prompt: 'Classify each Linux path or `ls -l` indicator.',
      pairs: [
        { id: 'p1', left: '/etc/ssh/sshd_config', correctRight: 'Absolute path' },
        { id: 'p2', left: '../logs/app.log', correctRight: 'Relative path' },
        { id: 'p3', left: '.bash_history', correctRight: 'Hidden file by default' },
        { id: 'p4', left: 'Leading "l" in ls -l', correctRight: 'Symbolic link' },
      ],
      rightOptions: ['Absolute path', 'Relative path', 'Hidden file by default', 'Symbolic link'],
      explanation: 'Paths starting with / are absolute; ../ is relative; leading dot is hidden; leading l in ls -l is a symbolic link.',
    },
    // Q6 — 7 Marks (Terminal Output Interpretation — Permissions)
    {
      id: 'cs-m03-l01-q6',
      type: 'short_answer',
      points: 7,
      minLength: 40,
      prompt: 'Interpret `-rwxr-x--- 1 admin secops 4096 Dec 8 10:15 audit.sh`: state the file type, owner, group, owner/group/other permissions, and octal mode.',
      rubric: {
        requiredConceptGroups: [
          ['regular file', 'regular'],
          ['admin', 'secops'],
          ['rwx', 'r-x', 'none', '---'],
          ['750'],
        ],
        minGroupsMatched: 3,
      },
      explanation: 'Regular file (-), owner admin (rwx = 7), group secops (r-x = 5), others none (--- = 0), octal 750.',
    },
    // Q7 — 8 Marks (Permission Analysis — Special Bits)
    {
      id: 'cs-m03-l01-q7',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt: 'Explain the purpose of the sticky bit on `/tmp`, the risk of `777` permissions, and the security risk of unnecessary SUID binaries (noting how Linux handles SUID on ordinary shell scripts).',
      rubric: {
        requiredConceptGroups: [
          ['sticky', 'delete', 'rename', 'owner'],
          ['777', 'world-writable', 'anyone'],
          ['suid', 'script', 'ignored', 'root', 'effective uid'],
        ],
        minGroupsMatched: 3,
      },
      explanation: 'Sticky bit prevents deleting others’ files in /tmp; 777 grants universal read/write/exec; unnecessary SUID binaries escalate to owner UID, though Linux ignores SUID on ordinary scripts.',
    },
    // Q8 — 8 Marks (Practical Command Selection)
    {
      id: 'cs-m03-l01-q8',
      type: 'short_answer',
      points: 8,
      minLength: 35,
      prompt: 'Provide the Linux commands to: (1) print the working directory, (2) search `sample.log` for `"Invalid user"` with line numbers, (3) restrict `private.key` to owner read/write only, and (4) list running processes.',
      rubric: {
        requiredConceptGroups: [
          ['pwd'],
          ['grep', 'invalid user', 'sample.log'],
          ['chmod 600', 'private.key'],
          ['ps aux', 'ps -ef'],
        ],
        minGroupsMatched: 3,
      },
      explanation: 'pwd; grep -n "Invalid user" sample.log; chmod 600 private.key; ps aux or ps -ef.',
    },
    // Q9 — 7 Marks (Scenario — Account Files and Least Privilege)
    {
      id: 'cs-m03-l01-q9',
      type: 'short_answer',
      points: 7,
      minLength: 40,
      prompt: 'Explain what `/etc/passwd` and `/etc/shadow` store, and explain why `sudo` does not automatically guarantee least privilege.',
      rubric: {
        requiredConceptGroups: [
          ['passwd', 'account', 'uid', 'metadata'],
          ['shadow', 'hash', 'restricted'],
          ['sudo', 'sudoers', 'policy', 'logging', 'least privilege'],
        ],
        minGroupsMatched: 3,
      },
      explanation: '/etc/passwd holds account metadata; /etc/shadow isolates password hashes. sudo effectiveness depends on sudoers policy and logging.',
    },
    // Q10 — 7 Marks (Scenario — Process and Signal Management)
    {
      id: 'cs-m03-l01-q10',
      type: 'short_answer',
      points: 7,
      minLength: 40,
      prompt: 'Explain PID vs. PPID, compare `SIGTERM` (`-15`) and `SIGKILL` (`-9`), and state why analysts inspect `/proc` before killing a suspicious process.',
      rubric: {
        requiredConceptGroups: [
          ['pid', 'ppid', 'parent'],
          ['sigterm', 'sigkill', 'graceful', 'forced'],
          ['volatile', '/proc', 'evidence'],
        ],
        minGroupsMatched: 3,
      },
      explanation: 'PPID identifies the parent process; SIGTERM requests graceful exit while SIGKILL forces termination; inspect /proc volatile evidence before killing.',
    },
    // Q11 — 7 Marks (Scenario — Pipes and Redirection)
    {
      id: 'cs-m03-l01-q11',
      type: 'short_answer',
      points: 7,
      minLength: 40,
      prompt: 'Explain each part of: `grep "Failed" auth.log 2>/dev/null | head -n 10 > summary.txt`.',
      rubric: {
        requiredConceptGroups: [
          ['grep', 'failed', 'auth.log'],
          ['2>/dev/null', 'stderr', 'discard'],
          ['|', 'stdout', 'stdin', 'head'],
          ['>', 'summary.txt', 'overwrite'],
        ],
        minGroupsMatched: 3,
      },
      explanation: 'grep searches auth.log, 2>/dev/null discards stderr, | pipes stdout to head -n 10, and > writes the first 10 lines to summary.txt.',
    },
    // Q12 — 7 Marks (Analytical — Linux vs Windows)
    {
      id: 'cs-m03-l01-q12',
      type: 'short_answer',
      points: 7,
      minLength: 40,
      prompt: 'Compare Linux and Windows administration/permissions and explain why preinstalled Kali Linux tools do not replace foundational Linux knowledge.',
      rubric: {
        requiredConceptGroups: [
          ['filesystem', 'permission', 'acl', 'package', 'cli'],
          ['kali', 'fundamental', 'literacy', 'shell', 'process', 'log'],
        ],
        minGroupsMatched: 2,
      },
      explanation: 'Linux and Windows differ in filesystem hierarchy, permissions, and package/service models; Kali tools cannot replace understanding filesystems, permissions, shells, and logs.',
    },
    // Q13 — 6 Marks (Scenario — Hardening and Patching)
    {
      id: 'cs-m03-l01-q13',
      type: 'short_answer',
      points: 6,
      minLength: 35,
      prompt: 'List three Linux hardening actions covering patching (noting why `apt update` alone is insufficient), least privilege/permissions, and service minimization or SSH/monitoring.',
      rubric: {
        requiredConceptGroups: [
          ['apt upgrade', 'dnf upgrade', 'patch', 'metadata'],
          ['least privilege', 'permission', 'sudo'],
          ['service', 'ssh', 'firewall', 'monitoring', 'log'],
        ],
        minGroupsMatched: 3,
      },
      explanation: 'Apply apt update && apt upgrade (not update alone), enforce least privilege/permissions, and minimize services / harden SSH with monitoring.',
    },
    // Q14 — 10 Marks (Integrated Cybersecurity Investigation)
    {
      id: 'cs-m03-l01-q14',
      type: 'short_answer',
      points: 10,
      minLength: 50,
      prompt: 'Scenario: Repeated failed SSH logins are followed by an unfamiliar process running from `/tmp`. Outline a safe investigation covering auth logs, accounts, PID/PPID, executable path, permissions, volatile evidence preservation, and why this alone is not proof of compromise.',
      rubric: {
        requiredConceptGroups: [
          ['auth.log', 'secure', 'journalctl', 'ssh'],
          ['pid', 'ppid', '/proc', 'exe', 'cmdline'],
          ['ownership', 'permission', 'sha256sum', 'evidence'],
          ['correlate', 'not proof', 'lead'],
        ],
        minGroupsMatched: 3,
      },
      explanation: 'Inspect auth logs, check accounts, trace PID/PPID and /proc/<pid>/exe, verify file ownership/permissions/hash without executing or killing prematurely, and correlate before concluding compromise.',
    },
  ],
};
