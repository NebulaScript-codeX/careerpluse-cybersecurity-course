// Student-facing lesson content for cs-m04-l04
export const M04_L4_LESSON_CONTENT = {
  "lessonSlug": "cs-m04-l04",
  "lessonNumber": 4,
  "title": "Writing Injection-Safe Code",
  "estimatedTime": "75–100 min",
  "difficulty": "Beginner to Intermediate",
  "xp": 150,
  "prerequisites": [
    "M04 L3 — Building Automated Recon Scripts"
  ],
  "objectives": [
    "Master core concepts and defensive practices in Writing Injection-Safe Code.",
    "Apply safe, validated Python 3 scripting in an isolated local lab.",
    "Analyze code, logs, and security boundaries without overclaiming."
  ],
  "slides": [
    {
      "id": 1,
      "eyebrow": "Slide 01 · Module 04 L04",
      "title": "Writing Injection-Safe Code",
      "subtitle": "Core concepts, threat context, and defensive objectives.",
      "badge": "M04 · L04",
      "narration": "Welcome to Writing Injection-Safe Code. This lesson builds practical understanding of Learning objectives and how defenders apply these principles in real-world security operations.",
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
      "title": "1. Injection fundamentals",
      "subtitle": "Mitigations, hardening, and least-privilege boundaries.",
      "badge": "Defense",
      "narration": "Injection occurs when an application mixes untrusted input with instructions interpreted by another component. Examples include SQL, operating-system commands and template languages. The root issue is loss of separation between code and data. Validation is useful, but the strongest defense is an API that preserves this separation.",
      "keyPoints": [
        "Enforce least privilege at trust boundaries",
        "Validate inputs and configurations explicitly",
        "Avoid single-point-of-failure assumptions"
      ]
    },
    {
      "id": 4,
      "eyebrow": "Slide 04 · Practical Analysis",
      "title": "2. SQL injection and parameterized queries",
      "subtitle": "Inspecting telemetry, logs, and system state safely.",
      "badge": "Analysis",
      "narration": "Unsafe SQL concatenates user-controlled text into a query string. An attacker may alter the query structure. Parameterized queries send SQL structure and values separately so the database treats values as data. Placeholders vary by database driver; follow that driver&#x27;s documentation.",
      "keyPoints": [
        "Correlate multiple telemetry sources",
        "Preserve raw evidence and provenance",
        "Check tool permissions and scope"
      ]
    },
    {
      "id": 5,
      "eyebrow": "Slide 05 · Guided Lab",
      "title": "Guided Lab: Writing Injection-Safe Code",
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
      "narration": "Complete the 14-question assessment for Writing Injection-Safe Code with at least 60% to mark the lesson completed and earn +150 XP.",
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
        "Explain how injection occurs when data changes program syntax. · Recognize unsafe command and SQL construction patterns. · Use parameterized SQL queries instead of string concatenation. · Execute subprocesses with argument lists and controlled inputs. · Apply allowlist validation and safe error handling. · Build and test a small injection-resistant local application.",
        "Use parameterized queries (? or %s placeholders) for SQL—never string concatenation or f-strings—so user input is treated strictly as data, never executable syntax.",
        "In security operations, Learning objectives requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "table": {
        "headers": [
          "Vulnerability Class",
          "Unsafe Pattern",
          "Injection-Safe Pattern"
        ],
        "rows": [
          [
            "SQL Injection",
            "f\"SELECT * FROM users WHERE id={uid}\"",
            "cursor.execute(\"SELECT * FROM users WHERE id=?\", (uid,))"
          ],
          [
            "Command Injection",
            "subprocess.run(f\"ping {host}\", shell=True)",
            "subprocess.run([\"ping\", \"-c\", \"1\", host], shell=False)"
          ],
          [
            "Path Traversal",
            "open(os.path.join(base, user_file))",
            "Resolve realpath & verify it starts with base directory"
          ]
        ]
      }
    },
    {
      "id": "t2",
      "badge": "T2",
      "title": "1. Injection fundamentals",
      "subtitle": "Injection occurs when an application mixes untrusted input with instructions interpreted b",
      "paragraphs": [
        "Injection occurs when an application mixes untrusted input with instructions interpreted by another component. Examples include SQL, operating-system commands and template languages. The root issue is loss of separation between code and data. Validation is useful, but the strongest defense is an API that preserves this separation.",
        "Avoid shell=True in subprocess.run(); pass a list of arguments (e.g., [\"ping\", \"-c\", \"2\", host]) after validating input against a strict allowlist.",
        "In security operations, 1. Injection fundamentals requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "1. Injection fundamentals Diagram",
        "caption": "1. Injection fundamentals",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"1. Injection fundamentals\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>1. Injection fundamentals</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">UNTRUSTED DATA</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">SAFE API</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">INTERPRET</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">CONTROLLED OUTPUT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t3",
      "badge": "T3",
      "title": "2. SQL injection and parameterized queries",
      "subtitle": "Unsafe SQL concatenates user-controlled text into a query string. An attacker may alter th",
      "paragraphs": [
        "Unsafe SQL concatenates user-controlled text into a query string. An attacker may alter the query structure. Parameterized queries send SQL structure and values separately so the database treats values as data. Placeholders vary by database driver; follow that driver&#x27;s documentation.",
        "Apply context-appropriate output encoding (e.g., HTML escaping) and principle of least privilege on database/service accounts.",
        "In security operations, 2. SQL injection and parameterized queries requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "2. SQL injection and parameterized queries Diagram",
        "caption": "2. SQL injection and parameterized queries",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"2. SQL injection and parameterized queries\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>2. SQL injection and parameterized queries</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">UNTRUSTED DATA</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">SAFE API</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">INTERPRET</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">CONTROLLED OUTPUT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t4",
      "badge": "T4",
      "title": "3. Command injection and subprocess",
      "subtitle": "Passing a constructed string to a shell can cause metacharacters in input to be interprete",
      "paragraphs": [
        "Passing a constructed string to a shell can cause metacharacters in input to be interpreted as shell syntax. Prefer subprocess.run with an argument list and shell=False (the default). Validate each argument against the intended type and allowed values. Avoid accepting arbitrary command fragments.",
        "Use parameterized queries (? or %s placeholders) for SQL—never string concatenation or f-strings—so user input is treated strictly as data, never executable syntax.",
        "In security operations, 3. Command injection and subprocess requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "3. Command injection and subprocess Diagram",
        "caption": "3. Command injection and subprocess",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"3. Command injection and subprocess\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>3. Command injection and subprocess</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">UNTRUSTED DATA</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">SAFE API</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">INTERPRET</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">CONTROLLED OUTPUT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t5",
      "badge": "T5",
      "title": "4. Validation, encoding and safe output",
      "subtitle": "Use allowlists for constrained values such as enumerated actions and numeric ranges. Valid",
      "paragraphs": [
        "Use allowlists for constrained values such as enumerated actions and numeric ranges. Validate type, length and format at trust boundaries. Output encoding depends on the destination context: HTML, JavaScript, URL and SQL require different handling. Do not assume one generic sanitizer protects every context.",
        "Avoid shell=True in subprocess.run(); pass a list of arguments (e.g., [\"ping\", \"-c\", \"2\", host]) after validating input against a strict allowlist.",
        "In security operations, 4. Validation, encoding and safe output requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "4. Validation, encoding and safe output Diagram",
        "caption": "4. Validation, encoding and safe output",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"4. Validation, encoding and safe output\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>4. Validation, encoding and safe output</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">UNTRUSTED DATA</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">SAFE API</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">INTERPRET</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">CONTROLLED OUTPUT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t6",
      "badge": "T6",
      "title": "5. Secrets and error handling",
      "subtitle": "Do not hard-code passwords, API keys or tokens in source control. Use a secrets manager or",
      "paragraphs": [
        "Do not hard-code passwords, API keys or tokens in source control. Use a secrets manager or protected environment/configuration mechanism appropriate to the deployment. Avoid logging secrets. Return generic user-facing errors while recording safe diagnostic context for operators.",
        "Apply context-appropriate output encoding (e.g., HTML escaping) and principle of least privilege on database/service accounts.",
        "In security operations, 5. Secrets and error handling requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "5. Secrets and error handling Diagram",
        "caption": "5. Secrets and error handling",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"5. Secrets and error handling\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>5. Secrets and error handling</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">UNTRUSTED DATA</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">SAFE API</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">INTERPRET</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">CONTROLLED OUTPUT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t7",
      "badge": "T7",
      "title": "6. Secure coding review and project",
      "subtitle": "A secure review asks where data enters, how it is validated, whether it reaches an interpr",
      "paragraphs": [
        "A secure review asks where data enters, how it is validated, whether it reaches an interpreter, which identity executes the operation and what gets logged. Build a small local program that reads a constrained value, queries a local SQLite database using placeholders and produces a safe result.",
        "Use parameterized queries (? or %s placeholders) for SQL—never string concatenation or f-strings—so user input is treated strictly as data, never executable syntax.",
        "In security operations, 6. Secure coding review and project requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "6. Secure coding review and project Diagram",
        "caption": "6. Secure coding review and project",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"6. Secure coding review and project\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>6. Secure coding review and project</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">UNTRUSTED DATA</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">SAFE API</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">INTERPRET</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">CONTROLLED OUTPUT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t8",
      "badge": "T8",
      "title": "Parameterized SQLite query and safe input validation",
      "subtitle": "import sqlite3 def find_user_by_name(connection, username): if not isinstance(username, st",
      "paragraphs": [
        "import sqlite3 def find_user_by_name(connection, username): if not isinstance(username, str) or not 1 <= len(username) <= 40: raise ValueError(\"username must contain 1–40 characters\") cursor = connection.execute( \"SELECT id, username FROM users WHERE username = ?\", (username,) ) return cursor.fetchall() # The placeholder keeps username as data, not SQL syntax. Copy code The question-mark placeholder is SQLite&#x27;s parameter marker. The value is passed separately as a one-item tuple. Do not replace this with f-strings or string concatenation. Other database drivers may use different placeholder syntax, so consult the driver documentation.",
        "Avoid shell=True in subprocess.run(); pass a list of arguments (e.g., [\"ping\", \"-c\", \"2\", host]) after validating input against a strict allowlist.",
        "In security operations, Parameterized SQLite query and safe input validation requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "codeBlocks": [
        {
          "title": "Parameterized SQLite query and safe input validation — Example 1",
          "code": "import sqlite3 def find_user_by_name(connection, username): if not isinstance(username, str) or not 1 <= len(username) <= 40: raise ValueError(\"username must contain 1–40 characters\") cursor = connection.execute( \"SELECT id, username FROM users WHERE username = ?\", (username,) ) return cursor.fetchall() # The placeholder keeps username as data, not SQL syntax."
        }
      ]
    },
    {
      "id": "t9",
      "badge": "T9",
      "title": "Lab: Replace unsafe query construction",
      "subtitle": "Create a temporary SQLite database in a dedicated lab directory and a users table with syn",
      "paragraphs": [
        "Create a temporary SQLite database in a dedicated lab directory and a users table with synthetic records. · Write an intentionally unsafe query only as a clearly labelled demonstration; do not connect it to a real database or accept external input. · Observe how concatenating a crafted test string can change the query&#x27;s meaning in the local toy database. · Replace the unsafe construction with a parameterized query using the SQLite driver&#x27;s placeholder syntax. · Test normal input, an unknown username, quotes and a string resembling SQL syntax. · Confirm the query treats every supplied value as data and does not alter the table structure. · Close the connection and remove only the exact temporary lab database file you created. · Write a subprocess example that runs a fixed executable with a validated numeric argument and shell=False. · Create an allowlist validator for an action field with values status, report and help. · Review a sample program and identify where secrets might enter logs or error messages.",
        "Apply context-appropriate output encoding (e.g., HTML escaping) and principle of least privilege on database/service accounts.",
        "In security operations, Lab: Replace unsafe query construction requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    },
    {
      "id": "t10",
      "badge": "T10",
      "title": "Common mistakes",
      "subtitle": "Building SQL with f-strings or concatenation. · Passing untrusted strings to a shell. · As",
      "paragraphs": [
        "Building SQL with f-strings or concatenation. · Passing untrusted strings to a shell. · Assuming blacklist filters are sufficient. · Using one sanitizer for every output context. · Hard-coding secrets or printing them in exceptions. · Returning detailed stack traces to users.",
        "Use parameterized queries (? or %s placeholders) for SQL—never string concatenation or f-strings—so user input is treated strictly as data, never executable syntax.",
        "In security operations, Common mistakes requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    },
    {
      "id": "t11",
      "badge": "T11",
      "title": "Key takeaways",
      "subtitle": "Keep instructions separate from untrusted data. · Use parameterized SQL queries. · Prefer ",
      "paragraphs": [
        "Keep instructions separate from untrusted data. · Use parameterized SQL queries. · Prefer subprocess argument lists and shell=False. · Validate inputs against expected types and ranges. · Protect secrets and avoid leaking sensitive errors. · Test safely in isolated local environments.",
        "Avoid shell=True in subprocess.run(); pass a list of arguments (e.g., [\"ping\", \"-c\", \"2\", host]) after validating input against a strict allowlist.",
        "In security operations, Key takeaways requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    },
    {
      "id": "t12",
      "badge": "T12",
      "title": "Interview preparation",
      "subtitle": "Mixing untrusted input with instructions interpreted by a downstream component.",
      "paragraphs": [
        "Mixing untrusted input with instructions interpreted by a downstream component.",
        "The database receives query structure and values separately, preventing values from being interpreted as SQL syntax.",
        "Correct escaping is context- and driver-dependent; parameter binding is the robust standard approach.",
        "It avoids invoking a shell; arguments are passed directly to the target program.",
        "No. Use safe APIs that separate data from instructions, with validation as an additional control.",
        "Encoding output according to its destination context, such as HTML or JavaScript.",
        "Apply context-appropriate output encoding (e.g., HTML escaping) and principle of least privilege on database/service accounts.",
        "In security operations, Interview preparation requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    }
  ],
  "lab": {
    "title": "Guided Lab: Writing Injection-Safe Code",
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
      "description": "Builds Python automation and secure coding skills for Writing Injection-Safe Code."
    }
  ],
  "revisionNotes": [
    "Learning objectives: Prerequisites: Basic computer usage and familiarity with a command line. Complete M01–M03 concepts where appli...",
    "1. Injection fundamentals: Injection occurs when an application mixes untrusted input with instructions interpreted by another component....",
    "2. SQL injection and parameterized queries: Unsafe SQL concatenates user-controlled text into a query string. An attacker may alter the query structure. P...",
    "3. Command injection and subprocess: Passing a constructed string to a shell can cause metacharacters in input to be interpreted as shell syntax. P..."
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
    "Review all code examples in Writing Injection-Safe Code and test them in ~/m04_lab."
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
