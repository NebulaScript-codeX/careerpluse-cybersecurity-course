// Student-facing lesson content for cs-m04-l02
export const M04_L2_LESSON_CONTENT = {
  "lessonSlug": "cs-m04-l02",
  "lessonNumber": 2,
  "title": "Log Parsing with Regex & JSON",
  "estimatedTime": "75–100 min",
  "difficulty": "Beginner to Intermediate",
  "xp": 150,
  "prerequisites": [
    "M04 L1 — Python Core Syntax for Security"
  ],
  "objectives": [
    "Master core concepts and defensive practices in Log Parsing with Regex & JSON.",
    "Apply safe, validated Python 3 scripting in an isolated local lab.",
    "Analyze code, logs, and security boundaries without overclaiming."
  ],
  "slides": [
    {
      "id": 1,
      "eyebrow": "Slide 01 · Module 04 L02",
      "title": "Log Parsing with Regex & JSON",
      "subtitle": "Core concepts, threat context, and defensive objectives.",
      "badge": "M04 · L02",
      "narration": "Welcome to Log Parsing with Regex & JSON. This lesson builds practical understanding of Learning objectives and how defenders apply these principles in real-world security operations.",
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
      "title": "1. Log sources, structure and evidence",
      "subtitle": "Mitigations, hardening, and least-privilege boundaries.",
      "badge": "Defense",
      "narration": "Logs may come from operating systems, applications, identity services, firewalls and web servers. Formats vary. A record may contain a timestamp, host, process, severity, account, source address and message. Preserve the raw line, source filename and line number alongside parsed fields. Clock skew, missing events and retention limits affect interpretation.",
      "keyPoints": [
        "Enforce least privilege at trust boundaries",
        "Validate inputs and configurations explicitly",
        "Avoid single-point-of-failure assumptions"
      ]
    },
    {
      "id": 4,
      "eyebrow": "Slide 04 · Practical Analysis",
      "title": "2. Safe file handling",
      "subtitle": "Inspecting telemetry, logs, and system state safely.",
      "badge": "Analysis",
      "narration": "Use with open(...) so files close reliably. Specify encoding where known and decide how to handle decoding errors. Read large files line by line instead of loading everything into memory. Treat imported log files as untrusted input; do not execute content found in them.",
      "keyPoints": [
        "Correlate multiple telemetry sources",
        "Preserve raw evidence and provenance",
        "Check tool permissions and scope"
      ]
    },
    {
      "id": 5,
      "eyebrow": "Slide 05 · Guided Lab",
      "title": "Guided Lab: Log Parsing with Regex & JSON",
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
      "narration": "Complete the 14-question assessment for Log Parsing with Regex & JSON with at least 60% to mark the lesson completed and earn +150 XP.",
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
        "Explain the purpose and limitations of security logs. · Read text files safely and preserve original records. · Use regular expressions to extract fields from known formats. · Parse and validate JSON records. · Normalize and aggregate events without losing provenance. · Build a basic defensive log-analysis script.",
        "Compile frequently used regular expressions with re.compile() and test against edge cases (IPv6, malformed lines, unexpected whitespace) to avoid missed events or ReDoS.",
        "In security operations, Learning objectives requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "table": {
        "headers": [
          "Parsing Technique",
          "Best For",
          "Pitfall to Avoid"
        ],
        "rows": [
          [
            "re.search / re.findall",
            "Unstructured syslog / auth.log lines",
            "Catastrophic backtracking (ReDoS) on nested quantifiers"
          ],
          [
            "json.loads()",
            "Structured SIEM / CloudTrail / API logs",
            "Assuming every line is valid JSON without exception handling"
          ],
          [
            "collections.Counter",
            "Counting failed logins or top talkers",
            "Treating high counts alone as proof of compromise"
          ]
        ]
      }
    },
    {
      "id": "t2",
      "badge": "T2",
      "title": "1. Log sources, structure and evidence",
      "subtitle": "Logs may come from operating systems, applications, identity services, firewalls and web s",
      "paragraphs": [
        "Logs may come from operating systems, applications, identity services, firewalls and web servers. Formats vary. A record may contain a timestamp, host, process, severity, account, source address and message. Preserve the raw line, source filename and line number alongside parsed fields. Clock skew, missing events and retention limits affect interpretation.",
        "Use json.loads() / json.load() inside try/except json.JSONDecodeError rather than regex for structured JSON logs—regex breaks on escaped quotes and nested objects.",
        "In security operations, 1. Log sources, structure and evidence requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "1. Log sources, structure and evidence Diagram",
        "caption": "1. Log sources, structure and evidence",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"1. Log sources, structure and evidence\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>1. Log sources, structure and evidence</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">RAW EVENT</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">PARSE</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">VALIDATE</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">AGGREGATE</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t3",
      "badge": "T3",
      "title": "2. Safe file handling",
      "subtitle": "Use with open(...) so files close reliably. Specify encoding where known and decide how to",
      "paragraphs": [
        "Use with open(...) so files close reliably. Specify encoding where known and decide how to handle decoding errors. Read large files line by line instead of loading everything into memory. Treat imported log files as untrusted input; do not execute content found in them.",
        "Always preserve raw log lines, filenames, and line numbers alongside parsed fields so analysts can verify findings against original evidence.",
        "In security operations, 2. Safe file handling requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "2. Safe file handling Diagram",
        "caption": "2. Safe file handling",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"2. Safe file handling\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>2. Safe file handling</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">RAW EVENT</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">PARSE</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">VALIDATE</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">AGGREGATE</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t4",
      "badge": "T4",
      "title": "3. Regular expressions",
      "subtitle": "Regex patterns describe text structure. re.search finds a match anywhere, re.match checks ",
      "paragraphs": [
        "Regex patterns describe text structure. re.search finds a match anywhere, re.match checks from the beginning, and re.fullmatch requires the entire string to match. Named groups make extracted fields clearer. Patterns should match a documented log format and be tested against valid and malformed samples.",
        "Compile frequently used regular expressions with re.compile() and test against edge cases (IPv6, malformed lines, unexpected whitespace) to avoid missed events or ReDoS.",
        "In security operations, 3. Regular expressions requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "3. Regular expressions Diagram",
        "caption": "3. Regular expressions",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"3. Regular expressions\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>3. Regular expressions</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">RAW EVENT</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">PARSE</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">VALIDATE</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">AGGREGATE</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t5",
      "badge": "T5",
      "title": "4. JSON parsing and validation",
      "subtitle": "JSON represents objects, arrays, strings, numbers, booleans and null. json.loads parses a ",
      "paragraphs": [
        "JSON represents objects, arrays, strings, numbers, booleans and null. json.loads parses a string; json.load reads a file; json.dumps serializes Python data. Parsing success does not guarantee the schema is correct. Check required keys and expected value types before using a record.",
        "Use json.loads() / json.load() inside try/except json.JSONDecodeError rather than regex for structured JSON logs—regex breaks on escaped quotes and nested objects.",
        "In security operations, 4. JSON parsing and validation requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "4. JSON parsing and validation Diagram",
        "caption": "4. JSON parsing and validation",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"4. JSON parsing and validation\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>4. JSON parsing and validation</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">RAW EVENT</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">PARSE</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">VALIDATE</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">AGGREGATE</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t6",
      "badge": "T6",
      "title": "5. Correlation and cautious aggregation",
      "subtitle": "Normalize fields such as usernames only when the analysis requires it, and retain the orig",
      "paragraphs": [
        "Normalize fields such as usernames only when the analysis requires it, and retain the original value. Count repeated events, group by account or source and use explicit time windows. A spike in failed logins may result from a misconfigured service, shared NAT, user error or malicious activity.",
        "Always preserve raw log lines, filenames, and line numbers alongside parsed fields so analysts can verify findings against original evidence.",
        "In security operations, 5. Correlation and cautious aggregation requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "5. Correlation and cautious aggregation Diagram",
        "caption": "5. Correlation and cautious aggregation",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"5. Correlation and cautious aggregation\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>5. Correlation and cautious aggregation</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">RAW EVENT</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">PARSE</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">VALIDATE</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">AGGREGATE</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t7",
      "badge": "T7",
      "title": "6. Build a log analyzer",
      "subtitle": "A maintainable analyzer separates reading, parsing, validation, aggregation and reporting.",
      "paragraphs": [
        "A maintainable analyzer separates reading, parsing, validation, aggregation and reporting. Each stage should return data or a clear error. Include source file, line number, raw message and parser version in derived findings where practical.",
        "Compile frequently used regular expressions with re.compile() and test against edge cases (IPv6, malformed lines, unexpected whitespace) to avoid missed events or ReDoS.",
        "In security operations, 6. Build a log analyzer requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "6. Build a log analyzer Diagram",
        "caption": "6. Build a log analyzer",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"6. Build a log analyzer\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>6. Build a log analyzer</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">RAW EVENT</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">PARSE</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">VALIDATE</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">AGGREGATE</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t8",
      "badge": "T8",
      "title": "Parse a documented synthetic authentication-log format",
      "subtitle": "import re from collections import Counter PATTERN = re.compile( r\"^(?P<timestamp>\\S+) user",
      "paragraphs": [
        "import re from collections import Counter PATTERN = re.compile( r\"^(?P<timestamp>\\S+) user=(?P<user>[A-Za-z0-9_.-]+) \" r\"src=(?P<source>\\S+) result=(?P<result>FAIL|SUCCESS)$\" ) def parse_line(line): match = PATTERN.fullmatch(line.strip()) return match.groupdict() if match else None sample = [ \"2026-12-08T10:00:00Z user=alex src=192.0.2.10 result=FAIL\", \"2026-12-08T10:01:00Z user=alex src=192.0.2.10 result=FAIL\", \"2026-12-08T10:02:00Z user=sam src=192.0.2.20 result=SUCCESS\", ] failed_by_user = Counter() for line_number, line in enumerate(sample, start=1): event = parse_line(line) if event is None: print(\"UNMATCHED\", line_number) continue if event[\"result\"] == \"FAIL\": failed_by_user[event[\"user\"]] += 1 print(dict(failed_by_user)) Copy code The regex is deliberately tied to one documented synthetic format and uses fullmatch so extra trailing content is not accidentally accepted. Counter aggregates failures by user. In a real investigation, retain the original source and line number, validate timestamps and addresses, and avoid treating counts alone as proof.",
        "Use json.loads() / json.load() inside try/except json.JSONDecodeError rather than regex for structured JSON logs—regex breaks on escaped quotes and nested objects.",
        "In security operations, Parse a documented synthetic authentication-log format requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "codeBlocks": [
        {
          "title": "Parse a documented synthetic authentication-log format — Example 1",
          "code": "import re from collections import Counter PATTERN = re.compile( r\"^(?P<timestamp>\\S+) user=(?P<user>[A-Za-z0-9_.-]+) \" r\"src=(?P<source>\\S+) result=(?P<result>FAIL|SUCCESS)$\" ) def parse_line(line): match = PATTERN.fullmatch(line.strip()) return match.groupdict() if match else None sample = [ \"2026-12-08T10:00:00Z user=alex src=192.0.2.10 result=FAIL\", \"2026-12-08T10:01:00Z user=alex src=192.0.2.10 result=FAIL\", \"2026-12-08T10:02:00Z user=sam src=192.0.2.20 result=SUCCESS\", ] failed_by_user = Counter() for line_number, line in enumerate(sample, start=1): event = parse_line(line) if event is None: print(\"UNMATCHED\", line_number) continue if event[\"result\"] == \"FAIL\": failed_by_user[event[\"user\"]] += 1 print(dict(failed_by_user))"
        }
      ]
    },
    {
      "id": "t9",
      "badge": "T9",
      "title": "Lab: Analyze synthetic authentication events",
      "subtitle": "Create a file containing at least 12 synthetic authentication records using a consistent d",
      "paragraphs": [
        "Create a file containing at least 12 synthetic authentication records using a consistent documented format. · Include successful and failed events, two usernames, multiple documentation-range IP addresses and two malformed lines. · Write a parser with named regex groups for timestamp, username, source and result. · Track parsed, unmatched and rejected record counts separately. · Aggregate failures by user and by source address. · Create a JSON report containing the time range, counts, source filename and analysis limitations. · Verify the report with json.load and ensure the original log file remains unchanged. · Parse a JSON Lines file where each line is one JSON object; handle JSONDecodeError per line. · Add schema validation requiring timestamp, user, source and result fields. · Add a configurable threshold and label threshold crossings as REVIEW, not CONFIRMED ATTACK.",
        "Always preserve raw log lines, filenames, and line numbers alongside parsed fields so analysts can verify findings against original evidence.",
        "In security operations, Lab: Analyze synthetic authentication events requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    },
    {
      "id": "t10",
      "badge": "T10",
      "title": "Common mistakes",
      "subtitle": "Using a broad regex that matches unrelated text. · Discarding unmatched lines without repo",
      "paragraphs": [
        "Using a broad regex that matches unrelated text. · Discarding unmatched lines without reporting them. · Assuming valid JSON always has the expected schema. · Overwriting source logs with normalized output. · Treating failed-login counts as conclusive evidence.",
        "Compile frequently used regular expressions with re.compile() and test against edge cases (IPv6, malformed lines, unexpected whitespace) to avoid missed events or ReDoS.",
        "In security operations, Common mistakes requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    },
    {
      "id": "t11",
      "badge": "T11",
      "title": "Key takeaways",
      "subtitle": "Preserve raw logs and provenance. · Use regex for known formats, not as a universal parser",
      "paragraphs": [
        "Preserve raw logs and provenance. · Use regex for known formats, not as a universal parser. · Validate parsed values and JSON schemas. · Report unmatched and rejected records. · State limitations and avoid unsupported conclusions.",
        "Use json.loads() / json.load() inside try/except json.JSONDecodeError rather than regex for structured JSON logs—regex breaks on escaped quotes and nested objects.",
        "In security operations, Key takeaways requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    },
    {
      "id": "t12",
      "badge": "T12",
      "title": "Interview preparation",
      "subtitle": "They provide traceability and allow later re-parsing when assumptions or parsers change.",
      "paragraphs": [
        "They provide traceability and allow later re-parsing when assumptions or parsers change.",
        "search looks anywhere; fullmatch requires the entire string to match.",
        "A readable name for a captured portion of text.",
        "A simple regex may check shape, but semantic validation should use an IP-address library.",
        "An exception raised when JSON text cannot be decoded.",
        "Valid JSON may still omit required fields or contain wrong data types.",
        "Always preserve raw log lines, filenames, and line numbers alongside parsed fields so analysts can verify findings against original evidence.",
        "In security operations, Interview preparation requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    }
  ],
  "lab": {
    "title": "Guided Lab: Log Parsing with Regex & JSON",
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
      "description": "Builds Python automation and secure coding skills for Log Parsing with Regex & JSON."
    }
  ],
  "revisionNotes": [
    "Learning objectives: Prerequisites: Basic computer usage and familiarity with a command line. Complete M01–M03 concepts where appli...",
    "1. Log sources, structure and evidence: Logs may come from operating systems, applications, identity services, firewalls and web servers. Formats vary...",
    "2. Safe file handling: Use with open(...) so files close reliably. Specify encoding where known and decide how to handle decoding err...",
    "3. Regular expressions: Regex patterns describe text structure. re.search finds a match anywhere, re.match checks from the beginning, ..."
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
    "Review all code examples in Log Parsing with Regex & JSON and test them in ~/m04_lab."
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
