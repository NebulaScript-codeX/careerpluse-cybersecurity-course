export const module03 = {
  "id": "cybersecurity-module-03",
  "courseId": "cybersecurity",
  "moduleNumber": 3,
  "title": "Linux for Hackers",
  "description": "Build fluency in Kali/Ubuntu Linux CLI, file permissions, process management, networking utilities, and essential security tools.",
  "level": "Beginner",
  "estimatedTime": "4 hours",
  "xp": 900,
  "isPlaceholder": false,
  "lessons": [
    {
      "id": "cs-m03-l01",
      "lessonNumber": 1,
      "title": "Linux Fundamentals for Cybersecurity: Operating System, Filesystem & Command Line",
      "topicTitle": "Linux OS, Filesystem & CLI",
      "subtopicTitle": "Kernel, FHS, Streams, Permissions, Processes & Hardening",
      "estimatedTime": "90–120 min",
      "difficulty": "Beginner to Intermediate",
      "xp": 150,
      "objectives": [
        "Explain Linux architecture, the kernel, system calls, userland, and major distributions.",
        "Navigate the unified filesystem tree and distinguish absolute vs. relative paths and symlinks.",
        "Use terminal commands, standard streams (stdin/stdout/stderr), pipes, redirection, and quoting.",
        "Manage users, groups, symbolic/octal permissions, umask, ACLs, and special bits (SUID/SGID/Sticky).",
        "Inspect processes, signals, systemd services, logs, and apply foundational Linux hardening."
      ],
      "prerequisites": [
        "cs-m02-l05"
      ],
      "sections": [
        {
          "id": "cs-m03-l01-s1",
          "type": "heading",
          "title": "Linux Fundamentals for Cybersecurity"
        },
        {
          "id": "cs-m03-l01-s2",
          "type": "paragraph",
          "content": "This lesson covers Linux kernel & userland architecture, FHS directories, streams & pipes, permissions & special bits, process/log inspection, and host hardening."
        }
      ],
      "lab": {
        "labId": "lab-m03-l01",
        "title": "Exploring Linux Files, Permissions, Processes & Logs",
        "tool": "Linux CLI",
        "description": "Practice safe read-only host inspection, grep/tee pipelines, chmod 640, and process/log inspection inside ~/careerplus_m03_l01_lab.",
        "deliverable": "Lab verification observations"
      },
      "keyTakeaways": [
        "Linux is the kernel; distributions package the kernel with userland, shell, and package manager.",
        "SUID (4000) is ignored on ordinary shell scripts; Sticky Bit (1000) protects /tmp.",
        "Preserve volatile /proc evidence before terminating suspicious processes."
      ],
      "task": null
    },
    {
      "id": "cs-m03-l02",
      "lessonNumber": 2,
      "title": "Linux Users, Groups, Permissions & Privilege Management",
      "topicTitle": "Identity, Permissions & Sudo",
      "subtopicTitle": "UID/GID, rwx, SUID/SGID/Sticky, ACLs & Sudo Auditing",
      "estimatedTime": "90–120 min",
      "difficulty": "Beginner to Intermediate",
      "xp": 150,
      "objectives": [
        "Manage Linux users, groups, UIDs/GIDs, and account databases (/etc/passwd, /etc/group, /etc/shadow).",
        "Apply file vs. directory rwx, octal modes, and umask (directory traversal requires execute x).",
        "Explain SUID, SGID, Sticky Bit, and POSIX ACLs (getfacl/setfacl).",
        "Audit sudoers policies (visudo, sudo -l) and evaluate privilege escalation risks.",
        "Perform safe permission auditing and Linux hardening inside a controlled local VM."
      ],
      "prerequisites": [
        "cs-m03-l01"
      ],
      "sections": [
        {
          "id": "cs-m03-l02-s1",
          "type": "heading",
          "title": "Linux Users, Groups, Permissions & Privilege Management"
        },
        {
          "id": "cs-m03-l02-s2",
          "type": "paragraph",
          "content": "This lesson covers Linux identity databases, file vs. directory permissions, SUID/SGID/Sticky Bit, POSIX ACLs, visudo/sudo -l auditing, and defensive remediation."
        }
      ],
      "lab": {
        "labId": "lab-m03-l02",
        "title": "Local VM Users, Permissions & Sudo Auditing Lab",
        "tool": "Linux CLI",
        "description": "Inspect UID/GID, test directory traversal vs. read/write, and audit sudo -l safely in a controlled local VM.",
        "deliverable": "Lab verification observations"
      },
      "keyTakeaways": [
        "Directory write permission alone does not allow traversal—execute (x) is required.",
        "Always edit /etc/sudoers via visudo; sudo -l shows permissions for the invoking user.",
        "SUID/SGID and world-writable find results are investigation leads, not automatic proof of compromise."
      ],
      "task": null
    },
    {
      "id": "cs-m03-l03",
      "lessonNumber": 3,
      "title": "Linux Networking & Bash Automation",
      "topicTitle": "Networking & Bash Automation",
      "subtopicTitle": "ip, ss, Routing, Troubleshooting, Bash & Cron",
      "estimatedTime": "75–100 min",
      "difficulty": "Beginner to Intermediate",
      "xp": 150,
      "objectives": [
        "Inspect Linux loopback (lo), physical, and virtual interfaces without assuming eth0.",
        "Trace local-subnet vs. default-gateway routing decisions using ip route and ip route get.",
        "Troubleshoot connectivity (Interface → Route → Neighbor/DNS → Service → Sockets) using ss, ping, dig, getent, curl -I, and nc.",
        "Write safe Bash scripts with #!/usr/bin/env bash, consistent quoting, positional parameters, exit codes ($?), and stream redirection.",
        "Apply conditions, loops, functions, defensive log/health automation, and cron scheduling safely."
      ],
      "prerequisites": [
        "cs-m03-l02"
      ],
      "sections": [
        {
          "id": "cs-m03-l03-s1",
          "type": "heading",
          "title": "Linux Networking & Bash Automation"
        },
        {
          "id": "cs-m03-l03-s2",
          "type": "paragraph",
          "content": "This lesson covers Linux interfaces, routing, socket & DNS troubleshooting, Bash scripting, conditions/loops/functions, and defensive cron automation."
        }
      ],
      "lab": {
        "labId": "lab-m03-l03",
        "title": "Linux Networking, Bash Scripting & Cron Lab",
        "tool": "Linux CLI",
        "description": "Practice ip, ss, getent, Bash scripting, and harmless cron scheduling inside ~/m03_l03_lab.",
        "deliverable": "Lab verification observations"
      },
      "keyTakeaways": [
        "Interface names vary across Linux hosts; ip route get shows the selected route.",
        "Quote Bash variables (\"$var\") and capture $? immediately.",
        "Failed logins and listening ports are investigation leads, not automatic proof of compromise."
      ],
      "task": null
    },
    {
      "id": "cs-m03-l04",
      "lessonNumber": 4,
      "title": "Essential Linux Security Utilities",
      "topicTitle": "Security Utilities & Auditing",
      "subtopicTitle": "Identity, ACLs, Integrity, lsof, journalctl & Defensive Audit",
      "estimatedTime": "75–100 min",
      "difficulty": "Beginner to Intermediate",
      "xp": 150,
      "objectives": [
        "Audit users, groups, and privilege boundaries using id, getent, who, last, lastb, and sudo -l.",
        "Inspect file permissions, POSIX ACLs (getfacl/setfacl), and metadata (stat, file) without masking errors.",
        "Generate, compare, and interpret SHA-256 integrity baselines (sha256sum -c) and understand local tampering limits.",
        "Investigate processes, open files, and services using ps, lsof, fuser, and systemctl.",
        "Analyze security logs with journalctl, grep, awk, sort, and uniq -c, and execute a guarded audit."
      ],
      "prerequisites": [
        "cs-m03-l03"
      ],
      "sections": [
        {
          "id": "cs-m03-l04-s1",
          "type": "heading",
          "title": "Essential Linux Security Utilities"
        },
        {
          "id": "cs-m03-l04-s2",
          "type": "paragraph",
          "content": "This lesson covers identity auditing, ACLs & metadata, cryptographic file integrity, process/open-file mapping, log analysis, and guarded defensive audits."
        }
      ],
      "lab": {
        "labId": "lab-m03-l04",
        "title": "Guided Defensive Security Audit Lab",
        "tool": "Linux Security Utilities",
        "description": "Practice identity auditing, SHA-256 baseline verification, and guarded cleanup inside ~/m03_l04_lab.",
        "deliverable": "Lab verification observations"
      },
      "keyTakeaways": [
        "Avoid blind || true; distinguish missing tools, permission errors, and empty results.",
        "Never expose /etc/shadow; store trusted SHA-256 baselines off-host.",
        "Validate exact lab paths before cleanup."
      ],
      "task": null
    }
  ]
};
