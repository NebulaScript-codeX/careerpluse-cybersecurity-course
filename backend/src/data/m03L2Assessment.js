/**
 * Backend-only assessment definition and grading key for Module 03, Lesson 02.
 * 14 questions totaling exactly 100 points. Pass mark: 60%.
 * NEVER expose `correct`, `correctOrder`, `rubric`, or `explanation`
 * in pre-submission API responses or frontend bundles.
 */

export const M03_L2_ASSESSMENT = {
  lessonId: 'cs-m03-l02',
  courseId: 'cybersecurity',
  moduleId: '03',
  lessonNumber: 2,
  prerequisiteLessonIds: ['cs-m03-l01'],
  title: 'Module 03 · Lesson 02 Assessment: Linux Users, Groups, Permissions & Privilege Management',
  sourceStatus: 'complete',
  passPercent: 60,
  totalPoints: 100,
  xpReward: 150,
  minutesSpent: 95,
  questions: [
    // Q1 — 5 Marks (MCQ — Root UID)
    {
      id: 'cs-m03-l02-q1',
      type: 'mcq',
      points: 5,
      prompt: 'Which numeric UID is always reserved for the Linux root superuser?',
      options: [
        { id: 'a', label: 'UID 0' },
        { id: 'b', label: 'UID 1' },
        { id: 'c', label: 'UID 1000' },
        { id: 'd', label: 'UID 65534' },
      ],
      correct: 'a',
      explanation: 'UID 0 is reserved for the root superuser.',
    },
    // Q2 — 5 Marks (MCQ — Sudoers Editing)
    {
      id: 'cs-m03-l02-q2',
      type: 'mcq',
      points: 5,
      prompt: 'Which command should administrators use to edit `/etc/sudoers` safely with syntax validation?',
      options: [
        { id: 'a', label: 'cat /etc/sudoers' },
        { id: 'b', label: 'visudo' },
        { id: 'c', label: 'chmod 777 /etc/sudoers' },
        { id: 'd', label: 'passwd root' },
      ],
      correct: 'b',
      explanation: 'visudo locks /etc/sudoers and validates syntax before saving.',
    },
    // Q3 — 6 Marks (Diagram Interpretation)
    {
      id: 'cs-m03-l02-q3',
      type: 'mcq',
      points: 6,
      prompt: 'According to Diagram 3 (File vs. Directory Permissions), what happens if a user has `rw-` (600) on a directory without execute (`x`)?',
      options: [
        { id: 'a', label: 'They can traverse into the directory and create files normally' },
        { id: 'b', label: 'They cannot traverse (`cd`) into the directory because execute (`x`) is required for traversal' },
        { id: 'c', label: 'The directory automatically becomes SUID' },
        { id: 'd', label: 'Every file inside becomes world-writable' },
      ],
      correct: 'b',
      explanation: 'Directory write permission alone does not allow traversal; execute (x) is required.',
    },
    // Q4 — 6 Marks (Matching)
    {
      id: 'cs-m03-l02-q4',
      type: 'match',
      points: 6,
      prompt: 'Match each Linux permission mechanism or command to its accurate role.',
      pairs: [
        { id: 'p1', left: 'SUID (4000)', correctRight: 'Changes effective UID to file owner on compiled executables' },
        { id: 'p2', left: 'SGID (2000) on directory', correctRight: 'New files inherit the directory’s group' },
        { id: 'p3', left: 'Sticky Bit (1000)', correctRight: 'Restricts deleting/renaming others’ files in /tmp' },
        { id: 'p4', left: 'sudo -l', correctRight: 'Displays sudo permissions applicable to the invoking user' },
      ],
      rightOptions: [
        'Changes effective UID to file owner on compiled executables',
        'New files inherit the directory’s group',
        'Restricts deleting/renaming others’ files in /tmp',
        'Displays sudo permissions applicable to the invoking user',
      ],
      explanation: 'SUID sets effective UID, SGID on dirs inherits group, Sticky Bit protects /tmp, and sudo -l lists invoking user sudo rights.',
    },
    // Q5 — 6 Marks (Ordering — 1.5 marks per step)
    {
      id: 'cs-m03-l02-q5',
      type: 'order',
      points: 6,
      prompt: 'Order a safe Linux privilege & permission audit workflow from first (1) to last (4).',
      items: [
        { id: 's1', label: 'Verify current user identity and groups (id, whoami)' },
        { id: 's2', label: 'Inspect invoking user sudo scope (sudo -l)' },
        { id: 's3', label: 'Enumerate SUID/SGID and world-writable leads (find)' },
        { id: 's4', label: 'Verify package ownership and remediate least-privilege gaps' },
      ],
      correctOrder: ['s1', 's2', 's3', 's4'],
      explanation: 'Verify identity → check sudo -l → enumerate SUID/writable leads → verify & remediate.',
    },
    // Q6 — 8 Marks (Classification — Multi-Select)
    {
      id: 'cs-m03-l02-q6',
      type: 'multi_select',
      points: 8,
      prompt: 'Select ALL technically accurate statements about Linux privilege and account security.',
      options: [
        { id: 'a', label: 'SUID/SGID and world-writable search results are investigation leads, not automatic proof of compromise' },
        { id: 'b', label: 'A non-interactive shell (/usr/sbin/nologin) reduces login risk but is not a complete service-account control' },
        { id: 'c', label: 'POSIX ACLs (getfacl/setfacl) extend permissions beyond Owner/Group/Others' },
        { id: 'd', label: 'Every SUID executable on Linux is malicious and should be deleted immediately' },
      ],
      correct: ['a', 'b', 'c'],
      explanation: 'SUID/writable results are leads; nologin is not a complete control; ACLs extend basic permissions. Standard OS binaries legitimately use SUID.',
    },
    // Q7 — 8 Marks (Permission Analysis)
    {
      id: 'cs-m03-l02-q7',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt: 'Explain the difference between `chmod 750` and `chmod 640`, and explain why `umask 022` produces `644` files and `755` directories.',
      rubric: {
        requiredConceptGroups: [
          ['750', 'rwxr-x---', 'execute'],
          ['640', 'rw-r-----'],
          ['umask', '022', '666', '777', '644', '755'],
        ],
        minGroupsMatched: 3,
      },
      explanation: '750 grants rwxr-x---; 640 grants rw-r-----; umask 022 subtracts 022 from 666 (→644) and 777 (→755).',
    },
    // Q8 — 8 Marks (User & Group Security)
    {
      id: 'cs-m03-l02-q8',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt: 'Explain the roles of `/etc/passwd`, `/etc/shadow`, and `/etc/group`, and why assigning `/usr/sbin/nologin` alone is not a complete service-account security control.',
      rubric: {
        requiredConceptGroups: [
          ['passwd', 'shadow', 'group'],
          ['nologin', 'interactive', 'complete'],
        ],
        minGroupsMatched: 2,
      },
      explanation: '/etc/passwd holds metadata, /etc/shadow holds hashes, /etc/group holds groups; nologin blocks interactive shells but does not stop network/file abuse.',
    },
    // Q9 — 7 Marks (SUID/SGID Investigation)
    {
      id: 'cs-m03-l02-q9',
      type: 'short_answer',
      points: 7,
      minLength: 40,
      prompt: 'Explain why not every SUID executable is malicious, and describe how to verify whether a discovered SUID binary is legitimate.',
      rubric: {
        requiredConceptGroups: [
          ['legitimate', 'sudo', 'passwd', 'not malicious'],
          ['package', 'dpkg', 'rpm', 'sha256', 'verify'],
        ],
        minGroupsMatched: 2,
      },
      explanation: 'Legitimate tools (sudo, passwd) use SUID; verify via package manager (dpkg -S / rpm -qf) and checksums.',
    },
    // Q10 — 8 Marks (Sudo Configuration Analysis)
    {
      id: 'cs-m03-l02-q10',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt: 'Explain what `sudo -l` shows and why granting `NOPASSWD` sudo access to `vim` or `python3` creates a privilege escalation risk.',
      rubric: {
        requiredConceptGroups: [
          ['sudo -l', 'invoking user', 'permissions'],
          ['vim', 'python', 'shell', 'root', 'escalation'],
        ],
        minGroupsMatched: 2,
      },
      explanation: 'sudo -l lists allowed commands for the invoking user; vim/python3 can spawn root shells.',
    },
    // Q11 — 8 Marks (Linux Security Audit)
    {
      id: 'cs-m03-l02-q11',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt: 'Describe how to audit world-writable files and POSIX ACLs on a Linux host, and why world-writable results are investigation leads rather than automatic proof of compromise.',
      rubric: {
        requiredConceptGroups: [
          ['find', 'perm', 'world-writable'],
          ['getfacl', 'acl'],
          ['lead', 'not proof', 'correlate'],
        ],
        minGroupsMatched: 2,
      },
      explanation: 'Use find for world-writable files and getfacl for ACLs; treat findings as leads requiring correlation.',
    },
    // Q12 — 7 Marks (Defensive Remediation)
    {
      id: 'cs-m03-l02-q12',
      type: 'short_answer',
      points: 7,
      minLength: 35,
      prompt: 'Provide three defensive remediations for weak SSH key permissions, overbroad sudoers rules, and an unnecessary SUID bit.',
      rubric: {
        requiredConceptGroups: [
          ['chmod 600', 'ssh'],
          ['visudo', 'least privilege', 'sudo'],
          ['chmod u-s', 'suid'],
        ],
        minGroupsMatched: 3,
      },
      explanation: 'Set SSH private keys to 600, scope sudoers via visudo, and remove unnecessary SUID with chmod u-s.',
    },
    // Q13 — 8 Marks (Troubleshooting)
    {
      id: 'cs-m03-l02-q13',
      type: 'short_answer',
      points: 8,
      minLength: 40,
      prompt: 'A user has `rw-` on `/srv/team/app` directory but gets "Permission denied" when running `cd /srv/team/app`. Explain why and how to fix it.',
      rubric: {
        requiredConceptGroups: [
          ['execute', 'x', 'traversal'],
          ['chmod', '750', '700', '+x'],
        ],
        minGroupsMatched: 2,
      },
      explanation: 'Directory traversal requires execute (x); add +x (e.g., chmod 750 or 700).',
    },
    // Q14 — 10 Marks (Integrated Security Investigation)
    {
      id: 'cs-m03-l02-q14',
      type: 'short_answer',
      points: 10,
      minLength: 50,
      prompt: 'Scenario: An audit finds a world-writable backup script owned by root, an unfamiliar SUID binary in `/tmp`, and a user with `NOPASSWD: /usr/bin/find`. Outline your investigation and remediation plan.',
      rubric: {
        requiredConceptGroups: [
          ['world-writable', 'script', 'chmod'],
          ['suid', '/tmp', 'hash', 'evidence'],
          ['sudo', 'find', 'visudo', 'least privilege'],
        ],
        minGroupsMatched: 3,
      },
      explanation: 'Preserve evidence/hashes of the /tmp SUID binary, remove world-writable bits on root scripts, and scope/remove NOPASSWD /usr/bin/find via visudo.',
    },
  ],
};
