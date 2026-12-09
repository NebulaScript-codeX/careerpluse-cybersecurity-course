import { Project } from '../models/Project.js';
import { StudentProject } from '../models/StudentProject.js';

export async function getProjectsHub(req, res) {
  try {
    const studentId = req.user.studentId;
    const [projects, studentProjects] = await Promise.all([
      Project.find({ published: true }).sort({ projectId: 1 }).lean(),
      StudentProject.find({ studentId }).lean(),
    ]);

    const spMap = new Map(studentProjects.map((sp) => [sp.projectId, sp]));

    const enriched = projects.map((p) => {
      const sp = spMap.get(p.projectId);
      const taskTotal = p.tasks?.length || 0;
      const taskStatuses = sp?.taskStatuses || {};
      const completedTasks = Object.values(taskStatuses).filter((s) => s === 'Completed').length;
      const progressPct = taskTotal > 0 ? Math.round((completedTasks / taskTotal) * 100) : 0;

      return {
        ...p,
        studentStatus: sp?.status || 'not_started',
        progressPct,
        completedTasks,
        totalTasks: taskTotal,
        score: sp?.evaluation?.totalScore ?? null,
      };
    });

    const started = studentProjects.length;
    const submitted = studentProjects.filter((s) =>
      ['submitted', 'under_review', 'approved', 'changes_requested'].includes(s.status)
    ).length;
    const approvedList = studentProjects.filter((s) => s.status === 'approved');
    const approved = approvedList.length;
    const avgScore =
      approved > 0
        ? Math.round(
            approvedList.reduce((acc, s) => acc + (s.evaluation?.totalScore || 0), 0) / approved
          )
        : 0;
    const totalXp = approvedList.reduce((acc, s) => {
      const p = projects.find((pr) => pr.projectId === s.projectId);
      return acc + (p?.xpReward || 0);
    }, 0);

    res.json({
      stats: {
        totalAvailable: projects.length,
        started,
        submitted,
        approved,
        avgScore,
        totalXp,
      },
      projects: enriched,
    });
  } catch (err) {
    console.error('getProjectsHub error:', err);
    res.status(500).json({ error: 'Failed to load projects hub.' });
  }
}

export async function getProjectDetail(req, res) {
  try {
    const { projectId } = req.params;
    const studentId = req.user.studentId;
    const [project, studentProject] = await Promise.all([
      Project.findOne({ projectId, published: true }).lean(),
      StudentProject.findOne({ studentId, projectId }).lean(),
    ]);
    if (!project) return res.status(404).json({ error: 'Project not found.' });
    res.json({ project, studentProject: studentProject || null });
  } catch (err) {
    console.error('getProjectDetail error:', err);
    res.status(500).json({ error: 'Failed to load project details.' });
  }
}

export async function startProject(req, res) {
  try {
    const { projectId } = req.params;
    const studentId = req.user.studentId;
    const project = await Project.findOne({ projectId, published: true }).lean();
    if (!project) return res.status(404).json({ error: 'Project not found.' });

    let sp = await StudentProject.findOne({ studentId, projectId });
    if (!sp) {
      const initialTasks = {};
      for (const t of project.tasks || []) {
        initialTasks[t.taskId] = 'Not Started';
      }
      sp = await StudentProject.create({
        studentId,
        projectId,
        status: 'in_progress',
        startedAt: new Date(),
        taskStatuses: initialTasks,
      });
    }
    res.json({ studentProject: sp });
  } catch (err) {
    console.error('startProject error:', err);
    res.status(500).json({ error: 'Failed to start project.' });
  }
}

export async function updateTaskStatus(req, res) {
  try {
    const { projectId, taskId } = req.params;
    const { status } = req.body || {};
    const allowed = ['Not Started', 'In Progress', 'Completed', 'Needs Review'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ error: 'Invalid task status.' });
    }
    const sp = await StudentProject.findOne({ studentId: req.user.studentId, projectId });
    if (!sp) return res.status(404).json({ error: 'Start the project first.' });
    if (sp.status === 'approved') {
      return res.status(403).json({ error: 'Approved projects cannot be modified.' });
    }
    sp.taskStatuses.set(taskId, status);
    await sp.save();
    res.json({ studentProject: sp });
  } catch (err) {
    console.error('updateTaskStatus error:', err);
    res.status(500).json({ error: 'Failed to update task.' });
  }
}

export async function addEvidence(req, res) {
  try {
    const { projectId } = req.params;
    const { title, description, evidenceType, relatedTaskId, content } = req.body || {};
    if (!title || !content) {
      return res.status(400).json({ error: 'Evidence title and content are required.' });
    }
    const sp = await StudentProject.findOne({ studentId: req.user.studentId, projectId });
    if (!sp) return res.status(404).json({ error: 'Start the project first.' });

    sp.evidence.push({
      evidenceId: `EV-${Date.now()}`,
      title: title.trim(),
      description: (description || '').trim(),
      evidenceType: evidenceType || 'Text Evidence',
      relatedTaskId: relatedTaskId || '',
      content: content.trim(),
    });
    await sp.save();
    res.status(201).json({ evidence: sp.evidence });
  } catch (err) {
    console.error('addEvidence error:', err);
    res.status(500).json({ error: 'Failed to add evidence.' });
  }
}

export async function deleteEvidence(req, res) {
  try {
    const { projectId, evidenceId } = req.params;
    const sp = await StudentProject.findOne({ studentId: req.user.studentId, projectId });
    if (!sp) return res.status(404).json({ error: 'Project not found.' });
    sp.evidence = sp.evidence.filter((e) => e.evidenceId !== evidenceId);
    await sp.save();
    res.json({ evidence: sp.evidence });
  } catch (err) {
    console.error('deleteEvidence error:', err);
    res.status(500).json({ error: 'Failed to delete evidence.' });
  }
}

export async function addNote(req, res) {
  try {
    const { projectId } = req.params;
    const { title, content } = req.body || {};
    if (!title || !content) {
      return res.status(400).json({ error: 'Note title and content are required.' });
    }
    const sp = await StudentProject.findOne({ studentId: req.user.studentId, projectId });
    if (!sp) return res.status(404).json({ error: 'Start the project first.' });

    sp.notes.push({
      noteId: `NOTE-${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      updatedAt: new Date(),
    });
    await sp.save();
    res.status(201).json({ notes: sp.notes });
  } catch (err) {
    console.error('addNote error:', err);
    res.status(500).json({ error: 'Failed to save note.' });
  }
}

export async function deleteNote(req, res) {
  try {
    const { projectId, noteId } = req.params;
    const sp = await StudentProject.findOne({ studentId: req.user.studentId, projectId });
    if (!sp) return res.status(404).json({ error: 'Project not found.' });
    sp.notes = sp.notes.filter((n) => n.noteId !== noteId);
    await sp.save();
    res.json({ notes: sp.notes });
  } catch (err) {
    console.error('deleteNote error:', err);
    res.status(500).json({ error: 'Failed to delete note.' });
  }
}

export async function saveReport(req, res) {
  try {
    const { projectId } = req.params;
    const sp = await StudentProject.findOne({ studentId: req.user.studentId, projectId });
    if (!sp) return res.status(404).json({ error: 'Start the project first.' });
    if (sp.status === 'approved') {
      return res.status(403).json({ error: 'Approved reports cannot be edited.' });
    }
    sp.report = { ...sp.report.toObject(), ...(req.body || {}) };
    await sp.save();
    res.json({ report: sp.report });
  } catch (err) {
    console.error('saveReport error:', err);
    res.status(500).json({ error: 'Failed to save report.' });
  }
}

export async function submitProject(req, res) {
  try {
    const { projectId } = req.params;
    const studentId = req.user.studentId;
    const [project, sp] = await Promise.all([
      Project.findOne({ projectId }).lean(),
      StudentProject.findOne({ studentId, projectId }),
    ]);
    if (!project || !sp) return res.status(404).json({ error: 'Project not started.' });
    if (sp.status === 'approved') {
      return res.status(409).json({ error: 'Project is already approved.' });
    }

    const r = sp.report || {};
    if (!r.executiveSummary?.trim() || !r.findings?.trim() || !r.recommendations?.trim()) {
      return res.status(400).json({
        error: 'Executive Summary, Findings, and Recommendations are required in the Report Builder before submitting.',
      });
    }

    sp.status = 'submitted';
    sp.submittedAt = new Date();
    await sp.save();

    res.json({
      studentProject: sp,
      message: 'Project submitted for review!',
    });
  } catch (err) {
    console.error('submitProject error:', err);
    res.status(500).json({ error: 'Failed to submit project.' });
  }
}

export async function getMyPortfolio(req, res) {
  try {
    const studentId = req.user.studentId;
    const [projects, studentProjects] = await Promise.all([
      Project.find({ published: true }).lean(),
      StudentProject.find({ studentId, status: { $in: ['submitted', 'approved'] } }).lean(),
    ]);
    const pMap = new Map(projects.map((p) => [p.projectId, p]));
    const items = studentProjects.map((sp) => {
      const p = pMap.get(sp.projectId);
      return {
        projectId: sp.projectId,
        title: p?.title || sp.projectId,
        category: p?.category || 'Cybersecurity',
        difficulty: p?.difficulty || 'Intermediate',
        skills: p?.skillsRequired || [],
        tools: p?.toolsRequired || [],
        status: sp.status,
        score: sp.evaluation?.totalScore ?? null,
        submittedAt: sp.submittedAt,
        portfolioVisibility: sp.portfolioVisibility,
      };
    });
    res.json({ portfolio: items });
  } catch (err) {
    console.error('getMyPortfolio error:', err);
    res.status(500).json({ error: 'Failed to load portfolio.' });
  }
}

export async function updatePortfolioVisibility(req, res) {
  try {
    const { projectId } = req.params;
    const { visibility } = req.body || {};
    if (!['private', 'public', 'unlisted'].includes(visibility)) {
      return res.status(400).json({ error: 'Invalid visibility.' });
    }
    const sp = await StudentProject.findOneAndUpdate(
      { studentId: req.user.studentId, projectId },
      { $set: { portfolioVisibility: visibility } },
      { new: true }
    );
    if (!sp) return res.status(404).json({ error: 'Project not found.' });
    res.json({ portfolioVisibility: sp.portfolioVisibility });
  } catch (err) {
    console.error('updatePortfolioVisibility error:', err);
    res.status(500).json({ error: 'Failed to update visibility.' });
  }
}
