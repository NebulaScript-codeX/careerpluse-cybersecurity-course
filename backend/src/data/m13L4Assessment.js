// Backend-only assessment for cs-m13-l04
export const M13_L4_ASSESSMENT = {
  "lessonId": "cs-m13-l04",
  "courseId": "cybersecurity",
  "moduleId": "13",
  "lessonNumber": 4,
  "title": "Module 13 · Lesson 04 Assessment: Cloud Monitoring, Logging & Serverless Security",
  "sourceStatus": "complete",
  "passPercent": 60,
  "totalPoints": 100,
  "xpReward": 150,
  "minutesSpent": 90,
  "questions": [
    {
      "id": "cs-m13-l04-q1",
      "type": "mcq",
      "points": 4,
      "prompt": "Which principle should guide work on Cloud Monitoring, Logging & Serverless Security in a professional assessment?",
      "options": [
        {
          "id": "a",
          "label": "Use the most intrusive technique first"
        },
        {
          "id": "b",
          "label": "Confirm authorization, scope and objective before testing"
        },
        {
          "id": "c",
          "label": "Treat every tool output as confirmed evidence"
        },
        {
          "id": "d",
          "label": "Skip documentation if the tool succeeds"
        }
      ],
      "correct": "b",
      "explanation": "Scope, authorization and a clear objective establish the safe and valid boundary."
    },
    {
      "id": "cs-m13-l04-q2",
      "type": "mcq",
      "points": 4,
      "prompt": "A single unverified tool output is always sufficient to prove a security weakness.",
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
      "explanation": "Outputs require contextual interpretation and, where appropriate, independent validation."
    },
    {
      "id": "cs-m13-l04-q3",
      "type": "short_answer",
      "points": 4,
      "minLength": 25,
      "prompt": "The record that identifies where evidence came from, when it was collected and how it was handled is called evidence ________.",
      "rubric": {
        "requiredConceptGroups": [
          [
            "security"
          ],
          [
            "control"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "provenance"
    },
    {
      "id": "cs-m13-l04-q4",
      "type": "match",
      "points": 8,
      "prompt": "Match each Cloud Monitoring, Logging & Serverless Security concept to its accurate security role.",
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
      "id": "cs-m13-l04-q5",
      "type": "order",
      "points": 8,
      "prompt": "Order the safe Cloud Monitoring, Logging & Serverless Security investigation & verification workflow from first (1) to last (4).",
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
      "id": "cs-m13-l04-q6",
      "type": "true_false_reason",
      "points": 10,
      "prompt": "Evaluate: \"A single anomalous alert or unexpected output in Cloud Monitoring, Logging & Serverless Security automatically proves a confirmed security breach.\"",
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
      "id": "cs-m13-l04-q7",
      "type": "log_analysis",
      "points": 8,
      "prompt": "Review the scenario snippet for Cloud Monitoring, Logging & Serverless Security. What is the most technically sound next step?",
      "logSnippet": "[AUDIT] module=13 lesson=04 event=unexpected_state status=observed\n[NOTE] Single indicator recorded; host & identity logs not yet correlated",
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
      "id": "cs-m13-l04-q8",
      "type": "short_answer",
      "points": 6,
      "minLength": 25,
      "prompt": "Define the main purpose of Cloud Monitoring, Logging & Serverless Security and name two limitations an analyst should document.",
      "rubric": {
        "requiredConceptGroups": [
          [
            "purpose"
          ],
          [
            "specific"
          ],
          [
            "explanation"
          ],
          [
            "limitations"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "Purpose-specific explanation plus limitations such as incomplete coverage, false positives, environment dependence, stale data or access constraints."
    },
    {
      "id": "cs-m13-l04-q9",
      "type": "short_answer",
      "points": 8,
      "minLength": 25,
      "prompt": "A lab report shows: Check A = pass at 09:00; Check B = warning at 09:03; Check C = not run due to permission denied. What can be concluded and what must not be claimed?",
      "rubric": {
        "requiredConceptGroups": [
          [
            "passed"
          ],
          [
            "needs"
          ],
          [
            "investigation"
          ],
          [
            "coverage"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "A passed, B needs investigation, and C is a coverage gap. Do not claim the entire control/environment is secure or compromised. Record permissions limitation and perform authorized follow-up."
    },
    {
      "id": "cs-m13-l04-q10",
      "type": "short_answer",
      "points": 8,
      "minLength": 25,
      "prompt": "Select all items that improve evidence quality.",
      "rubric": {
        "requiredConceptGroups": [
          [
            "timestamp"
          ],
          [
            "version"
          ],
          [
            "configuration"
          ],
          [
            "output"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "Timestamp and time zone Tool/version and configuration Raw output reference Scope and operator Confidence and limitations"
    },
    {
      "id": "cs-m13-l04-q11",
      "type": "short_answer",
      "points": 8,
      "minLength": 25,
      "prompt": "A repeated lab check returns inconsistent results. Give a structured troubleshooting sequence.",
      "rubric": {
        "requiredConceptGroups": [
          [
            "compare"
          ],
          [
            "timestamps"
          ],
          [
            "zones"
          ],
          [
            "confirm"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "Compare timestamps and time zones; confirm same target/scope; compare tool versions and configuration; check cache/state and permissions; inspect raw outputs; repeat in a controlled manner; document unresolved uncertainty."
    },
    {
      "id": "cs-m13-l04-q12",
      "type": "short_answer",
      "points": 6,
      "minLength": 25,
      "prompt": "True or False: If a check cannot run because of insufficient permissions, the analyst may record it as passed if no warning appeared. Explain.",
      "rubric": {
        "requiredConceptGroups": [
          [
            "security"
          ],
          [
            "control"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "False"
    },
    {
      "id": "cs-m13-l04-q13",
      "type": "short_answer",
      "points": 8,
      "minLength": 25,
      "prompt": "Design a small, safe practical exercise for Cloud Monitoring, Logging & Serverless Security. Include objective, authorized environment, evidence to collect and cleanup/stop condition.",
      "rubric": {
        "requiredConceptGroups": [
          [
            "bounded"
          ],
          [
            "exercise"
          ],
          [
            "owned"
          ],
          [
            "explicitly"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "A bounded exercise in an owned or explicitly authorized lab; define objective and scope; use synthetic data; record timestamp/configuration/raw evidence; validate results; stop on unexpected impact; clean temporary artifacts."
    },
    {
      "id": "cs-m13-l04-q14",
      "type": "short_answer",
      "points": 10,
      "minLength": 25,
      "prompt": "Write a concise finding structure for a confirmed issue discovered during this lesson. Include evidence, impact, confidence, limitation and remediation.",
      "rubric": {
        "requiredConceptGroups": [
          [
            "include"
          ],
          [
            "title"
          ],
          [
            "affected"
          ],
          [
            "authorized"
          ]
        ],
        "minGroupsMatched": 2
      },
      "explanation": "Include title, affected authorized asset, summary, reproducible evidence with timestamps, impact and affected security property, severity rationale, confidence, limitations, remediation, owner and retest criteria."
    }
  ]
};
