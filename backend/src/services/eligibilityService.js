// Configurable eligibility rules for courses
export const ELIGIBILITY_RULES = {
  cybersecurity: {
    courseId: 'cybersecurity',
    courseName: 'Carrer-Pluse Cybersecurity & Ethical Hacking',
    minAge: 16,
    acceptedQualifications: [
      'High School / 12th',
      'Diploma',
      "Bachelor's Degree",
      "Master's Degree",
      'B.Tech / B.E.',
      'BCA / MCA',
      'B.Sc / M.Sc',
    ],
    acceptedEducationStatuses: [
      'Pursuing',
      'Completed',
      'Graduated',
      'Working Professional',
    ],
    acceptedProfessionalStatuses: [
      'Student',
      'Fresher',
      'Working Professional',
      'Career Switcher',
    ],
  },
};

function calculateAge(dateOfBirth) {
  if (!dateOfBirth) return null;
  const dob = new Date(dateOfBirth);
  if (Number.isNaN(dob.getTime())) return null;
  const diff = Date.now() - dob.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
}

export function evaluateEligibility(student, courseId = 'cybersecurity') {
  const rules = ELIGIBILITY_RULES[courseId];
  if (!rules) {
    return {
      eligible: false,
      courseId,
      reasons: ['Course eligibility configuration not found.'],
      checks: [],
    };
  }

  const checks = [];
  const reasons = [];

  const age = calculateAge(student?.dateOfBirth);
  const ageOk = age !== null && age >= rules.minAge;
  checks.push({
    criterion: `Minimum Age (${rules.minAge}+ years)`,
    passed: ageOk,
    detail: age !== null ? `Verified age: ${age} years` : 'Date of birth missing',
  });
  if (!ageOk) {
    reasons.push(`Applicant must be at least ${rules.minAge} years old.`);
  }

  const qualOk = Boolean(
    student?.highestQualification &&
      rules.acceptedQualifications.includes(student.highestQualification)
  );
  checks.push({
    criterion: 'Educational Qualification',
    passed: qualOk,
    detail: student?.highestQualification || 'Not provided',
  });
  if (!qualOk) {
    reasons.push('A valid educational qualification (12th / Diploma / Degree) is required.');
  }

  const statusOk = Boolean(
    student?.currentEducationStatus &&
      rules.acceptedEducationStatuses.includes(student.currentEducationStatus)
  );
  checks.push({
    criterion: 'Education / Learning Status',
    passed: statusOk,
    detail: student?.currentEducationStatus || 'Not provided',
  });
  if (!statusOk) {
    reasons.push('Current education status must be specified.');
  }

  const profOk = Boolean(
    student?.professionalStatus &&
      rules.acceptedProfessionalStatuses.includes(student.professionalStatus)
  );
  checks.push({
    criterion: 'Professional Background',
    passed: profOk,
    detail: student?.professionalStatus || 'Not provided',
  });
  if (!profOk) {
    reasons.push('Professional status is required for eligibility evaluation.');
  }

  return {
    eligible: reasons.length === 0,
    courseId,
    courseName: rules.courseName,
    reasons,
    checks,
  };
}
