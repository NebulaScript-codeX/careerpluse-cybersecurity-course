export function evaluateLabChecks(lab, events = [], submittedFlag = '') {
  const checks = (lab.validationChecks || []).map((check) => {
    let passed = false;

    if (check.type === 'event') {
      passed = events.some(
        (ev) =>
          ev.type === check.eventType &&
          (!check.match || String(ev.value).toLowerCase().includes(String(check.match).toLowerCase()))
      );
    } else if (check.type === 'flag') {
      passed =
        submittedFlag.trim() !== '' &&
        submittedFlag.trim() === lab.flag;
    }

    return {
      id: check.id,
      label: check.label,
      passed,
    };
  });

  const allPassed = checks.every((c) => c.passed);
  return {
    checks,
    allPassed,
    passedCount: checks.filter((c) => c.passed).length,
    totalCount: checks.length,
  };
}
