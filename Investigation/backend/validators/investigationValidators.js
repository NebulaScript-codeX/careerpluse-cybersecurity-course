const VALID_VERDICTS = ['Benign', 'Suspicious', 'Malicious'];
const VALID_NOTE_TYPES = ['observation', 'hypothesis', 'finding', 'general'];

export function validateNotePayload(body) {
  const errors = [];
  if (!body.title || typeof body.title !== 'string' || body.title.trim().length < 2) {
    errors.push('Note title must be at least 2 characters.');
  }
  if (!body.content || typeof body.content !== 'string' || body.content.trim().length < 3) {
    errors.push('Note content must be at least 3 characters.');
  }
  if (body.noteType && !VALID_NOTE_TYPES.includes(body.noteType)) {
    errors.push(`Invalid noteType. Must be one of: ${VALID_NOTE_TYPES.join(', ')}`);
  }
  return errors;
}

export function validateEvidenceMarkPayload(body) {
  const errors = [];
  if (body.mark && !['relevant', 'irrelevant', 'unmarked'].includes(body.mark)) {
    errors.push('Mark must be relevant, irrelevant, or unmarked.');
  }
  return errors;
}

export function validateFindingsPayload(body) {
  const errors = [];
  if (!body.summary || typeof body.summary !== 'string' || body.summary.trim().length < 15) {
    errors.push('Investigation Summary must be at least 15 characters.');
  }
  if (!Array.isArray(body.iocs) || body.iocs.length === 0) {
    errors.push('At least one Indicator of Compromise (IoC) is required.');
  }
  if (!Array.isArray(body.supportingEvidenceIds) || body.supportingEvidenceIds.length === 0) {
    errors.push('At least one Supporting Evidence item must be selected.');
  }
  if (!body.attackClassification || typeof body.attackClassification !== 'string' || body.attackClassification.trim().length < 3) {
    errors.push('Attack Classification is required.');
  }
  if (!body.rootCause || typeof body.rootCause !== 'string' || body.rootCause.trim().length < 10) {
    errors.push('Root Cause must be at least 10 characters.');
  }
  if (!body.impactAssessment || typeof body.impactAssessment !== 'string' || body.impactAssessment.trim().length < 10) {
    errors.push('Impact Assessment must be at least 10 characters.');
  }
  if (!body.recommendedMitigation || typeof body.recommendedMitigation !== 'string' || body.recommendedMitigation.trim().length < 10) {
    errors.push('Recommended Mitigation must be at least 10 characters.');
  }
  if (!VALID_VERDICTS.includes(body.finalVerdict)) {
    errors.push(`Final Verdict must be one of: ${VALID_VERDICTS.join(', ')}.`);
  }
  return errors;
}
