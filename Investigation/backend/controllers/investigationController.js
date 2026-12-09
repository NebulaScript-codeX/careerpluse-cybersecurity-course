import { InvestigationCase } from '../models/InvestigationCase.js';
import { InvestigationEvidence } from '../models/InvestigationEvidence.js';
import { InvestigationLog } from '../models/InvestigationLog.js';
import { InvestigationIpIntel } from '../models/InvestigationIpIntel.js';
import { InvestigationProgress } from '../models/InvestigationProgress.js';
import { InvestigationNote } from '../models/InvestigationNote.js';
import { InvestigationFinding } from '../models/InvestigationFinding.js';
import { InvestigationReport } from '../models/InvestigationReport.js';
import {
  validateNotePayload,
  validateEvidenceMarkPayload,
  validateFindingsPayload,
} from '../validators/investigationValidators.js';
import { evaluateInvestigationFindings } from '../services/evaluationService.js';

export async function getDashboardStats(req, res) {
  try {
    const studentId = req.user.studentId;
    const [cases, progresses] = await Promise.all([
      InvestigationCase.find({}).sort({ caseId: 1 }).lean(),
      InvestigationProgress.find({ studentId }).lean(),
    ]);

    const progressMap = new Map(progresses.map((p) => [p.caseId, p]));
    const totalCases = cases.length;
    const activeInvestigations = progresses.filter((p) => p.status === 'in_progress').length;
    const completedList = progresses.filter((p) => p.status === 'completed');
    const completedInvestigations = completedList.length;
    const pendingCases = Math.max(0, totalCases - activeInvestigations - completedInvestigations);

    const passedCount = completedList.filter((p) => (p.score ?? 0) >= 60).length;
    const successRate =
      completedInvestigations > 0
        ? Math.round((passedCount / completedInvestigations) * 100)
        : 0;

    const avgScore =
      completedInvestigations > 0
        ? Math.round(
            completedList.reduce((acc, p) => acc + (p.score ?? 0), 0) /
              completedInvestigations
          )
        : 0;

    const recentInvestigations = progresses
      .sort((a, b) => new Date(b.lastActiveAt) - new Date(a.lastActiveAt))
      .slice(0, 5)
      .map((p) => {
        const c = cases.find((item) => item.caseId === p.caseId);
        return {
          caseId: p.caseId,
          title: c?.title || p.caseId,
          category: c?.category || 'Unknown',
          difficulty: c?.difficulty || 'Intermediate',
          severity: c?.severity || 'Medium',
          status: p.status,
          score: p.score,
          lastActiveAt: p.lastActiveAt,
          completedAt: p.completedAt,
        };
      });

    res.json({
      stats: {
        totalCases,
        activeInvestigations,
        completedInvestigations,
        pendingCases,
        successRate,
        avgScore,
        progressPercentage:
          totalCases > 0 ? Math.round((completedInvestigations / totalCases) * 100) : 0,
      },
      recentInvestigations,
      cases: cases.map((c) => {
        const p = progressMap.get(c.caseId);
        return {
          ...c,
          status: p?.status || 'pending',
          score: p?.score ?? null,
          finalVerdict: p?.finalVerdict ?? null,
          lastActiveAt: p?.lastActiveAt ?? null,
        };
      }),
    });
  } catch (err) {
    console.error('getDashboardStats error:', err);
    res.status(500).json({ error: 'Failed to load investigation dashboard.' });
  }
}

export async function getCaseDetails(req, res) {
  try {
    const { caseId } = req.params;
    const studentId = req.user.studentId;

    const caseDoc = await InvestigationCase.findOne({ caseId }).lean();
    if (!caseDoc) {
      return res.status(404).json({ error: 'Investigation case not found.' });
    }

    const [progress, finding, evidenceCount, logsCount] = await Promise.all([
      InvestigationProgress.findOne({ studentId, caseId }).lean(),
      InvestigationFinding.findOne({ studentId, caseId }).lean(),
      InvestigationEvidence.countDocuments({ caseId }),
      InvestigationLog.countDocuments({ caseId }),
    ]);

    res.json({
      case: {
        ...caseDoc,
        status: progress?.status || 'pending',
      },
      progress: progress || null,
      finding: progress?.status === 'completed' ? finding : null,
      counts: {
        evidence: evidenceCount,
        logs: logsCount,
      },
    });
  } catch (err) {
    console.error('getCaseDetails error:', err);
    res.status(500).json({ error: 'Failed to load case details.' });
  }
}

export async function startOrResumeCase(req, res) {
  try {
    const { caseId } = req.params;
    const studentId = req.user.studentId;

    const caseDoc = await InvestigationCase.findOne({ caseId }).lean();
    if (!caseDoc) {
      return res.status(404).json({ error: 'Investigation case not found.' });
    }

    let progress = await InvestigationProgress.findOne({ studentId, caseId });
    if (!progress) {
      progress = await InvestigationProgress.create({
        studentId,
        caseId,
        status: 'in_progress',
        startedAt: new Date(),
        lastActiveAt: new Date(),
      });
    } else {
      progress.lastActiveAt = new Date();
      if (progress.status === 'pending') {
        progress.status = 'in_progress';
      }
      await progress.save();
    }

    res.json({ progress });
  } catch (err) {
    console.error('startOrResumeCase error:', err);
    res.status(500).json({ error: 'Failed to start or resume investigation.' });
  }
}

export async function getEvidence(req, res) {
  try {
    const { caseId } = req.params;
    const studentId = req.user.studentId;

    const [evidenceList, progress] = await Promise.all([
      InvestigationEvidence.find({ caseId }).sort({ timestamp: 1 }).lean(),
      InvestigationProgress.findOne({ studentId, caseId }).lean(),
    ]);

    const marks = progress?.evidenceMarks || {};
    const bookmarks = new Set(progress?.bookmarkedEvidence || []);

    res.json({
      evidence: evidenceList.map((ev) => ({
        ...ev,
        studentMark: marks[ev.evidenceId] || 'unmarked',
        bookmarked: bookmarks.has(ev.evidenceId),
      })),
    });
  } catch (err) {
    console.error('getEvidence error:', err);
    res.status(500).json({ error: 'Failed to load evidence.' });
  }
}

export async function markEvidence(req, res) {
  try {
    const { caseId, evidenceId } = req.params;
    const studentId = req.user.studentId;

    const errors = validateEvidenceMarkPayload(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(' ') });
    }

    const progress = await InvestigationProgress.findOneAndUpdate(
      { studentId, caseId },
      { $setOnInsert: { status: 'in_progress', startedAt: new Date() } },
      { upsert: true, new: true }
    );

    if (req.body.mark) {
      if (req.body.mark === 'unmarked') {
        progress.evidenceMarks.delete(evidenceId);
      } else {
        progress.evidenceMarks.set(evidenceId, req.body.mark);
      }
    }

    if (typeof req.body.bookmarked === 'boolean') {
      const set = new Set(progress.bookmarkedEvidence);
      if (req.body.bookmarked) set.add(evidenceId);
      else set.delete(evidenceId);
      progress.bookmarkedEvidence = Array.from(set);
    }

    if (!progress.inspectedEvidenceIds.includes(evidenceId)) {
      progress.inspectedEvidenceIds.push(evidenceId);
    }
    progress.lastActiveAt = new Date();
    await progress.save();

    res.json({ progress });
  } catch (err) {
    console.error('markEvidence error:', err);
    res.status(500).json({ error: 'Failed to update evidence mark.' });
  }
}

export async function getLogs(req, res) {
  try {
    const { caseId } = req.params;
    const { keyword, severity, eventType, sourceIp } = req.query;

    const query = { caseId };
    if (severity && severity !== 'ALL') query.severity = severity;
    if (eventType && eventType !== 'ALL') query.eventType = eventType;
    if (sourceIp) query.sourceIp = { $regex: sourceIp, $options: 'i' };
    if (keyword) {
      query.$or = [
        { message: { $regex: keyword, $options: 'i' } },
        { rawLog: { $regex: keyword, $options: 'i' } },
        { username: { $regex: keyword, $options: 'i' } },
        { asset: { $regex: keyword, $options: 'i' } },
      ];
    }

    const [logs, allCaseLogs] = await Promise.all([
      InvestigationLog.find(query).sort({ timestamp: 1 }).lean(),
      InvestigationLog.find({ caseId }).lean(),
    ]);

    // Dynamic log analysis computed from actual dataset
    const failedLogins = allCaseLogs.filter((l) =>
      l.eventType.includes('FAILED')
    ).length;
    const ipCounts = {};
    for (const l of allCaseLogs) {
      if (l.sourceIp) {
        ipCounts[l.sourceIp] = (ipCounts[l.sourceIp] || 0) + 1;
      }
    }
    const repeatedIps = Object.entries(ipCounts)
      .filter(([, count]) => count >= 2)
      .map(([ip, count]) => ({ ip, count }));

    const anomalousCount = allCaseLogs.filter((l) => l.isAnomalous).length;
    const eventTypes = [...new Set(allCaseLogs.map((l) => l.eventType))];

    res.json({
      logs,
      analysis: {
        totalLogs: allCaseLogs.length,
        filteredCount: logs.length,
        failedLogins,
        anomalousCount,
        repeatedIps,
        eventTypes,
      },
    });
  } catch (err) {
    console.error('getLogs error:', err);
    res.status(500).json({ error: 'Failed to load security logs.' });
  }
}

export async function getIpIntel(req, res) {
  try {
    const { caseId } = req.params;
    const [intelList, logs] = await Promise.all([
      InvestigationIpIntel.find({ caseId }).lean(),
      InvestigationLog.find({ caseId }).sort({ timestamp: 1 }).lean(),
    ]);

    const enriched = intelList.map((intel) => ({
      ...intel,
      associatedEvents: logs.filter(
        (l) => l.sourceIp === intel.ipAddress || l.destinationIp === intel.ipAddress
      ),
    }));

    res.json({ ipIntel: enriched });
  } catch (err) {
    console.error('getIpIntel error:', err);
    res.status(500).json({ error: 'Failed to load IP intelligence.' });
  }
}

export async function getTimeline(req, res) {
  try {
    const { caseId } = req.params;
    const studentId = req.user.studentId;

    const [logs, evidence] = await Promise.all([
      InvestigationLog.find({ caseId }).sort({ timestamp: 1 }).lean(),
      InvestigationEvidence.find({ caseId }).sort({ timestamp: 1 }).lean(),
    ]);

    await InvestigationProgress.findOneAndUpdate(
      { studentId, caseId },
      { $set: { timelineReviewed: true, lastActiveAt: new Date() } },
      { upsert: true }
    );

    const events = [
      ...logs.map((l) => ({
        id: l.logId,
        kind: 'log',
        timestamp: l.timestamp,
        severity: l.severity,
        title: l.eventType,
        description: l.message,
        source: l.sourceIp || l.asset,
        isSuspicious: l.isAnomalous,
        relatedGroup: l.relatedEventGroup,
        raw: l.rawLog,
      })),
      ...evidence.map((e) => ({
        id: e.evidenceId,
        kind: 'evidence',
        timestamp: e.timestamp,
        severity: 'INFO',
        title: `${e.type}: ${e.title}`,
        description: e.summary,
        source: e.source,
        isSuspicious: false,
        relatedGroup: '',
        raw: JSON.stringify(e.rawData, null, 2),
      })),
    ].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    res.json({ timeline: events });
  } catch (err) {
    console.error('getTimeline error:', err);
    res.status(500).json({ error: 'Failed to load incident timeline.' });
  }
}

export async function getNotes(req, res) {
  try {
    const { caseId } = req.params;
    const studentId = req.user.studentId;
    const notes = await InvestigationNote.find({ studentId, caseId })
      .sort({ createdAt: -1 })
      .lean();
    res.json({ notes });
  } catch (err) {
    console.error('getNotes error:', err);
    res.status(500).json({ error: 'Failed to load notes.' });
  }
}

export async function createNote(req, res) {
  try {
    const { caseId } = req.params;
    const studentId = req.user.studentId;
    const errors = validateNotePayload(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(' ') });
    }

    const note = await InvestigationNote.create({
      studentId,
      caseId,
      title: req.body.title.trim(),
      content: req.body.content.trim(),
      noteType: req.body.noteType || 'observation',
      linkedEvidenceId: req.body.linkedEvidenceId || '',
    });

    res.status(201).json({ note });
  } catch (err) {
    console.error('createNote error:', err);
    res.status(500).json({ error: 'Failed to create note.' });
  }
}

export async function updateNote(req, res) {
  try {
    const { caseId, noteId } = req.params;
    const studentId = req.user.studentId;
    const errors = validateNotePayload(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(' ') });
    }

    const note = await InvestigationNote.findOneAndUpdate(
      { _id: noteId, studentId, caseId },
      {
        $set: {
          title: req.body.title.trim(),
          content: req.body.content.trim(),
          noteType: req.body.noteType || 'observation',
          linkedEvidenceId: req.body.linkedEvidenceId || '',
        },
      },
      { new: true }
    );

    if (!note) {
      return res.status(404).json({ error: 'Note not found.' });
    }

    res.json({ note });
  } catch (err) {
    console.error('updateNote error:', err);
    res.status(500).json({ error: 'Failed to update note.' });
  }
}

export async function deleteNote(req, res) {
  try {
    const { caseId, noteId } = req.params;
    const studentId = req.user.studentId;
    const deleted = await InvestigationNote.findOneAndDelete({
      _id: noteId,
      studentId,
      caseId,
    });
    if (!deleted) {
      return res.status(404).json({ error: 'Note not found.' });
    }
    res.json({ ok: true });
  } catch (err) {
    console.error('deleteNote error:', err);
    res.status(500).json({ error: 'Failed to delete note.' });
  }
}

export async function submitFindings(req, res) {
  try {
    const { caseId } = req.params;
    const studentId = req.user.studentId;

    const errors = validateFindingsPayload(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(' ') });
    }

    const existing = await InvestigationFinding.findOne({ studentId, caseId });
    if (existing) {
      return res.status(409).json({
        error: 'Findings have already been submitted for this case.',
      });
    }

    const caseDoc = await InvestigationCase.findOne({ caseId })
      .select('+answerKey')
      .lean();
    if (!caseDoc || !caseDoc.answerKey) {
      return res.status(404).json({ error: 'Investigation case not found.' });
    }

    const progress = await InvestigationProgress.findOne({ studentId, caseId });
    const evaluation = evaluateInvestigationFindings(
      req.body,
      caseDoc.answerKey,
      progress
    );

    const finding = await InvestigationFinding.create({
      studentId,
      caseId,
      summary: req.body.summary.trim(),
      iocs: req.body.iocs,
      supportingEvidenceIds: req.body.supportingEvidenceIds,
      attackClassification: req.body.attackClassification.trim(),
      rootCause: req.body.rootCause.trim(),
      impactAssessment: req.body.impactAssessment.trim(),
      recommendedMitigation: req.body.recommendedMitigation.trim(),
      finalVerdict: req.body.finalVerdict,
      evaluation,
    });

    await InvestigationProgress.findOneAndUpdate(
      { studentId, caseId },
      {
        $set: {
          status: 'completed',
          completedAt: new Date(),
          lastActiveAt: new Date(),
          score: evaluation.score,
          finalVerdict: req.body.finalVerdict,
        },
      },
      { upsert: true }
    );

    // Generate Investigation Report
    const [evidenceList, notes, logs] = await Promise.all([
      InvestigationEvidence.find({ caseId }).lean(),
      InvestigationNote.find({ studentId, caseId }).lean(),
      InvestigationLog.find({ caseId }).sort({ timestamp: 1 }).lean(),
    ]);

    const marks = progress?.evidenceMarks || new Map();
    const report = await InvestigationReport.create({
      reportId: `RPT-${caseId}-${Date.now()}`,
      studentId,
      caseId,
      caseInfo: {
        caseId: caseDoc.caseId,
        title: caseDoc.title,
        category: caseDoc.category,
        severity: caseDoc.severity,
        difficulty: caseDoc.difficulty,
        affectedAssets: caseDoc.affectedAssets,
        incidentTimestamp: caseDoc.incidentTimestamp,
      },
      incidentOverview: caseDoc.description,
      investigationSummary: req.body.summary.trim(),
      evidenceExamined: evidenceList.map((e) => ({
        evidenceId: e.evidenceId,
        title: e.title,
        type: e.type,
        mark: marks.get ? marks.get(e.evidenceId) || 'unmarked' : 'unmarked',
      })),
      observations: notes.map((n) => ({
        title: n.title,
        noteType: n.noteType,
        content: n.content,
        createdAt: n.createdAt,
      })),
      timeline: logs.map((l) => ({
        timestamp: l.timestamp,
        severity: l.severity,
        eventType: l.eventType,
        sourceIp: l.sourceIp,
        message: l.message,
      })),
      iocs: req.body.iocs,
      attackClassification: req.body.attackClassification.trim(),
      rootCause: req.body.rootCause.trim(),
      impactAssessment: req.body.impactAssessment.trim(),
      finalVerdict: req.body.finalVerdict,
      score: evaluation.score,
      recommendedMitigation: req.body.recommendedMitigation.trim(),
      completionDate: new Date(),
    });

    res.status(201).json({ finding, report });
  } catch (err) {
    console.error('submitFindings error:', err);
    res.status(500).json({ error: 'Failed to submit investigation findings.' });
  }
}

export async function getReport(req, res) {
  try {
    const { caseId } = req.params;
    const studentId = req.user.studentId;
    const report = await InvestigationReport.findOne({ studentId, caseId }).lean();
    if (!report) {
      return res.status(404).json({ error: 'Investigation report not found.' });
    }
    res.json({ report });
  } catch (err) {
    console.error('getReport error:', err);
    res.status(500).json({ error: 'Failed to load investigation report.' });
  }
}
