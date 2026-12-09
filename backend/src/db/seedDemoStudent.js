import { db } from './database.js';
import { hashPassword } from '../services/authService.js';

export async function seedDemoStudent() {
  const existing = await db.getStudentByUsername('student');
  if (existing) return existing;

  const demoStudent = {
    studentId: 'CP-STU-2026-001',
    username: 'student',
    passwordHash: hashPassword('stu@123'),
    role: 'student',

    // Personal Information
    fullName: 'Aarav Sharma',
    email: 'aarav.sharma@carrer-pluse.edu',
    phoneNumber: '+91 98765 43210',
    dateOfBirth: '2003-08-14',
    country: 'India',
    state: 'Maharashtra',
    city: 'Pune',

    // Educational Information
    highestQualification: 'B.Tech / B.E.',
    currentEducationStatus: 'Pursuing',
    collegeUniversity: 'Pune Institute of Computer Technology',
    streamSpecialization: 'Computer Science & Engineering',
    currentYearSemester: '3rd Year / 6th Semester',

    // Professional Information
    professionalStatus: 'Student',
    workExperience: '0–1 Years (Academic & CTF Projects)',

    // Technical Background
    programmingKnowledge: 'Python, JavaScript, Bash, C',
    technicalSkillLevel: 'Intermediate',
    cybersecurityKnowledge: 'Basic Networking, Linux CLI, OWASP Top 10',
    previousCybersecurityExperience:
      'Completed college networking labs and participated in 2 beginner CTF events.',

    // Career Information
    reasonForJoining:
      'To build structured, hands-on offensive and defensive cybersecurity skills.',
    careerGoals: 'SOC Analyst / Junior Penetration Tester',

    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  await db.saveStudent(demoStudent);
  console.log('Seeded demo student: student (CP-STU-2026-001)');
  return demoStudent;
}
