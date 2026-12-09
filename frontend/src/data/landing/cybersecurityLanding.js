import {
  cybersecurityCourse,
  cybersecurityModules,
} from "../courses/cybersecurity/index.js";

export const heroData = {
  badge: "Carrer-Pluse Cybersecurity Academy",
  headline: "Defend the Core. Master Cybersecurity.",
  subheadline:
    "Complete hands-on cybersecurity & ethical hacking training — from fundamentals to real-world security practice.",
  primaryCta: {
    label: "Explore Course",
    to: "/course/syllabus",
  },
  secondaryCta: {
    label: "Watch Briefing",
  },
  stats: [
    { label: "Modules", value: `${cybersecurityCourse.totalModules} Modules` },
    { label: "Hands-on", value: `${cybersecurityCourse.totalLabs}+ Labs` },
    { label: "Capstone", value: "Portfolio Projects" },
    { label: "Arena", value: "CTF Arena" },
  ],
};

export const introSectionData = {
  eyebrow: "Why Carrer-Pluse",
  heading: "Build Security Skills That Actually Transfer",
  description:
    "Move beyond passive theory. Every concept is reinforced with guided labs, investigation scenarios, and defensive engineering.",
  features: [
    {
      id: "foundations",
      title: "Cybersecurity Foundations",
      description:
        "Master core security models, risk analysis, and defense-in-depth principles from day one.",
      icon: "Shield",
      accent: "cyan",
    },
    {
      id: "networking-web",
      title: "Networking & Web Security",
      description:
        "Understand packet flows, protocols, and how modern web applications and APIs are attacked and hardened.",
      icon: "Globe",
      accent: "indigo",
    },
    {
      id: "hands-on-labs",
      title: "Hands-on Labs",
      description:
        "Practice in 500+ structured lab scenarios covering Linux, exploitation, cloud, and enterprise defense.",
      icon: "Terminal",
      accent: "amber",
    },
    {
      id: "investigations",
      title: "Real-world Investigations",
      description:
        "Analyze logs, triage SOC alerts, and trace attack lifecycles like a working security analyst.",
      icon: "Search",
      accent: "cyan",
    },
    {
      id: "ctf-offensive",
      title: "CTF & Offensive Security",
      description:
        "Sharpen your offensive mindset through Capture The Flag challenges and ethical exploitation.",
      icon: "Crosshair",
      accent: "indigo",
    },
  ],
};

export const learningPathData = {
  eyebrow: "Structured Progression",
  heading: "Your Path from Learner to Security Professional",
  description:
    "A six-stage mastery loop designed to turn foundational knowledge into job-ready capability.",
  stages: [
    {
      step: "01",
      title: "Learn",
      description: "Absorb core concepts through structured, clear lessons.",
    },
    {
      step: "02",
      title: "Practice",
      description: "Apply techniques immediately in guided hands-on labs.",
    },
    {
      step: "03",
      title: "Exploit",
      description: "Think like an attacker to uncover real vulnerabilities.",
    },
    {
      step: "04",
      title: "Defend",
      description: "Harden systems, tune detections, and contain threats.",
    },
    {
      step: "05",
      title: "Build",
      description: "Deliver portfolio-ready security projects and reports.",
    },
    {
      step: "06",
      title: "Certify",
      description: "Validate your skills and prepare for industry roles.",
    },
  ],
};

export const programOverviewData = {
  eyebrow: "Program Overview",
  heading: "Engineered for Depth, Clarity, and Career Readiness",
  description:
    "Build a complete cybersecurity skill set through structured learning, practical experience, and career-focused projects.",
  items: [
    {
      label: "Skill Level",
      value: "Beginner → Expert",
      icon: "TrendingUp",
      detail:
        "Start with the fundamentals and progressively move toward advanced cybersecurity concepts and techniques.",
    },
    {
      label: "Duration",
      value: "20–28 Weeks",
      icon: "Clock",
      detail:
        "A structured learning journey designed to be completed at a flexible pace.",
    },
    {
      label: "Curriculum",
      value: "24 Modules",
      icon: "Layers",
      detail:
        "24 focused areas covering the complete cybersecurity syllabus, from foundations to career readiness.",
    },
    {
      label: "Practice",
      value: "500+ Practical Labs",
      icon: "Terminal",
      detail:
        "Practice concepts through guided, hands-on security scenarios instead of only reading theory.",
    },
    {
      label: "Capstone",
      value: "Portfolio Projects",
      icon: "FolderGit2",
      detail:
        "Build real-world security projects that can be documented and showcased in your portfolio.",
    },
    {
      label: "Arena",
      value: "CTF Challenges",
      icon: "Flag",
      detail:
        "Test your problem-solving and security skills through Capture the Flag challenges.",
    },
    {
      label: "Mentorship",
      value: "Career Guidance",
      icon: "Compass",
      detail:
        "Get guidance for cybersecurity roles, portfolios, interviews, resumes, and professional growth.",
    },
    {
      label: "Credential",
      value: "Certification",
      icon: "Award",
      detail:
        "Complete the program requirements and earn the Carrer-Pluse Mastery Certificate.",
    },
  ],
};

export const whatYouLearnData = {
  eyebrow: "Curriculum",
  heading: "What You'll Learn Across 24 Modules",
  description:
    "A complete, end-to-end syllabus spanning offensive security, defensive operations, cloud, and governance.",
  modules: cybersecurityModules.map((mod) => ({
    id: mod.id,
    moduleNumber: mod.moduleNumber,
    title: mod.title,
    level: mod.level,
  })),
};

export const realWorldData = {
  eyebrow: "Methodology",
  heading: "Real-World Learning, Not Passive Watching",
  description:
    "Every module combines four practical pillars so you can explain, execute, and document security work.",
  pillars: [
    {
      id: "learn",
      title: "Learn",
      subtitle: "Concepts + detailed lessons",
      description:
        "Clear, structured breakdowns of protocols, attack vectors, and defensive architectures.",
      icon: "BookOpen",
    },
    {
      id: "practice",
      title: "Practice",
      subtitle: "Hands-on labs + guided tasks",
      description:
        "Interactive exercises and command-line workflows that build muscle memory.",
      icon: "Cpu",
    },
    {
      id: "investigate",
      title: "Investigate",
      subtitle: "Real-world security cases",
      description:
        "Triage realistic incidents, inspect artifacts, and trace adversary behavior.",
      icon: "ShieldAlert",
    },
    {
      id: "build",
      title: "Build",
      subtitle: "Portfolio projects + reports",
      description:
        "Produce professional pentest reports, detection rules, and security architectures.",
      icon: "Briefcase",
    },
  ],
};

export const careerOutcomesData = {
  eyebrow: "Career Outcomes",
  heading: "Roles You'll Be Prepared For",
  description:
    "Graduate with practical skills aligned to high-demand defensive and offensive security roles.",
  roles: [
    {
      title: "SOC Analyst",
      focus: "Alert triage, SIEM monitoring, and threat detection.",
    },
    {
      title: "Junior Penetration Tester",
      focus: "Vulnerability discovery, exploitation, and remediation reporting.",
    },
    {
      title: "Application Security Engineer",
      focus: "Securing web apps, APIs, and developer workflows.",
    },
    {
      title: "Cloud Security Engineer",
      focus: "Hardening cloud infrastructure, IAM, and workloads.",
    },
    {
      title: "DevSecOps Security Engineer",
      focus: "Automating security checks across CI/CD pipelines.",
    },
    {
      title: "Incident Responder",
      focus: "Containment, digital forensics, and recovery operations.",
    },
    {
      title: "Cybersecurity Consultant",
      focus: "Risk assessment, architecture review, and compliance advisory.",
    },
  ],
};

export const certificationPreviewData = {
  eyebrow: "Certification & Career Prep",
  heading: "Graduate With Proof of Skill",
  description:
    "Earn your Carrer-Pluse Mastery Certificate alongside dedicated career preparation to stand out in technical interviews.",
  certificateTitle: "Master Program in Cybersecurity & Ethical Hacking",
  certificateSubtitle: "Verified Completion • 24 Modules • Capstone Projects",
  highlights: [
    "Resume preparation tailored for security roles",
    "LinkedIn optimization for technical recruiters",
    "Interview preparation with realistic technical scenarios",
    "Certification roadmap (Security+, eJPT, PNPT, OSCP)",
    "Portfolio development with documented security reports",
  ],
  ctaLabel: "Explore Career Path",
  ctaTo: "/course",
};

export const finalCtaData = {
  heading: "Your cybersecurity journey starts here.",
  description:
    "Join Carrer-Pluse and build the practical skills, portfolio, and confidence to defend modern systems.",
  primaryCta: { label: "Explore Course", to: "/course/syllabus" },
  secondaryCta: { label: "Watch Briefing" },
};
