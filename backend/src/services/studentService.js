import { StudentProfile } from '../models/StudentProfile.js';

const ALLOWED_UPDATE_FIELDS = [
  'fullName',
  'email',
  'phoneNumber',
  'dateOfBirth',
  'country',
  'state',
  'city',
  'highestQualification',
  'currentEducationStatus',
  'collegeUniversity',
  'streamSpecialization',
  'currentYearSemester',
  'professionalStatus',
  'workExperience',
  'programmingKnowledge',
  'technicalSkillLevel',
  'cybersecurityKnowledge',
  'previousCybersecurityExperience',
  'reasonForJoining',
  'careerGoals',
];

export async function getStudentProfile(studentId) {
  return StudentProfile.findOne({ studentId }).lean();
}

export async function updateStudentProfile(studentId, updates) {
  const filtered = {};
  for (const key of ALLOWED_UPDATE_FIELDS) {
    if (updates[key] !== undefined) {
      filtered[key] = typeof updates[key] === 'string' ? updates[key].trim() : updates[key];
    }
  }

  return StudentProfile.findOneAndUpdate(
    { studentId },
    { $set: filtered },
    { new: true, runValidators: true }
  ).lean();
}
