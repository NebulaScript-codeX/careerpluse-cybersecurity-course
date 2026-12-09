// Student-facing lesson content for cs-m04-l01
export const M04_L1_LESSON_CONTENT = {
  "lessonSlug": "cs-m04-l01",
  "lessonNumber": 1,
  "title": "Python Core Syntax for Security",
  "estimatedTime": "75–100 min",
  "difficulty": "Beginner to Intermediate",
  "xp": 150,
  "prerequisites": [
    "M03 — Linux for Hackers"
  ],
  "objectives": [
    "Master core concepts and defensive practices in Python Core Syntax for Security.",
    "Apply safe, validated Python 3 scripting in an isolated local lab.",
    "Analyze code, logs, and security boundaries without overclaiming."
  ],
  "slides": [
    {
      "id": 1,
      "eyebrow": "Slide 01 · Module 04 L01",
      "title": "Python Core Syntax for Security",
      "subtitle": "Core concepts, threat context, and defensive objectives.",
      "badge": "M04 · L01",
      "narration": "Welcome to Python Core Syntax for Security. This lesson builds practical understanding of Learning objectives and how defenders apply these principles in real-world security operations.",
      "keyPoints": [
        "Learning objectives",
        "Understand both attacker mechanics and defensive controls",
        "Operate strictly within authorized lab scope"
      ]
    },
    {
      "id": 2,
      "eyebrow": "Slide 02 · Core Mechanics",
      "title": "Learning objectives",
      "subtitle": "Foundational concepts and technical behavior.",
      "badge": "Fundamentals",
      "narration": "Prerequisites: Basic computer usage and familiarity with a command line. Complete M01–M03 concepts where applicable.",
      "keyPoints": [
        "Distinguish observable evidence from assumptions",
        "Verify configuration and state before acting",
        "Document findings clearly"
      ]
    },
    {
      "id": 3,
      "eyebrow": "Slide 03 · Defensive Controls",
      "title": "1. Python in a security workflow",
      "subtitle": "Mitigations, hardening, and least-privilege boundaries.",
      "badge": "Defense",
      "narration": "A security script should turn a repeatable task into a predictable, reviewable process. Typical defensive uses include parsing exported logs, validating configuration, calculating file hashes and summarizing authorized lab observations. Python does not grant permission to access a system: authorization and scope must be established before a script runs.",
      "keyPoints": [
        "Enforce least privilege at trust boundaries",
        "Validate inputs and configurations explicitly",
        "Avoid single-point-of-failure assumptions"
      ]
    },
    {
      "id": 4,
      "eyebrow": "Slide 04 · Practical Analysis",
      "title": "2. Variables, types and operators",
      "subtitle": "Inspecting telemetry, logs, and system state safely.",
      "badge": "Analysis",
      "narration": "Variables bind names to values. Common types are str, int, float, bool and None. Lists preserve ordered items, tuples are immutable sequences, dictionaries map keys to values, and sets hold unique values. Use explicit conversions when reading text input; do not assume a string containing digits is already an integer.",
      "keyPoints": [
        "Correlate multiple telemetry sources",
        "Preserve raw evidence and provenance",
        "Check tool permissions and scope"
      ]
    },
    {
      "id": 5,
      "eyebrow": "Slide 05 · Guided Lab",
      "title": "Guided Lab: Python Core Syntax for Security",
      "subtitle": "Safe, reproducible practice in an isolated environment.",
      "badge": "Hands-On Lab",
      "narration": "Practice the lesson commands and workflows inside your isolated local VM or synthetic dataset, then clean up safely.",
      "keyPoints": [
        "Use localhost or authorized lab VMs only",
        "Never test against unauthorized external targets",
        "Verify expected vs. observed output"
      ]
    },
    {
      "id": 6,
      "eyebrow": "Slide 06 · Assessment Ready",
      "title": "14-Question Graded Assessment",
      "subtitle": "100 marks · 60% passing threshold · +150 XP.",
      "badge": "+150 XP",
      "narration": "Complete the 14-question assessment for Python Core Syntax for Security with at least 60% to mark the lesson completed and earn +150 XP.",
      "keyPoints": [
        "14 mixed-format questions (100 marks)",
        "60% passing threshold",
        "+150 XP awarded once on first pass"
      ]
    }
  ],
  "topics": [
    {
      "id": "t1",
      "badge": "T1",
      "title": "Learning objectives",
      "subtitle": "Prerequisites: Basic computer usage and familiarity with a command line. Complete M01–M03 ",
      "paragraphs": [
        "Prerequisites: Basic computer usage and familiarity with a command line. Complete M01–M03 concepts where applicable.",
        "Explain how Python scripts support defensive security workflows. · Use variables, core data types and operators correctly. · Control program flow with conditions and loops. · Create reusable functions and work with collections. · Handle expected errors without hiding failures. · Write and test a small security-oriented script.",
        "Always validate untrusted input at trust boundaries before converting types (e.g., int(port) inside try/except ValueError) so malformed data cannot crash automation.",
        "In security operations, Learning objectives requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "table": {
        "headers": [
          "Python Construct",
          "Security Use Case",
          "Defensive Best Practice"
        ],
        "rows": [
          [
            "str / f-strings",
            "Formatting alerts & reports",
            "Never build shell/SQL strings via f-strings; use parameterized APIs"
          ],
          [
            "list / set / dict",
            "IOC deduplication & host mapping",
            "Use sets for fast IP/domain lookups; validate dict keys with .get()"
          ],
          [
            "try / except",
            "Resilient log & network parsing",
            "Catch specific exceptions (ValueError, OSError) and preserve error context"
          ],
          [
            "def + type hints",
            "Modular security checks",
            "Keep functions single-purpose with explicit return values"
          ]
        ]
      }
    },
    {
      "id": "t2",
      "badge": "T2",
      "title": "1. Python in a security workflow",
      "subtitle": "A security script should turn a repeatable task into a predictable, reviewable process. Ty",
      "paragraphs": [
        "A security script should turn a repeatable task into a predictable, reviewable process. Typical defensive uses include parsing exported logs, validating configuration, calculating file hashes and summarizing authorized lab observations. Python does not grant permission to access a system: authorization and scope must be established before a script runs.",
        "Prefer explicit data structures (lists for ordered items, sets for O(1) membership/deduplication, dicts for key-value lookups) when processing security telemetry.",
        "In security operations, 1. Python in a security workflow requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "1. Python in a security workflow Diagram",
        "caption": "1. Python in a security workflow",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"1. Python in a security workflow\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>1. Python in a security workflow</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">INPUT</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">VALIDATE</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">PROCESS</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">REPORT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t3",
      "badge": "T3",
      "title": "2. Variables, types and operators",
      "subtitle": "Variables bind names to values. Common types are str, int, float, bool and None. Lists pre",
      "paragraphs": [
        "Variables bind names to values. Common types are str, int, float, bool and None. Lists preserve ordered items, tuples are immutable sequences, dictionaries map keys to values, and sets hold unique values. Use explicit conversions when reading text input; do not assume a string containing digits is already an integer.",
        "Never use bare except: blocks—catch specific exceptions and log context so real errors are not silently swallowed.",
        "In security operations, 2. Variables, types and operators requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "2. Variables, types and operators Diagram",
        "caption": "2. Variables, types and operators",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"2. Variables, types and operators\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>2. Variables, types and operators</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">INPUT</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">VALIDATE</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">PROCESS</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">REPORT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t4",
      "badge": "T4",
      "title": "3. Conditions and loops",
      "subtitle": "if/elif/else selects a path; for iterates over a sequence; while repeats while a condition",
      "paragraphs": [
        "if/elif/else selects a path; for iterates over a sequence; while repeats while a condition remains true. Use clear boundary conditions and avoid infinite loops. A loop should process each record once unless the task explicitly requires retry logic.",
        "Always validate untrusted input at trust boundaries before converting types (e.g., int(port) inside try/except ValueError) so malformed data cannot crash automation.",
        "In security operations, 3. Conditions and loops requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "3. Conditions and loops Diagram",
        "caption": "3. Conditions and loops",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"3. Conditions and loops\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>3. Conditions and loops</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">INPUT</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">VALIDATE</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">PROCESS</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">REPORT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t5",
      "badge": "T5",
      "title": "4. Functions and reusable code",
      "subtitle": "Functions package a single responsibility behind a clear interface. Prefer parameters and ",
      "paragraphs": [
        "Functions package a single responsibility behind a clear interface. Prefer parameters and return values over hidden global state. Add docstrings for purpose, expected input and return value. Keep collection, validation and reporting logic separate so each part can be tested.",
        "Prefer explicit data structures (lists for ordered items, sets for O(1) membership/deduplication, dicts for key-value lookups) when processing security telemetry.",
        "In security operations, 4. Functions and reusable code requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "4. Functions and reusable code Diagram",
        "caption": "4. Functions and reusable code",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"4. Functions and reusable code\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>4. Functions and reusable code</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">INPUT</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">VALIDATE</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">PROCESS</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">REPORT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t6",
      "badge": "T6",
      "title": "5. Collections and strings",
      "subtitle": "Lists are useful for ordered findings, dictionaries for structured records, sets for dedup",
      "paragraphs": [
        "Lists are useful for ordered findings, dictionaries for structured records, sets for deduplication and tuples for fixed groups of values. String methods such as strip, lower, split and startswith are useful for normalizing records. Preserve original evidence when normalization could change meaning.",
        "Never use bare except: blocks—catch specific exceptions and log context so real errors are not silently swallowed.",
        "In security operations, 5. Collections and strings requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "5. Collections and strings Diagram",
        "caption": "5. Collections and strings",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"5. Collections and strings\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>5. Collections and strings</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">INPUT</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">VALIDATE</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">PROCESS</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">REPORT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t7",
      "badge": "T7",
      "title": "6. Exceptions, modules and script structure",
      "subtitle": "Catch exceptions you can handle meaningfully. Avoid broad except: pass because it conceals",
      "paragraphs": [
        "Catch exceptions you can handle meaningfully. Avoid broad except: pass because it conceals failures. Use import to reuse standard-library functionality and the __name__ == &#x27;__main__&#x27; guard to separate reusable definitions from script execution.",
        "Always validate untrusted input at trust boundaries before converting types (e.g., int(port) inside try/except ValueError) so malformed data cannot crash automation.",
        "In security operations, 6. Exceptions, modules and script structure requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "6. Exceptions, modules and script structure Diagram",
        "caption": "6. Exceptions, modules and script structure",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"6. Exceptions, modules and script structure\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>6. Exceptions, modules and script structure</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">INPUT</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">VALIDATE</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">PROCESS</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">REPORT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t8",
      "badge": "T8",
      "title": "A small, defensive threshold checker",
      "subtitle": "def classify_attempts(count, threshold=5): if not isinstance(count, int) or count < 0: rai",
      "paragraphs": [
        "def classify_attempts(count, threshold=5): if not isinstance(count, int) or count < 0: raise ValueError(\"count must be a non-negative integer\") if count >= threshold: return \"REVIEW\" return \"NORMAL\" if __name__ == \"__main__\": samples = [0, 2, 5, 8] for sample in samples: print(sample, classify_attempts(sample)) Copy code The function validates its input before making a decision. It returns a label rather than printing from inside the function, which makes it reusable and testable. The main guard prevents the sample loop from running when this file is imported as a module.",
        "Prefer explicit data structures (lists for ordered items, sets for O(1) membership/deduplication, dicts for key-value lookups) when processing security telemetry.",
        "In security operations, A small, defensive threshold checker requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "codeBlocks": [
        {
          "title": "A small, defensive threshold checker — Example 1",
          "code": "def classify_attempts(count, threshold=5): if not isinstance(count, int) or count < 0: raise ValueError(\"count must be a non-negative integer\") if count >= threshold: return \"REVIEW\" return \"NORMAL\" if __name__ == \"__main__\": samples = [0, 2, 5, 8] for sample in samples: print(sample, classify_attempts(sample))"
        }
      ]
    },
    {
      "id": "t9",
      "badge": "T9",
      "title": "Lab: Build a failed-attempt threshold summarizer",
      "subtitle": "Create a Python file named attempt_summary.py. · Use the sample list [1, 2, 5, 0, 7, 3] as",
      "paragraphs": [
        "Create a Python file named attempt_summary.py. · Use the sample list [1, 2, 5, 0, 7, 3] as synthetic attempt counts for separate test accounts. · Write a function that rejects negative or non-integer values and classifies values at or above 5 as REVIEW. · Print a summary containing the number of REVIEW items and the total number of records. · Test boundary values 4 and 5, plus invalid input such as -1 and &#x27;five&#x27;. · Record what the output means and why a threshold alert is only a lead for review, not proof of compromise. · Change the threshold to a function parameter and test thresholds 3 and 6. · Use a set to report unique usernames while preserving the original list for evidence. · Add a function that returns a dictionary with total, review_count and normal_count.",
        "Never use bare except: blocks—catch specific exceptions and log context so real errors are not silently swallowed.",
        "In security operations, Lab: Build a failed-attempt threshold summarizer requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    },
    {
      "id": "t10",
      "badge": "T10",
      "title": "Common mistakes",
      "subtitle": "Using input() text directly in numeric comparisons. · Using == where a range comparison is",
      "paragraphs": [
        "Using input() text directly in numeric comparisons. · Using == where a range comparison is required. · Mutating a list while iterating over it. · Catching every exception and ignoring it. · Treating an alert threshold as proof of malicious activity.",
        "Always validate untrusted input at trust boundaries before converting types (e.g., int(port) inside try/except ValueError) so malformed data cannot crash automation.",
        "In security operations, Common mistakes requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    },
    {
      "id": "t11",
      "badge": "T11",
      "title": "Key takeaways",
      "subtitle": "Validate inputs at trust boundaries. · Keep functions small and testable. · Choose collect",
      "paragraphs": [
        "Validate inputs at trust boundaries. · Keep functions small and testable. · Choose collections based on the data model. · Preserve source evidence and explain uncertainty. · Make errors visible and actionable.",
        "Prefer explicit data structures (lists for ordered items, sets for O(1) membership/deduplication, dicts for key-value lookups) when processing security telemetry.",
        "In security operations, Key takeaways requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    },
    {
      "id": "t12",
      "badge": "T12",
      "title": "Interview preparation",
      "subtitle": "It supports fast automation, data parsing and integration with system tools; scripts still",
      "paragraphs": [
        "It supports fast automation, data parsing and integration with system tools; scripts still require authorization, validation and testing.",
        "A list is mutable; a tuple is immutable and often represents a fixed group of values.",
        "It maps keys to values, making structured records easy to represent and access.",
        "The value sent back to the caller with return; it can be tested and reused.",
        "Input may be malformed or untrusted; validation prevents unexpected types and values from corrupting processing.",
        "It hides failures and makes debugging and operational review difficult.",
        "Never use bare except: blocks—catch specific exceptions and log context so real errors are not silently swallowed.",
        "In security operations, Interview preparation requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    }
  ],
  "lab": {
    "title": "Guided Lab: Python Core Syntax for Security",
    "environment": "Isolated local Python 3 / Linux lab VM only",
    "safetyNote": "Execute all scripts strictly against localhost (127.0.0.1) or authorized local test files.",
    "steps": [
      {
        "step": 1,
        "title": "Verify Python 3 environment",
        "command": "python3 --version",
        "explanation": "Confirm Python 3 is available in your isolated lab."
      },
      {
        "step": 2,
        "title": "Run lesson code examples safely",
        "command": "mkdir -p ~/m04_lab && cd ~/m04_lab",
        "explanation": "Test the lesson scripts inside ~/m04_lab on local sample data."
      }
    ]
  },
  "connections": [
    {
      "title": "Programming for Security (Module 04)",
      "description": "Builds Python automation and secure coding skills for Python Core Syntax for Security."
    }
  ],
  "revisionNotes": [
    "Learning objectives: Prerequisites: Basic computer usage and familiarity with a command line. Complete M01–M03 concepts where appli...",
    "1. Python in a security workflow: A security script should turn a repeatable task into a predictable, reviewable process. Typical defensive uses...",
    "2. Variables, types and operators: Variables bind names to values. Common types are str, int, float, bool and None. Lists preserve ordered items,...",
    "3. Conditions and loops: if/elif/else selects a path; for iterates over a sequence; while repeats while a condition remains true. Use c..."
  ],
  "glossary": [
    {
      "term": "Trust Boundary",
      "definition": "Interface where untrusted input enters and must be validated."
    },
    {
      "term": "Provenance",
      "definition": "Traceability back to original raw logs or source files."
    }
  ],
  "exercises": [
    "Review all code examples in Python Core Syntax for Security and test them in ~/m04_lab."
  ],
  "references": [
    {
      "title": "Python 3 Official Documentation",
      "url": "https://docs.python.org/3/"
    },
    {
      "title": "OWASP Secure Coding Practices",
      "url": "https://owasp.org/www-project-secure-coding-practices-quick-reference-guide/"
    }
  ]
};
