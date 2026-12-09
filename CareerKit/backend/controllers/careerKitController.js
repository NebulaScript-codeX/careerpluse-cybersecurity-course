import { StudentCareerProfile } from '../models/StudentCareerProfile.js';
import { StudentProfile } from '../../../backend/src/models/StudentProfile.js';
import { getStudentMetrics } from '../../../backend/src/services/achievementEngine.js';
import {
  CAREER_PATHS,
  CERTIFICATIONS_CATALOG,
  INTERVIEW_QUESTIONS,
  CAREER_ROADMAP,
} from '../../../seed-data/career-kit/careerCatalog.js';

export async function getCareerKitDashboard(req, res) {
  try {
    const studentId = req.user.studentId;
    const [careerDoc, metrics, studentProfile] = await Promise.all([
      StudentCareerProfile.findOneAndUpdate(
        { studentId },
        { $setOnInsert: { studentId } },
        { upsert: true, new: true }
      ).lean(),
      getStudentMetrics(studentId),
      StudentProfile.findOne({ studentId }).lean(),
    ]);

    const certMap = careerDoc.certificationStatuses || {};
    const resumeFilled = Boolean(
      careerDoc.resume?.summary?.trim() &&
        careerDoc.resume?.skills?.trim() &&
        careerDoc.resume?.projects?.trim()
    );
    const interviewDone = (careerDoc.interviewAttempts || []).length > 0;
    const roadmapCount = (careerDoc.roadmapCompleted || []).length;

    // Measurable Career Readiness Score (0-100)
    const courseScore = Math.min(25, (metrics.lessons_completed || 0) * 2);
    const handsOnScore = Math.min(
      30,
      (metrics.investigations_completed || 0) * 5 +
        (metrics.ctf_solved || 0) * 3 +
        (metrics.projects_submitted || 0) * 10
    );
    const resumeScore = resumeFilled ? 20 : 0;
    const interviewScore = interviewDone ? 15 : 0;
    const roadmapScore = Math.min(10, roadmapCount * 2);
    const readinessScore = Math.min(
      100,
      courseScore + handsOnScore + resumeScore + interviewScore + roadmapScore
    );

    res.json({
      readinessScore,
      metrics,
      careerProfile: {
        ...careerDoc,
        resume: {
          ...careerDoc.resume,
          fullName: careerDoc.resume?.fullName || studentProfile?.fullName || '',
          email: careerDoc.resume?.email || studentProfile?.email || '',
        },
      },
      catalogs: {
        careerPaths: CAREER_PATHS,
        certifications: CERTIFICATIONS_CATALOG.map((c) => ({
          ...c,
          status: certMap[c.certId] || 'none',
        })),
        interviewQuestions: INTERVIEW_QUESTIONS,
        roadmap: CAREER_ROADMAP,
      },
    });
  } catch (err) {
    console.error('getCareerKitDashboard error:', err);
    res.status(500).json({ error: 'Failed to load Career Kit.' });
  }
}

export async function selectCareerPath(req, res) {
  try {
    const studentId = req.user.studentId;
    const { careerPath } = req.body || {};
    if (!careerPath) return res.status(400).json({ error: 'careerPath is required.' });

    await Promise.all([
      StudentCareerProfile.findOneAndUpdate(
        { studentId },
        { $set: { selectedCareerPath: careerPath } },
        { upsert: true }
      ),
      StudentProfile.findOneAndUpdate(
        { studentId },
        { $set: { careerGoals: careerPath } }
      ),
    ]);

    res.json({ selectedCareerPath: careerPath });
  } catch (err) {
    console.error('selectCareerPath error:', err);
    res.status(500).json({ error: 'Failed to save career path.' });
  }
}

export async function updateCertificationStatus(req, res) {
  try {
    const { certId } = req.params;
    const { status } = req.body || {};
    if (!['none', 'interested', 'in_progress', 'completed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid certification status.' });
    }
    const doc = await StudentCareerProfile.findOneAndUpdate(
      { studentId: req.user.studentId },
      { $setOnInsert: { studentId: req.user.studentId } },
      { upsert: true, new: true }
    );
    if (status === 'none') doc.certificationStatuses.delete(certId);
    else doc.certificationStatuses.set(certId, status);
    await doc.save();
    res.json({ certId, status });
  } catch (err) {
    console.error('updateCertificationStatus error:', err);
    res.status(500).json({ error: 'Failed to update certification.' });
  }
}

export async function saveResume(req, res) {
  try {
    const doc = await StudentCareerProfile.findOneAndUpdate(
      { studentId: req.user.studentId },
      { $set: { resume: req.body || {} } },
      { upsert: true, new: true }
    );
    res.json({ resume: doc.resume });
  } catch (err) {
    console.error('saveResume error:', err);
    res.status(500).json({ error: 'Failed to save resume.' });
  }
}

export async function submitMockInterview(req, res) {
  try {
    const { role, answers } = req.body || {};
    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ error: 'Please provide answers to evaluate.' });
    }

    let totalScore = 0;
    for (const ans of answers) {
      const q = INTERVIEW_QUESTIONS.find((item) => item.id === ans.questionId);
      const text = String(ans.text || '').toLowerCase();
      if (!q || text.length < 10) continue;
      const hits = q.keywords.filter((kw) => text.includes(kw)).length;
      totalScore += Math.min(100, Math.round((hits / Math.max(1, q.keywords.length)) * 100));
    }

    const avgScore = Math.round(totalScore / answers.length);
    const feedback =
      avgScore >= 70
        ? 'Strong technical terminology and structured incident thinking.'
        : 'Include more specific security controls, protocols, and remediation steps.';

    const doc = await StudentCareerProfile.findOneAndUpdate(
      { studentId: req.user.studentId },
      {
        $push: {
          interviewAttempts: {
            attemptId: `INT-${Date.now()}`,
            role: role || 'SOC Analyst',
            score: avgScore,
            feedback,
            attemptedAt: new Date(),
          },
        },
      },
      { upsert: true, new: true }
    );

    res.json({
      score: avgScore,
      feedback,
      attempts: doc.interviewAttempts,
    });
  } catch (err) {
    console.error('submitMockInterview error:', err);
    res.status(500).json({ error: 'Failed to evaluate mock interview.' });
  }
}

export async function addJobApplication(req, res) {
  try {
    const { company, role, status, link, notes } = req.body || {};
    if (!company || !role) {
      return res.status(400).json({ error: 'Company and role are required.' });
    }
    const doc = await StudentCareerProfile.findOneAndUpdate(
      { studentId: req.user.studentId },
      {
        $push: {
          jobApplications: {
            appId: `JOB-${Date.now()}`,
            company: company.trim(),
            role: role.trim(),
            status: status || 'Applied',
            link: link || '',
            notes: notes || '',
            appliedAt: new Date(),
          },
        },
      },
      { upsert: true, new: true }
    );
    res.status(201).json({ jobApplications: doc.jobApplications });
  } catch (err) {
    console.error('addJobApplication error:', err);
    res.status(500).json({ error: 'Failed to add job application.' });
  }
}

export async function deleteJobApplication(req, res) {
  try {
    const { appId } = req.params;
    const doc = await StudentCareerProfile.findOneAndUpdate(
      { studentId: req.user.studentId },
      { $pull: { jobApplications: { appId } } },
      { new: true }
    );
    res.json({ jobApplications: doc?.jobApplications || [] });
  } catch (err) {
    console.error('deleteJobApplication error:', err);
    res.status(500).json({ error: 'Failed to delete job application.' });
  }
}

export async function toggleRoadmapStage(req, res) {
  try {
    const { stageId } = req.params;
    const doc = await StudentCareerProfile.findOneAndUpdate(
      { studentId: req.user.studentId },
      { $setOnInsert: { studentId: req.user.studentId } },
      { upsert: true, new: true }
    );
    const exists = doc.roadmapCompleted.includes(stageId);
    if (exists) {
      doc.roadmapCompleted = doc.roadmapCompleted.filter((id) => id !== stageId);
    } else {
      doc.roadmapCompleted.push(stageId);
    }
    await doc.save();
    res.json({ roadmapCompleted: doc.roadmapCompleted });
  } catch (err) {
    console.error('toggleRoadmapStage error:', err);
    res.status(500).json({ error: 'Failed to update roadmap.' });
  }
}
