export const COURSES = {
  cybersecurity: {
    id: 'cybersecurity',
    slug: 'cybersecurity',
    title: 'Master Program in Cybersecurity & Ethical Hacking',
    level: 'Beginner → Expert',
    shortDescription:
      'Complete, hands-on, gamified and industry-ready cybersecurity training.',
    overview:
      'Master defensive and offensive security from core networking and Linux fundamentals to penetration testing, cloud security, SOC operations, and incident response.',
    stats: [
      { label: 'Modules', value: '24 Modules' },
      { label: 'Hands-on', value: '500+ Labs' },
      { label: 'Capstone', value: '7 Real-World Projects' },
      { label: 'Arena', value: 'CTF Challenges' },
    ],
    learningPath: ['Learn', 'Practice', 'Exploit', 'Defend', 'Build', 'Certify'],
    highlights: [
      'Structured progression from foundational concepts to enterprise defense',
      'Interactive Read → Task → Complete workflow for every lesson',
      'Real-world attack and defense scenarios with practical takeaways',
      'Designed for aspiring SOC analysts, pentesters, and security engineers',
    ],
  },
};

export const getAllCourses = () => Object.values(COURSES);
export const getCourseById = (courseId) => COURSES[courseId] || null;
