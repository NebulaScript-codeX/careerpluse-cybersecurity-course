/**
 * Backend-only assessment definition and grading key for Module 01, Lesson 01.
 * NEVER import or expose `correct`, `acceptableKeywords`, or `explanation` in
 * pre-submission API responses or frontend bundles.
 */

export const M01_L1_LESSON_IDS = ['cs-m01-l01', '01'];

export const M01_L1_ASSESSMENT = {
  lessonId: 'cs-m01-l01',
  courseId: 'cybersecurity',
  moduleId: '01',
  title: 'Module 01 · Lesson 01 Assessment: Scope, Domains & Threat Landscape',
  passPercent: 60,
  totalPoints: 50,
  xpReward: 150,
  questions: [
    {
      id: 'q1',
      type: 'mcq',
      points: 8,
      prompt:
        'A hospital deploys an AI-driven diagnostic imaging server connected to an unsegmented hospital Wi-Fi network. An attacker compromises the Wi-Fi and modifies the imaging firmware to output false negative diagnoses. Which combination of NIST CSF 2.0 functions was primarily lacking to prevent and spot this before patient harm?',
      options: [
        { id: 'a', label: 'Govern & Recover' },
        { id: 'b', label: 'Protect (network segmentation / access control) & Detect (anomaly monitoring)' },
        { id: 'c', label: 'Respond & Identify only' },
        { id: 'd', label: 'Recover & Identify only' },
      ],
      correct: 'b',
      explanation:
        'Protect covers network segmentation and access controls that stop lateral movement onto the imaging server, while Detect provides continuous monitoring to spot unauthorized firmware modifications early.',
    },
    {
      id: 'q2',
      type: 'multi_select',
      points: 8,
      prompt:
        'Which of the following belong to the Operational Technology (OT) / ICS security domain rather than traditional Enterprise IT? (Select all that apply)',
      options: [
        { id: 'a', label: 'Programmable Logic Controllers (PLCs) managing water treatment valves' },
        { id: 'b', label: 'Corporate Microsoft 365 email tenant' },
        { id: 'c', label: 'SCADA human-machine interfaces (HMIs) on a factory floor' },
        { id: 'd', label: 'Public-facing marketing WordPress site' },
      ],
      correct: ['a', 'c'],
      explanation:
        'PLCs and SCADA HMIs directly monitor and control physical industrial processes (OT/ICS), whereas corporate email and marketing websites are standard Enterprise IT assets.',
    },
    {
      id: 'q3',
      type: 'match',
      points: 8,
      prompt: 'Match each cybersecurity domain to its primary real-world responsibility:',
      pairs: [
        {
          id: 'p1',
          left: 'Application Security (AppSec)',
          correctRight: 'Reviewing source code, APIs, and CI/CD pipelines for flaws like SQL injection',
        },
        {
          id: 'p2',
          left: 'Cloud Security',
          correctRight: 'Hardening IAM roles, S3/storage policies, and serverless/container configurations',
        },
        {
          id: 'p3',
          left: 'Governance, Risk & Compliance (GRC)',
          correctRight: 'Aligning security controls with ISO 27001, GDPR, and business risk tolerances',
        },
        {
          id: 'p4',
          left: 'Incident Response & Forensics (DFIR)',
          correctRight: 'Containing active breaches, preserving volatile memory, and tracing root cause',
        },
      ],
      rightOptions: [
        'Hardening IAM roles, S3/storage policies, and serverless/container configurations',
        'Reviewing source code, APIs, and CI/CD pipelines for flaws like SQL injection',
        'Containing active breaches, preserving volatile memory, and tracing root cause',
        'Aligning security controls with ISO 27001, GDPR, and business risk tolerances',
      ],
      explanation:
        'AppSec secures code/pipelines, Cloud Security hardens cloud IAM/storage/workloads, GRC governs risk and compliance frameworks, and DFIR leads containment and forensic root-cause analysis.',
    },
    {
      id: 'q4',
      type: 'true_false_reason',
      points: 8,
      prompt:
        'Evaluate the statement: "Installing an enterprise Endpoint Detection & Response (EDR) agent on every laptop guarantees a company cannot suffer a ransomware breach."',
      statementOptions: [
        { id: 'true', label: 'True' },
        { id: 'false', label: 'False' },
      ],
      reasonOptions: [
        {
          id: 'r1',
          label:
            'Because EDR only protects laptops; cloud APIs, unpatched edge appliances, stolen credentials, and misconfigured storage still require layered controls (Defense in Depth).',
        },
        {
          id: 'r2',
          label:
            'Because EDR automatically patches every zero-day vulnerability across all network switches and firewalls.',
        },
        {
          id: 'r3',
          label:
            'Because ransomware only spreads over physical USB drives and never uses network credentials.',
        },
      ],
      correct: {
        statement: 'false',
        reason: 'r1',
      },
      explanation:
        'False. Security is never a single product. Attackers routinely bypass endpoints via stolen cloud credentials, unpatched VPN/edge appliances, or misconfigured storage—requiring Defense in Depth.',
    },
    {
      id: 'q5',
      type: 'log_analysis',
      points: 9,
      prompt:
        'Inspect the /var/log/auth.log snippet below. Identify the primary threat pattern and choose the immediate containment action.',
      logSnippet: `Dec 04 02:14:01 prod-edge-01 sshd[4821]: Failed password for invalid user admin from 185.220.101.44 port 51922 ssh2
Dec 04 02:14:03 prod-edge-01 sshd[4825]: Failed password for invalid user deploy from 185.220.101.44 port 51930 ssh2
Dec 04 02:14:05 prod-edge-01 sshd[4829]: Failed password for root from 185.220.101.44 port 51941 ssh2
Dec 04 02:14:09 prod-edge-01 sshd[4833]: Accepted password for backup-svc from 185.220.101.44 port 51958 ssh2`,
      options: [
        {
          id: 'a',
          label:
            'Routine health check by internal monitoring; no action required.',
        },
        {
          id: 'b',
          label:
            'SSH brute-force / credential-stuffing attack resulting in a successful login for backup-svc from 185.220.101.44; immediately revoke/rotate backup-svc credentials, terminate active sessions, block the source IP, and enforce SSH key-only + MFA.',
        },
        {
          id: 'c',
          label:
            'DNS cache poisoning attempt; flush the local DNS resolver and restart nginx.',
        },
        {
          id: 'd',
          label:
            'Physical hardware failure on port 22; replace the network interface card.',
        },
      ],
      correct: 'b',
      explanation:
        'Multiple rapid failed SSH password attempts followed by "Accepted password for backup-svc" from the same external IP (185.220.101.44) indicates a successful brute-force/credential-stuffing compromise requiring immediate credential rotation, session termination, IP blocking, and disabling password auth.',
    },
    {
      id: 'q6',
      type: 'short_answer',
      points: 9,
      prompt:
        'In 2-4 sentences, explain why the 2023 MOVEit Transfer incident is classified as a supply-chain / third-party risk event and name at least TWO NIST CSF 2.0 functions (or defensive controls) that reduce its blast radius.',
      placeholder:
        'Explain why MOVEit was a third-party/supply-chain risk and cite at least two NIST CSF 2.0 functions or defensive controls...',
      minLength: 40,
      rubric: {
        requiredConceptGroups: [
          ['supply chain', 'third-party', 'third party', 'vendor', 'managed file transfer', 'progress', 'zero-day', 'zero day', 'sqli', 'sql injection'],
          ['govern', 'identify', 'protect', 'detect', 'respond', 'recover', 'segmentation', 'patch', 'waf', 'least privilege', 'inventory', 'monitoring', 'encryption', 'backup'],
        ],
        minGroupsMatched: 2,
      },
      explanation:
        'MOVEit Transfer was third-party managed file transfer software trusted by thousands of organizations; a single zero-day SQL injection flaw (CVE-2023-34362) cascaded across downstream customers. NIST CSF 2.0 Govern/Identify (third-party risk & asset inventory), Protect (WAF/patching/least privilege), and Detect (anomalous file-transfer telemetry) reduce blast radius.',
    },
  ],
};

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Returns a sanitized copy of the assessment safe to send to the browser
 * (strips all answer keys, rubrics, and explanations).
 * When `shuffle` is true (retest mode), shuffles both question order and options.
 */
export function getPublicAssessment(
  assessment = M01_L1_ASSESSMENT,
  { shuffle = false } = {}
) {
  const sourceQuestions = shuffle
    ? shuffleArray(assessment.questions)
    : assessment.questions;

  return {
    lessonId: assessment.lessonId,
    courseId: assessment.courseId,
    moduleId: assessment.moduleId,
    title: assessment.title,
    passPercent: assessment.passPercent,
    totalPoints: assessment.totalPoints,
    xpReward: assessment.xpReward,
    questions: sourceQuestions.map((q) => {
      const base = {
        id: q.id,
        type: q.type,
        points: q.points,
        prompt: q.prompt,
      };
      if (q.options) {
        base.options = shuffle ? shuffleArray(q.options) : q.options;
      }
      if (q.pairs) {
        const mappedPairs = q.pairs.map((p) => ({ id: p.id, left: p.left }));
        base.pairs = shuffle ? shuffleArray(mappedPairs) : mappedPairs;
        base.rightOptions = shuffle
          ? shuffleArray(q.rightOptions)
          : q.rightOptions;
      }
      if (q.items) {
        base.items = shuffle ? shuffleArray(q.items) : q.items;
      }
      if (q.statementOptions) {
        base.statementOptions = q.statementOptions;
      }
      if (q.reasonOptions) {
        base.reasonOptions = shuffle
          ? shuffleArray(q.reasonOptions)
          : q.reasonOptions;
      }
      if (q.diagramSvg) base.diagramSvg = q.diagramSvg;
      if (q.unit) base.unit = q.unit;
      if (q.logSnippet) base.logSnippet = q.logSnippet;
      if (q.placeholder) base.placeholder = q.placeholder;
      if (q.minLength) base.minLength = q.minLength;
      return base;
    }),
  };
}

/**
 * Grades a student's submission on the server and returns per-question feedback
 * only AFTER submission.
 */
export function gradeAssessment(answers = {}, assessment = M01_L1_ASSESSMENT) {
  let earnedPoints = 0;
  const results = [];

  for (const q of assessment.questions) {
    const submitted = answers[q.id];
    let isCorrect = false;
    let pointsAwarded = 0;

    if (q.type === 'mcq' || q.type === 'log_analysis') {
      isCorrect = typeof submitted === 'string' && submitted.trim() === q.correct;
      pointsAwarded = isCorrect ? q.points : 0;
    } else if (q.type === 'multi_select') {
      const subArr = Array.isArray(submitted)
        ? [...new Set(submitted.map(String))].sort()
        : [];
      const corrArr = [...q.correct].sort();
      isCorrect =
        subArr.length === corrArr.length &&
        subArr.every((val, idx) => val === corrArr[idx]);
      pointsAwarded = isCorrect ? q.points : 0;
    } else if (q.type === 'match') {
      const subObj = submitted && typeof submitted === 'object' ? submitted : {};
      let matchedCount = 0;
      for (const pair of q.pairs) {
        if (subObj[pair.id] === pair.correctRight) {
          matchedCount += 1;
        }
      }
      isCorrect = matchedCount === q.pairs.length;
      pointsAwarded = Math.round((matchedCount / q.pairs.length) * q.points);
    } else if (q.type === 'true_false_reason') {
      const subObj = submitted && typeof submitted === 'object' ? submitted : {};
      const stmtOk = subObj.statement === q.correct.statement;
      const reasonOk = subObj.reason === q.correct.reason;
      isCorrect = stmtOk && reasonOk;
      pointsAwarded = isCorrect ? q.points : stmtOk ? Math.floor(q.points / 2) : 0;
    } else if (q.type === 'order') {
      const subArr = Array.isArray(submitted) ? submitted.map(String) : [];
      const corrArr = q.correctOrder || [];
      let exactMatches = 0;
      for (let idx = 0; idx < corrArr.length; idx += 1) {
        if (subArr[idx] === corrArr[idx]) exactMatches += 1;
      }
      isCorrect =
        subArr.length === corrArr.length && exactMatches === corrArr.length;
      pointsAwarded = isCorrect
        ? q.points
        : Math.round(((exactMatches / Math.max(1, corrArr.length)) * q.points) * 100) / 100;
    } else if (q.type === 'numeric') {
      const numVal = Number(submitted);
      const target = Number(q.correctNumber);
      const tol = Number(q.tolerance ?? 0.05);
      isCorrect =
        submitted !== '' &&
        submitted !== null &&
        submitted !== undefined &&
        Number.isFinite(numVal) &&
        Math.abs(numVal - target) <= tol;
      pointsAwarded = isCorrect ? q.points : 0;
    } else if (q.type === 'short_answer') {
      const text = typeof submitted === 'string' ? submitted.trim() : '';
      const lower = text.toLowerCase();
      const lengthOk = text.length >= (q.minLength || 30);
      const groupsMatched = q.rubric.requiredConceptGroups.filter((group) =>
        group.some((kw) => lower.includes(kw))
      ).length;
      isCorrect = lengthOk && groupsMatched >= q.rubric.minGroupsMatched;
      if (isCorrect) {
        pointsAwarded = q.points;
      } else if (lengthOk && groupsMatched >= 1) {
        pointsAwarded = Math.ceil(q.points / 2);
      }
    }

    earnedPoints += pointsAwarded;
    results.push({
      questionId: q.id,
      isCorrect,
      pointsAwarded,
      maxPoints: q.points,
      explanation: q.explanation,
    });
  }

  const totalQuestions = assessment.questions.length;
  const correctCount = results.filter((r) => r.isCorrect).length;
  const incorrectCount = totalQuestions - correctCount;
  const scorePercent = Math.round((earnedPoints / assessment.totalPoints) * 100);
  const passed = scorePercent >= assessment.passPercent;

  return {
    earnedPoints,
    totalPoints: assessment.totalPoints,
    scorePercent,
    passPercent: assessment.passPercent,
    correctCount,
    incorrectCount,
    totalQuestions,
    passed,
    results,
  };
}
