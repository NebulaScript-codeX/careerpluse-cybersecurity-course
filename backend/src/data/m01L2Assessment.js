/**
 * Backend-only assessment definition and grading key for Module 01, Lesson 02.
 * 14 questions totaling exactly 100 points. Pass mark: 60%.
 * At most 4 questions are MCQ / multi-select / true-false combined (2 mcq, 1 multi_select, 1 true_false_reason).
 * NEVER expose `correct`, `correctOrder`, `correctNumber`, `rubric`, or `explanation`
 * in pre-submission API responses or frontend bundles.
 */

export const M01_L2_ASSESSMENT = {
  lessonId: 'cs-m01-l02',
  courseId: 'cybersecurity',
  moduleId: '01',
  lessonNumber: 2,
  prerequisiteLessonId: 'cs-m01-l01',
  title: 'Module 01 · Lesson 02 Assessment: The CIA Triad & Core Security Principles',
  sourceStatus: 'complete',
  passPercent: 60,
  totalPoints: 100,
  xpReward: 175,
  questions: [
    // Q1: MCQ (1/4 combined) — FIPS 199 High-Water Mark (6 pts)
    {
      id: 'cs-m01-l02-q1',
      type: 'mcq',
      points: 6,
      prompt:
        'Under NIST FIPS 199, a hospital system is categorized as Confidentiality = High, Integrity = High, Availability = Moderate. What is the overall system security category using the high-water mark rule?',
      options: [
        { id: 'a', label: 'Low' },
        { id: 'b', label: 'Moderate (the average of the three)' },
        { id: 'c', label: 'High (the highest impact level across C, I, and A)' },
        { id: 'd', label: 'Moderate-High (only Availability is evaluated)' },
      ],
      correct: 'c',
      explanation:
        'NIST FIPS 199 applies the high-water mark principle: the overall security categorization of an information system equals the maximum impact level (High) across Confidentiality, Integrity, and Availability.',
    },
    // Q2: Multi-Select (2/4 combined) — Data States & Confidentiality Controls (6 pts)
    {
      id: 'cs-m01-l02-q2',
      type: 'multi_select',
      points: 6,
      prompt:
        'Which controls directly protect Confidentiality across the three data states (At Rest, In Transit, In Use)? (Select all that apply)',
      options: [
        { id: 'a', label: 'AES-256 full-disk and database encryption for data at rest' },
        { id: 'b', label: 'TLS 1.3 transport encryption for API traffic in transit' },
        { id: 'c', label: 'Unauthenticated HTTP file transfers over public Wi-Fi' },
        { id: 'd', label: 'Hardware enclaves / memory isolation and least-privilege access for data in use' },
      ],
      correct: ['a', 'b', 'd'],
      explanation:
        'AES-256 protects data at rest, TLS 1.3 protects data in transit, and enclaves/least-privilege protect data in use. Plaintext HTTP exposes data in transit.',
    },
    // Q3: True/False + Justification (3/4 combined) — Hashing vs Authenticity (7 pts)
    {
      id: 'cs-m01-l02-q3',
      type: 'true_false_reason',
      points: 7,
      prompt:
        'Evaluate the statement: "Appending a plain SHA-256 hash to a message guarantees both that the message was not altered and that it came from a trusted sender."',
      statementOptions: [
        { id: 'true', label: 'True' },
        { id: 'false', label: 'False' },
      ],
      reasonOptions: [
        {
          id: 'r1',
          label:
            'False, because anyone can modify the message and recompute a valid plain SHA-256 hash; sender authenticity requires a shared secret key (HMAC) or asymmetric private key (Digital Signature).',
        },
        {
          id: 'r2',
          label:
            'True, because SHA-256 is an asymmetric cipher that embeds the sender identity.',
        },
        {
          id: 'r3',
          label:
            'False, because SHA-256 only compresses files and cannot detect single-bit modifications.',
        },
      ],
      correct: {
        statement: 'false',
        reason: 'r1',
      },
      explanation:
        'Plain SHA-256 is unkeyed: an attacker who intercepts and alters a message can simply compute a new SHA-256 digest. Authenticity requires HMAC (shared secret) or a Digital Signature (private key).',
    },
    // Q4: Matching — Hashing vs HMAC vs Digital Signatures & Access Control (8 pts)
    {
      id: 'cs-m01-l02-q4',
      type: 'match',
      points: 8,
      prompt:
        'Match each cryptographic or access-control mechanism to its exact security guarantee:',
      pairs: [
        {
          id: 'p1',
          left: 'SHA-256 (Unkeyed Hash)',
          correctRight: 'Detects accidental corruption or unkeyed tampering, without sender authentication',
        },
        {
          id: 'p2',
          left: 'HMAC-SHA256',
          correctRight: 'Provides integrity and symmetric authenticity using a shared secret key',
        },
        {
          id: 'p3',
          left: 'Digital Signature (RSA / ECDSA / Ed25519)',
          correctRight: 'Provides integrity, asymmetric authenticity, and non-repudiation',
        },
        {
          id: 'p4',
          left: 'ABAC (Attribute-Based Access Control)',
          correctRight: 'Evaluates user, resource, action, and environment attributes dynamically',
        },
      ],
      rightOptions: [
        'Provides integrity, asymmetric authenticity, and non-repudiation',
        'Detects accidental corruption or unkeyed tampering, without sender authentication',
        'Evaluates user, resource, action, and environment attributes dynamically',
        'Provides integrity and symmetric authenticity using a shared secret key',
      ],
      explanation:
        'SHA-256 gives unkeyed integrity; HMAC adds symmetric authenticity; Digital Signatures add asymmetric non-repudiation; ABAC enforces context-aware dynamic policies.',
    },
    // Q5: Numeric Calculation — Availability & Downtime Budget (8 pts)
    {
      id: 'cs-m01-l02-q5',
      type: 'numeric',
      points: 8,
      unit: 'minutes/year',
      prompt:
        'A payment API guarantees 99.99% ("four nines") annual availability. Using a 365-day year (525,600 minutes), calculate the maximum allowed downtime in minutes per year (round to 2 decimal places).',
      placeholder: 'Enter downtime in minutes (e.g., 52.56)',
      correctNumber: 52.56,
      tolerance: 0.1,
      explanation:
        'Downtime = 525,600 minutes × (1 - 0.9999) = 525,600 × 0.0001 = 52.56 minutes per year.',
    },
    // Q6: Numeric Calculation — RTO / RPO Interpretation (7 pts)
    {
      id: 'cs-m01-l02-q6',
      type: 'numeric',
      points: 7,
      unit: 'hours',
      prompt:
        'An organization takes database snapshots every 6 hours (at 00:00, 06:00, 12:00, 18:00). If a storage array fails at 17:00, what is the worst-case data loss (RPO exposure) in hours?',
      placeholder: 'Enter hours of data lost (e.g., 5)',
      correctNumber: 5,
      tolerance: 0.01,
      explanation:
        'The last successful snapshot was at 12:00, and the failure occurred at 17:00, resulting in 17:00 - 12:00 = 5 hours of lost transactions.',
    },
    // Q7: Ordering — AAA Workflow Sequence (7 pts)
    {
      id: 'cs-m01-l02-q7',
      type: 'order',
      points: 7,
      prompt:
        'Order the 4 stages of an enterprise AAA access-control session from first step (1) to final step (4):',
      items: [
        { id: 'authz', label: 'Authorization: Evaluate RBAC/ABAC policy to permit or deny the action' },
        { id: 'ident', label: 'Identification: User claims an identity (username / email / token subject)' },
        { id: 'acct', label: 'Accounting: Record immutable audit logs of actions and session telemetry' },
        { id: 'authn', label: 'Authentication: Verify identity using MFA, password hash, or cryptographic key' },
      ],
      correctOrder: ['ident', 'authn', 'authz', 'acct'],
      explanation:
        'Access control always follows Identification (claim) → Authentication (verify) → Authorization (enforce policy) → Accounting (log & audit).',
    },
    // Q8: Matching — Parkerian Hexad Attributes (7 pts)
    {
      id: 'cs-m01-l02-q8',
      type: 'match',
      points: 7,
      prompt:
        'Match each Parkerian Hexad scenario to the specific attribute that differentiates it from the classic CIA Triad:',
      pairs: [
        {
          id: 'ph1',
          left: 'An encrypted backup tape is stolen, but the attacker lacks the AES key',
          correctRight: 'Possession or Control (lost custody without confidentiality breach)',
        },
        {
          id: 'ph2',
          left: 'An attacker spoofs a legitimate CEO email to authorize a wire transfer',
          correctRight: 'Authenticity (verifying true origin and attribution)',
        },
        {
          id: 'ph3',
          left: 'Data is intact and readable, but stored in an obsolete proprietary format nobody can parse',
          correctRight: 'Utility (fit for operational use)',
        },
      ],
      rightOptions: [
        'Utility (fit for operational use)',
        'Possession or Control (lost custody without confidentiality breach)',
        'Authenticity (verifying true origin and attribution)',
      ],
      explanation:
        'The Parkerian Hexad adds Possession/Control, Authenticity, and Utility to C, I, and A to capture custody, attribution, and usability nuances.',
    },
    // Q9: Matching — STRIDE Threat Modeling (8 pts)
    {
      id: 'cs-m01-l02-q9',
      type: 'match',
      points: 8,
      prompt:
        'Match each STRIDE threat category to the primary CIA Triad pillar it violates:',
      pairs: [
        { id: 's1', left: 'Tampering (modifying HTTP parameters or DB rows)', correctRight: 'Integrity' },
        { id: 's2', left: 'Information Disclosure (exposing PII in verbose stack traces)', correctRight: 'Confidentiality' },
        { id: 's3', left: 'Denial of Service (exhausting API worker threads)', correctRight: 'Availability' },
        { id: 's4', left: 'Repudiation (denying an action when audit logs are missing)', correctRight: 'Integrity / Accountability (Non-repudiation)' },
      ],
      rightOptions: [
        'Confidentiality',
        'Availability',
        'Integrity / Accountability (Non-repudiation)',
        'Integrity',
      ],
      explanation:
        'Tampering breaks Integrity; Information Disclosure breaks Confidentiality; Denial of Service breaks Availability; Repudiation breaks audit Integrity/Non-repudiation.',
    },
    // Q10: Diagram Identification (MCQ 4/4 combined, with inline SVG) (7 pts)
    {
      id: 'cs-m01-l02-q10',
      type: 'mcq',
      points: 7,
      prompt:
        'Inspect the timeline diagram below. Which metric is represented by Segment B (the elapsed time from Incident Occurrence at t=12:00 until Service Restoration at t=14:00)?',
      diagramSvg: `<svg viewBox="0 0 600 130" style="width:100%;max-width:580px;height:auto;display:block;margin:0 auto" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="130" rx="10" fill="#0d1322" stroke="#334155"/>
  <line x1="40" y1="70" x2="560" y2="70" stroke="#94a3b8" stroke-width="2.5"/>
  <circle cx="110" cy="70" r="7" fill="#14B8A6"/>
  <text x="110" y="96" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700">10:00 Backup</text>
  <circle cx="290" cy="70" r="8" fill="#fb7185"/>
  <text x="290" y="96" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="700">12:00 Outage</text>
  <circle cx="490" cy="70" r="8" fill="#22d3ee"/>
  <text x="490" y="96" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700">14:00 Restored</text>
  <line x1="110" y1="36" x2="290" y2="36" stroke="#14B8A6" stroke-width="3"/>
  <text x="200" y="27" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">Segment A (2h)</text>
  <line x1="290" y1="36" x2="490" y2="36" stroke="#f59e0b" stroke-width="3"/>
  <text x="390" y="27" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">Segment B (2h)</text>
</svg>`,
      options: [
        { id: 'a', label: 'Recovery Point Objective (RPO) — maximum tolerable data loss' },
        { id: 'b', label: 'Recovery Time Objective (RTO) — elapsed time to restore operations' },
        { id: 'c', label: 'Mean Time Between Failures (MTBF)' },
        { id: 'd', label: 'Parkerian Utility Window' },
      ],
      correct: 'b',
      explanation:
        'Segment A (before the outage, 10:00–12:00) is the data-loss window (RPO). Segment B (after the outage, 12:00–14:00) is the recovery duration (RTO).',
    },
    // Q11: Ordering — Digital Signature Verification Steps (7 pts)
    {
      id: 'cs-m01-l02-q11',
      type: 'order',
      points: 7,
      prompt:
        'Order the 4 steps a recipient performs to verify a Digital Signature on a software release:',
      items: [
        { id: 'compare', label: 'Compare the computed SHA-256 hash against the decrypted hash' },
        { id: 'hash', label: 'Compute a fresh SHA-256 hash of the received release file' },
        { id: 'pubkey', label: 'Obtain the publisher’s trusted Public Key' },
        { id: 'decrypt', label: 'Verify/decrypt the signature using the publisher’s Public Key' },
      ],
      correctOrder: ['pubkey', 'hash', 'decrypt', 'compare'],
      explanation:
        'The recipient obtains the trusted public key, hashes the received file, verifies/decrypts the signature with the public key, and compares both digests.',
    },
    // Q12: Scenario / Design Principles Analysis (7 pts)
    {
      id: 'cs-m01-l02-q12',
      type: 'short_answer',
      points: 7,
      prompt:
        'A developer implements an API gateway where a newly added admin endpoint has no explicit permission rule, so the gateway defaults to "allow" if no deny rule matches. Name the Saltzer & Schroeder principle violated and state the exact fix.',
      placeholder: 'Identify the violated principle and explain the fail-safe fix...',
      minLength: 35,
      rubric: {
        requiredConceptGroups: [
          ['fail-safe', 'fail safe', 'default deny', 'deny by default', 'defaults'],
          ['deny', 'allowlist', 'whitelist', 'explicit', 'permission', 'least privilege', 'complete mediation'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'This violates Fail-Safe Defaults (Saltzer & Schroeder, 1975). Access decisions should base permissions on explicit allowlists and deny by default whenever no matching rule exists.',
    },
    // Q13: Case-Study Reasoning — Equifax / SolarWinds / Dyn (7 pts)
    {
      id: 'cs-m01-l02-q13',
      type: 'short_answer',
      points: 7,
      prompt:
        'Compare the primary CIA failure in the 2020 SolarWinds Orion supply-chain compromise versus the 2016 Dyn DNS DDoS attack, and name one defensive control that mitigates each.',
      placeholder: 'Contrast SolarWinds (Integrity) vs Dyn DNS (Availability) and cite controls...',
      minLength: 45,
      rubric: {
        requiredConceptGroups: [
          ['integrity', 'solarwinds', 'build', 'supply chain', 'signed', 'certificate'],
          ['availability', 'dyn', 'ddos', 'botnet', 'redundancy', 'multi-provider', 'anycast', 'rate'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'SolarWinds Orion was primarily a software Integrity failure (malicious code injected into the build pipeline before signing; mitigated via hardened CI/CD, reproducible builds, and integrity/behavior monitoring). Dyn DNS was an Availability failure (Mirai DDoS; mitigated via multi-provider DNS redundancy and DDoS scrubbing).',
    },
    // Q14: Integrated Defensive Scenario — Break-Glass & Trade-offs (8 pts)
    {
      id: 'cs-m01-l02-q14',
      type: 'short_answer',
      points: 8,
      prompt:
        'During an emergency trauma admission, a hospital EHR enforces strict MFA and timeouts that delay doctors from viewing allergy records, yet disabling all authentication would expose patient PHI. Propose an architecture balancing Availability, Confidentiality, and AAA Accountability.',
      placeholder: 'Propose a balanced architecture (e.g., break-glass access + audit logging + RBAC)...',
      minLength: 50,
      rubric: {
        requiredConceptGroups: [
          ['availability', 'break-glass', 'break glass', 'emergency', 'timely', 'access'],
          ['confidentiality', 'rbac', 'least privilege', 'encryption', 'timeout', 'badge', 'tap'],
          ['accounting', 'audit', 'log', 'alert', 'review', 'aaa'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'A balanced design uses fast proximity/badge tap authentication with Least Privilege RBAC and emergency "break-glass" access for Availability, paired with mandatory real-time AAA Accounting alerts and post-incident review to preserve Confidentiality and Accountability.',
    },
  ],
};
