export function evaluateInvestigationFindings(submission, answerKey, progress) {
  const feedback = [];

  // 1. Verdict Accuracy (20 pts)
  const verdictCorrect = submission.finalVerdict === answerKey.expectedVerdict;
  const verdictAccuracy = verdictCorrect ? 20 : 0;
  if (verdictCorrect) {
    feedback.push(`Verdict "${submission.finalVerdict}" is accurate.`);
  } else {
    feedback.push(
      `Verdict "${submission.finalVerdict}" did not match the expected verdict (${answerKey.expectedVerdict}).`
    );
  }

  // 2. Evidence Identification (20 pts)
  const expectedEv = answerKey.relevantEvidenceIds || [];
  const submittedEv = submission.supportingEvidenceIds || [];
  const matchedEv = expectedEv.filter((id) => submittedEv.includes(id));
  const evidenceIdentification =
    expectedEv.length > 0
      ? Math.round((matchedEv.length / expectedEv.length) * 20)
      : 20;
  if (matchedEv.length === expectedEv.length) {
    feedback.push('All key supporting evidence items were correctly identified.');
  } else {
    feedback.push(
      `Identified ${matchedEv.length} of ${expectedEv.length} key evidence items.`
    );
  }

  // 3. Suspicious Activity / IoC Detection (15 pts)
  const expectedIocs = (answerKey.expectedIocs || []).map((s) => s.toLowerCase());
  const submittedIocsText = (submission.iocs || []).join(' ').toLowerCase();
  const matchedIocs = expectedIocs.filter((ioc) => submittedIocsText.includes(ioc));
  const suspiciousActivityDetection =
    expectedIocs.length > 0
      ? Math.round((matchedIocs.length / expectedIocs.length) * 15)
      : 15;
  if (matchedIocs.length > 0) {
    feedback.push(`Detected ${matchedIocs.length}/${expectedIocs.length} expected IoCs.`);
  } else {
    feedback.push('Key Indicators of Compromise (IoCs) were missed.');
  }

  // 4. Attack Classification (20 pts)
  const expectedClassTokens = answerKey.expectedAttackClassification
    .toLowerCase()
    .split(/[\s/]+/)
    .filter((w) => w.length > 2);
  const submittedClass = submission.attackClassification.toLowerCase();
  const classMatches = expectedClassTokens.filter((t) => submittedClass.includes(t));
  const attackClassification =
    classMatches.length >= 2
      ? 20
      : classMatches.length === 1
        ? 12
        : 5;

  // 5. Root Cause Identification (15 pts)
  const rcKeywords = answerKey.expectedRootCauseKeywords || [];
  const rcText = submission.rootCause.toLowerCase();
  const rcMatches = rcKeywords.filter((kw) => rcText.includes(kw.toLowerCase()));
  const rootCauseIdentification =
    rcMatches.length >= 2 ? 15 : rcMatches.length === 1 ? 10 : 5;

  // 6. Investigation Completeness (10 pts)
  let completeness = 4;
  if (progress?.timelineReviewed) completeness += 3;
  if (progress?.inspectedEvidenceIds?.length >= 2) completeness += 3;

  const score = Math.min(
    100,
    verdictAccuracy +
      evidenceIdentification +
      suspiciousActivityDetection +
      attackClassification +
      rootCauseIdentification +
      completeness
  );

  return {
    score,
    maxScore: 100,
    passed: score >= 60,
    breakdown: {
      evidenceIdentification,
      suspiciousActivityDetection,
      attackClassification,
      rootCauseIdentification,
      verdictAccuracy,
      completeness,
    },
    feedback,
    expectedVerdict: answerKey.expectedVerdict,
    expectedAttackClassification: answerKey.expectedAttackClassification,
    explanation: answerKey.explanation,
  };
}
