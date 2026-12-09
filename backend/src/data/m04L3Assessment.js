// Backend-only assessment for cs-m04-l03
export const M04_L3_ASSESSMENT = {
  "lessonId": "cs-m04-l03",
  "courseId": "cybersecurity",
  "moduleId": "04",
  "lessonNumber": 3,
  "title": "Module 04 · Lesson 03 Assessment: Building Automated Recon Scripts",
  "sourceStatus": "complete",
  "passPercent": 60,
  "totalPoints": 100,
  "xpReward": 150,
  "minutesSpent": 90,
  "questions": [
    {
      "id": "cs-m04-l03-q1",
      "type": "mcq",
      "points": 4,
      "prompt": "Which practice best supports reliable security scripting?",
      "options": [
        {
          "id": "a",
          "label": "Ignore all exceptions"
        },
        {
          "id": "b",
          "label": "Validate input before processing"
        },
        {
          "id": "c",
          "label": "Treat every alert as proof"
        },
        {
          "id": "d",
          "label": "Overwrite source evidence"
        }
      ],
      "correct": "b",
      "explanation": "Validation at trust boundaries reduces unexpected types and values."
    },
    {
      "id": "cs-m04-l03-q2",
      "type": "mcq",
      "points": 4,
      "prompt": "A parsed record is automatically trustworthy because parsing succeeded.",
      "options": [
        {
          "id": "a",
          "label": "True"
        },
        {
          "id": "b",
          "label": "False"
        }
      ],
      "correct": "b",
      "explanation": "Parsing establishes syntactic structure, not truth, completeness or trustworthiness."
    },
    {
      "id": "cs-m04-l03-q3",
      "type": "multi_select",
      "points": 4,
      "prompt": "Select ALL accurate statements regarding Building Automated Recon Scripts: (includes \"dict\")",
      "options": [
        {
          "id": "a",
          "label": "dict"
        },
        {
          "id": "b",
          "label": "Correlate multiple evidence sources before concluding compromise"
        },
        {
          "id": "c",
          "label": "Operate strictly within authorized lab or owned environments"
        },
        {
          "id": "d",
          "label": "Skip verification and assume every anomaly is an active breach"
        }
      ],
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "A dictionary maps keys to values."
    },
    {
      "id": "cs-m04-l03-q4",
      "type": "match",
      "points": 4,
      "prompt": "Match each Building Automated Recon Scripts concept to its accurate security role.",
      "pairs": [
        {
          "id": "p1",
          "left": "Learning objectives",
          "correctRight": "Core technical mechanism & baseline behavior"
        },
        {
          "id": "p2",
          "left": "Trust Boundary",
          "correctRight": "Point where untrusted input must be validated"
        },
        {
          "id": "p3",
          "left": "Evidence Correlation",
          "correctRight": "Combining logs, state & config before concluding"
        },
        {
          "id": "p4",
          "left": "Authorized Lab Scope",
          "correctRight": "Localhost, isolated VMs & synthetic datasets"
        }
      ],
      "rightOptions": [
        "Core technical mechanism & baseline behavior",
        "Point where untrusted input must be validated",
        "Combining logs, state & config before concluding",
        "Localhost, isolated VMs & synthetic datasets"
      ],
      "explanation": "Each concept maps to its defensive engineering role."
    },
    {
      "id": "cs-m04-l03-q5",
      "type": "order",
      "points": 6,
      "prompt": "Order the safe Building Automated Recon Scripts investigation & verification workflow from first (1) to last (4).",
      "items": [
        {
          "id": "s1",
          "label": "Confirm authorized scope and read-only baseline"
        },
        {
          "id": "s2",
          "label": "Inspect Learning objectives evidence"
        },
        {
          "id": "s3",
          "label": "Correlate findings with logs and access controls"
        },
        {
          "id": "s4",
          "label": "Document verified findings and apply least-privilege remediation"
        }
      ],
      "correctOrder": [
        "s1",
        "s2",
        "s3",
        "s4"
      ],
      "explanation": "Scope → inspect → correlate → document & remediate."
    },
    {
      "id": "cs-m04-l03-q6",
      "type": "true_false_reason",
      "points": 6,
      "prompt": "Evaluate: \"A single anomalous alert or unexpected output in Building Automated Recon Scripts automatically proves a confirmed security breach.\"",
      "reasonOptions": [
        {
          "id": "r1",
          "label": "Single anomalies are investigation leads; analysts must correlate logs, host state, and context before confirming"
        },
        {
          "id": "r2",
          "label": "Any unexpected output is guaranteed malware with zero false positives"
        },
        {
          "id": "r3",
          "label": "Logs should be deleted immediately before checking context"
        }
      ],
      "correct": {
        "statement": false,
        "reason": "r1"
      },
      "explanation": "False. Single indicators are leads requiring multi-source correlation."
    },
    {
      "id": "cs-m04-l03-q7",
      "type": "log_analysis",
      "points": 6,
      "prompt": "Review the scenario snippet for Building Automated Recon Scripts. What is the most technically sound next step?",
      "logSnippet": "[AUDIT] module=04 lesson=03 event=unexpected_state status=observed\n[NOTE] Single indicator recorded; host & identity logs not yet correlated",
      "options": [
        {
          "id": "a",
          "label": "Correlate the observation with host, identity, and configuration logs before concluding"
        },
        {
          "id": "b",
          "label": "Immediately wipe the system without preserving evidence"
        },
        {
          "id": "c",
          "label": "Ignore all telemetry permanently"
        },
        {
          "id": "d",
          "label": "Disable all security controls to simplify troubleshooting"
        }
      ],
      "correct": "a",
      "explanation": "Always correlate observations with host, identity, and config logs while preserving evidence."
    },
    {
      "id": "cs-m04-l03-q8",
      "type": "short_answer",
      "points": 6,
      "minLength": 35,
      "prompt": "Why should network scripts use timeouts and explicit scope controls?",
      "rubric": {
        "requiredConceptGroups": [
          [
            "timeouts"
          ],
          [
            "prevent"
          ],
          [
            "indefinite"
          ],
          [
            "waits"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "Timeouts prevent indefinite waits; scope controls constrain actions to authorized targets and reduce unintended impact."
    },
    {
      "id": "cs-m04-l03-q9",
      "type": "short_answer",
      "points": 10,
      "minLength": 35,
      "prompt": "A log parser extracts 20 failed-login events for one account. Explain how you would triage this observation without overstating the conclusion.",
      "rubric": {
        "requiredConceptGroups": [
          [
            "preserve"
          ],
          [
            "events"
          ],
          [
            "provenance"
          ],
          [
            "validate"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "Preserve raw events and provenance; validate timestamps, account and source fields; establish time window and source context; compare successful logins and other telemetry; consider benign causes such as misconfigured clients; report as an indicator requiring investigation, not confirmed compromise."
    },
    {
      "id": "cs-m04-l03-q10",
      "type": "short_answer",
      "points": 10,
      "minLength": 35,
      "prompt": "A script accepts a hostname from a user and performs TCP checks. Specify safeguards required before any connection attempt.",
      "rubric": {
        "requiredConceptGroups": [
          [
            "require"
          ],
          [
            "written"
          ],
          [
            "authorization"
          ],
          [
            "configured"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "Require written authorization and configured allowlist; validate hostname/IP and permitted port; resolve and verify resulting addresses remain in scope; use timeout and low rate; restrict methods; log attempts; fail closed on invalid scope."
    },
    {
      "id": "cs-m04-l03-q11",
      "type": "short_answer",
      "points": 10,
      "minLength": 35,
      "prompt": "Review: query = \"SELECT * FROM users WHERE name = '\" + username + \"'\". Identify the vulnerability and rewrite the approach safely for SQLite.",
      "rubric": {
        "requiredConceptGroups": [
          [
            "vulnerable"
          ],
          [
            "injection"
          ],
          [
            "because"
          ],
          [
            "untrusted"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "The code is vulnerable to SQL injection because untrusted username is concatenated into SQL syntax. Use connection.execute(\"SELECT * FROM users WHERE name = ?\", (username,))."
    },
    {
      "id": "cs-m04-l03-q12",
      "type": "short_answer",
      "points": 10,
      "minLength": 35,
      "prompt": "Explain why subprocess.run('tool ' + user_value, shell=True) is unsafe and give a safer design.",
      "rubric": {
        "requiredConceptGroups": [
          [
            "shell"
          ],
          [
            "interprets"
          ],
          [
            "metacharacters"
          ],
          [
            "controlled"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "The shell interprets metacharacters in user-controlled text, allowing command injection. Prefer subprocess.run([fixed_executable, validated_argument], shell=False, check=True, timeout=...), with a fixed executable and allowlisted/validated argument."
    },
    {
      "id": "cs-m04-l03-q13",
      "type": "short_answer",
      "points": 10,
      "minLength": 35,
      "prompt": "Design a small log-analysis workflow that reads synthetic records, extracts fields, validates them and produces a JSON summary. Describe stages and error handling.",
      "rubric": {
        "requiredConceptGroups": [
          [
            "while"
          ],
          [
            "preserving"
          ],
          [
            "source"
          ],
          [
            "number"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "Read line-by-line while preserving raw line/source/line number; parse documented format; validate required fields and types; track unmatched/rejected records; aggregate relevant counts; serialize summary to separate output; handle I/O and parse errors explicitly."
    },
    {
      "id": "cs-m04-l03-q14",
      "type": "short_answer",
      "points": 10,
      "minLength": 35,
      "prompt": "Propose a secure local Python mini-project that demonstrates this module's learning outcomes. Include scope, core functions, tests and limitations.",
      "rubric": {
        "requiredConceptGroups": [
          [
            "local"
          ],
          [
            "defensive"
          ],
          [
            "audit"
          ],
          [
            "utility"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "A local defensive audit utility can parse synthetic authentication logs, validate structured fields, summarize repeated failures, optionally inspect a localhost-only test service, and store results in JSON. It should enforce scope, use timeouts, avoid shell construction, protect secrets, test malformed input and state that alerts are not proof."
    }
  ]
};
