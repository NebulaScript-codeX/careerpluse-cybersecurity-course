// Student-facing lesson content for cs-m04-l03
export const M04_L3_LESSON_CONTENT = {
  "lessonSlug": "cs-m04-l03",
  "lessonNumber": 3,
  "title": "Building Automated Recon Scripts",
  "estimatedTime": "75–100 min",
  "difficulty": "Beginner to Intermediate",
  "xp": 150,
  "prerequisites": [
    "M04 L2 — Log Parsing with Regex & JSON"
  ],
  "objectives": [
    "Master core concepts and defensive practices in Building Automated Recon Scripts.",
    "Apply safe, validated Python 3 scripting in an isolated local lab.",
    "Analyze code, logs, and security boundaries without overclaiming."
  ],
  "slides": [
    {
      "id": 1,
      "eyebrow": "Slide 01 · Module 04 L03",
      "title": "Building Automated Recon Scripts",
      "subtitle": "Core concepts, threat context, and defensive objectives.",
      "badge": "M04 · L03",
      "narration": "Welcome to Building Automated Recon Scripts. This lesson builds practical understanding of Learning objectives and how defenders apply these principles in real-world security operations.",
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
      "title": "1. Reconnaissance scope and ethics",
      "subtitle": "Mitigations, hardening, and least-privilege boundaries.",
      "badge": "Defense",
      "narration": "A written scope identifies permitted domains, IP ranges, methods, time windows, rate limits and points of contact. Passive collection and active connection attempts are different activities. A script must refuse targets outside its configured allowlist. Never treat public reachability as permission.",
      "keyPoints": [
        "Enforce least privilege at trust boundaries",
        "Validate inputs and configurations explicitly",
        "Avoid single-point-of-failure assumptions"
      ]
    },
    {
      "id": 4,
      "eyebrow": "Slide 04 · Practical Analysis",
      "title": "2. IP addresses and DNS",
      "subtitle": "Inspecting telemetry, logs, and system state safely.",
      "badge": "Analysis",
      "narration": "The ipaddress module parses and checks IPv4 and IPv6 addresses and networks. socket.getaddrinfo performs name resolution using the host system&#x27;s resolver configuration. DNS results can vary by time, resolver and network. Record the query, time and resolver context where relevant.",
      "keyPoints": [
        "Correlate multiple telemetry sources",
        "Preserve raw evidence and provenance",
        "Check tool permissions and scope"
      ]
    },
    {
      "id": 5,
      "eyebrow": "Slide 05 · Guided Lab",
      "title": "Guided Lab: Building Automated Recon Scripts",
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
      "narration": "Complete the 14-question assessment for Building Automated Recon Scripts with at least 60% to mark the lesson completed and earn +150 XP.",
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
        "Define scope and authorization before reconnaissance. · Resolve hostnames and work with IP address objects. · Explain basic socket and TCP connection behaviour. · Inspect basic HTTP response metadata safely. · Build modular scripts with timeouts and error handling. · Produce a report that distinguishes observations from conclusions.",
        "Restrict automated recon scripts to localhost (127.0.0.1) or explicitly authorized lab targets, and enforce explicit socket/HTTP timeouts so scripts never hang indefinitely.",
        "In security operations, Learning objectives requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "table": {
        "headers": [
          "Recon Component",
          "Purpose",
          "Safety & Reliability Control"
        ],
        "rows": [
          [
            "socket.settimeout()",
            "Prevent hung TCP/UDP probes",
            "Always set explicit timeouts (e.g., 1.0–3.0s)"
          ],
          [
            "Target allowlist",
            "Prevent out-of-scope scanning",
            "Validate targets against authorized lab CIDRs/localhost"
          ],
          [
            "Structured JSON/CSV",
            "Reproducible reporting",
            "Include UTC timestamp, target, port, and observed state"
          ]
        ]
      }
    },
    {
      "id": "t2",
      "badge": "T2",
      "title": "1. Reconnaissance scope and ethics",
      "subtitle": "A written scope identifies permitted domains, IP ranges, methods, time windows, rate limit",
      "paragraphs": [
        "A written scope identifies permitted domains, IP ranges, methods, time windows, rate limits and points of contact. Passive collection and active connection attempts are different activities. A script must refuse targets outside its configured allowlist. Never treat public reachability as permission.",
        "Rate-limit requests and log every probe with timestamps so authorized testing remains distinguishable from uncoordinated noise.",
        "In security operations, 1. Reconnaissance scope and ethics requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "1. Reconnaissance scope and ethics Diagram",
        "caption": "1. Reconnaissance scope and ethics",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"1. Reconnaissance scope and ethics\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>1. Reconnaissance scope and ethics</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">SCOPE</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">ALLOWLIST</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">COLLECT</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">REPORT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t3",
      "badge": "T3",
      "title": "2. IP addresses and DNS",
      "subtitle": "The ipaddress module parses and checks IPv4 and IPv6 addresses and networks. socket.getadd",
      "paragraphs": [
        "The ipaddress module parses and checks IPv4 and IPv6 addresses and networks. socket.getaddrinfo performs name resolution using the host system&#x27;s resolver configuration. DNS results can vary by time, resolver and network. Record the query, time and resolver context where relevant.",
        "Distinguish open, closed (RST), and filtered (timeout) responses—a timeout does not prove a host is offline.",
        "In security operations, 2. IP addresses and DNS requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "2. IP addresses and DNS Diagram",
        "caption": "2. IP addresses and DNS",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"2. IP addresses and DNS\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>2. IP addresses and DNS</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">SCOPE</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">ALLOWLIST</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">COLLECT</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">REPORT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t4",
      "badge": "T4",
      "title": "3. Sockets and TCP connection checks",
      "subtitle": "A socket is an endpoint for network communication. TCP provides a connection-oriented byte",
      "paragraphs": [
        "A socket is an endpoint for network communication. TCP provides a connection-oriented byte stream; UDP sends datagrams without the same connection semantics. A successful TCP connect indicates that a connection was accepted at that moment, not that a service is safe or vulnerable. Always set timeouts and close sockets.",
        "Restrict automated recon scripts to localhost (127.0.0.1) or explicitly authorized lab targets, and enforce explicit socket/HTTP timeouts so scripts never hang indefinitely.",
        "In security operations, 3. Sockets and TCP connection checks requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "3. Sockets and TCP connection checks Diagram",
        "caption": "3. Sockets and TCP connection checks",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"3. Sockets and TCP connection checks\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>3. Sockets and TCP connection checks</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">SCOPE</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">ALLOWLIST</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">COLLECT</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">REPORT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t5",
      "badge": "T5",
      "title": "4. HTTP response inspection",
      "subtitle": "HTTP clients can inspect status codes and selected response headers. Avoid downloading lar",
      "paragraphs": [
        "HTTP clients can inspect status codes and selected response headers. Avoid downloading large bodies or following redirects blindly. Set timeouts, identify the client appropriately and respect rate limits. TLS certificate verification should remain enabled in normal clients.",
        "Rate-limit requests and log every probe with timestamps so authorized testing remains distinguishable from uncoordinated noise.",
        "In security operations, 4. HTTP response inspection requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "4. HTTP response inspection Diagram",
        "caption": "4. HTTP response inspection",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"4. HTTP response inspection\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>4. HTTP response inspection</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">SCOPE</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">ALLOWLIST</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">COLLECT</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">REPORT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t6",
      "badge": "T6",
      "title": "5. Script architecture and safe controls",
      "subtitle": "Separate target validation, collection, parsing and reporting. Require an allowlist, limit",
      "paragraphs": [
        "Separate target validation, collection, parsing and reporting. Require an allowlist, limit concurrency and requests, set timeouts and provide a dry-run mode. Log what was attempted and why. Do not hide network errors or retry indefinitely.",
        "Distinguish open, closed (RST), and filtered (timeout) responses—a timeout does not prove a host is offline.",
        "In security operations, 5. Script architecture and safe controls requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "5. Script architecture and safe controls Diagram",
        "caption": "5. Script architecture and safe controls",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"5. Script architecture and safe controls\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>5. Script architecture and safe controls</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">SCOPE</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">ALLOWLIST</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">COLLECT</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">REPORT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t7",
      "badge": "T7",
      "title": "6. Reporting and interpretation",
      "subtitle": "Reports should include target, method, timestamp, result, error category and scope source.",
      "paragraphs": [
        "Reports should include target, method, timestamp, result, error category and scope source. DNS answers may change; TCP results depend on firewall and service state; HTTP responses may vary by routing or proxy. State limitations and avoid claiming that a host is vulnerable from basic recon alone.",
        "Restrict automated recon scripts to localhost (127.0.0.1) or explicitly authorized lab targets, and enforce explicit socket/HTTP timeouts so scripts never hang indefinitely.",
        "In security operations, 6. Reporting and interpretation requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "diagram": {
        "title": "6. Reporting and interpretation Diagram",
        "caption": "6. Reporting and interpretation",
        "svg": "<svg viewBox=\"0 0 760 150\" role=\"img\" aria-label=\"6. Reporting and interpretation\" xmlns=\"http://www.w3.org/2000/svg\">\n    <title>6. Reporting and interpretation</title>\n    <rect x=\"8\" y=\"8\" width=\"744\" height=\"134\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#bfdbfe\"/>\n    <rect x=\"18\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"93\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">SCOPE</text><rect x=\"203\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"278\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">ALLOWLIST</text><rect x=\"388\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"463\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">COLLECT</text><rect x=\"573\" y=\"42\" width=\"150\" height=\"58\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\"/><text x=\"648\" y=\"76\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">REPORT</text>\n    <path d=\"M 168 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 353 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><path d=\"M 538 71 h 28 l -7 -6 m 7 6 l -7 6\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.5\"/>\n    </svg>"
      }
    },
    {
      "id": "t8",
      "badge": "T8",
      "title": "A single-host TCP check restricted to localhost",
      "subtitle": "import socket def check_local_port(port, timeout=1.0): if not isinstance(port, int) or not",
      "paragraphs": [
        "import socket def check_local_port(port, timeout=1.0): if not isinstance(port, int) or not 1 <= port <= 65535: raise ValueError(\"port must be between 1 and 65535\") with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock: sock.settimeout(timeout) try: return sock.connect_ex((\"127.0.0.1\", port)) == 0 except OSError as exc: return f\"ERROR: {exc.__class__.__name__}\" if __name__ == \"__main__\": print(\"Local TCP port 8000 open:\", check_local_port(8000)) Copy code The destination is hard-coded to 127.0.0.1, keeping this example local. The port is validated, the socket has a timeout and the context manager closes it. A True result means the TCP connection succeeded at that moment; it does not identify the application or establish that it is secure.",
        "Rate-limit requests and log every probe with timestamps so authorized testing remains distinguishable from uncoordinated noise.",
        "In security operations, A single-host TCP check restricted to localhost requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ],
      "codeBlocks": [
        {
          "title": "A single-host TCP check restricted to localhost — Example 1",
          "code": "import socket def check_local_port(port, timeout=1.0): if not isinstance(port, int) or not 1 <= port <= 65535: raise ValueError(\"port must be between 1 and 65535\") with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock: sock.settimeout(timeout) try: return sock.connect_ex((\"127.0.0.1\", port)) == 0 except OSError as exc: return f\"ERROR: {exc.__class__.__name__}\" if __name__ == \"__main__\": print(\"Local TCP port 8000 open:\", check_local_port(8000))"
        }
      ]
    },
    {
      "id": "t9",
      "badge": "T9",
      "title": "Lab: Create an authorized local recon report",
      "subtitle": "Write down the lab scope: localhost only, one test port, no external targets. · Start a te",
      "paragraphs": [
        "Write down the lab scope: localhost only, one test port, no external targets. · Start a temporary local HTTP server in a test directory using Python&#x27;s http.server module on port 8000. · Write a script that validates the configured host is exactly 127.0.0.1 before connecting. · Check only port 8000 with a short timeout and record success, refusal or timeout distinctly. · Resolve localhost with socket.getaddrinfo and record returned address families. · Stop the local server, repeat the check and compare the result. · Write a JSON report with scope, timestamp, target, method and limitations. · Use ipaddress.ip_network to reject an address outside a configured lab network. · Add a DNS lookup for localhost and record all returned address families. · Add a dry-run option that prints planned checks without opening sockets.",
        "Distinguish open, closed (RST), and filtered (timeout) responses—a timeout does not prove a host is offline.",
        "In security operations, Lab: Create an authorized local recon report requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    },
    {
      "id": "t10",
      "badge": "T10",
      "title": "Common mistakes",
      "subtitle": "Scanning targets without written authorization. · Using unbounded loops or high concurrenc",
      "paragraphs": [
        "Scanning targets without written authorization. · Using unbounded loops or high concurrency. · Treating a TCP connection as proof of a vulnerable service. · Disabling TLS certificate verification to avoid errors. · Ignoring timeouts and resolver failures. · Failing open when the allowlist is absent.",
        "Restrict automated recon scripts to localhost (127.0.0.1) or explicitly authorized lab targets, and enforce explicit socket/HTTP timeouts so scripts never hang indefinitely.",
        "In security operations, Common mistakes requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    },
    {
      "id": "t11",
      "badge": "T11",
      "title": "Key takeaways",
      "subtitle": "Authorization and scope come before automation. · Use explicit allowlists and safe default",
      "paragraphs": [
        "Authorization and scope come before automation. · Use explicit allowlists and safe defaults. · Apply timeouts and close sockets. · Distinguish DNS, TCP and HTTP observations. · Report limitations; basic recon does not prove compromise or vulnerability.",
        "Rate-limit requests and log every probe with timestamps so authorized testing remains distinguishable from uncoordinated noise.",
        "In security operations, Key takeaways requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    },
    {
      "id": "t12",
      "badge": "T12",
      "title": "Interview preparation",
      "subtitle": "Written authorization, target scope, allowed methods, time window and rate limits.",
      "paragraphs": [
        "Written authorization, target scope, allowed methods, time window and rate limits.",
        "It resolves a host/service into address information using the system resolver.",
        "Only that a TCP connection was accepted at that time; it does not prove service safety or vulnerability.",
        "To prevent the script from waiting indefinitely on an unresponsive endpoint.",
        "TCP is connection-oriented and provides a byte stream; UDP sends datagrams without the same connection setup.",
        "It constrains automation to explicitly authorized targets.",
        "Distinguish open, closed (RST), and filtered (timeout) responses—a timeout does not prove a host is offline.",
        "In security operations, Interview preparation requires correlating observable evidence with system configuration and access boundaries rather than relying on isolated indicators."
      ]
    }
  ],
  "lab": {
    "title": "Guided Lab: Building Automated Recon Scripts",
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
      "description": "Builds Python automation and secure coding skills for Building Automated Recon Scripts."
    }
  ],
  "revisionNotes": [
    "Learning objectives: Prerequisites: Basic computer usage and familiarity with a command line. Complete M01–M03 concepts where appli...",
    "1. Reconnaissance scope and ethics: A written scope identifies permitted domains, IP ranges, methods, time windows, rate limits and points of cont...",
    "2. IP addresses and DNS: The ipaddress module parses and checks IPv4 and IPv6 addresses and networks. socket.getaddrinfo performs name ...",
    "3. Sockets and TCP connection checks: A socket is an endpoint for network communication. TCP provides a connection-oriented byte stream; UDP sends d..."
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
    "Review all code examples in Building Automated Recon Scripts and test them in ~/m04_lab."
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
