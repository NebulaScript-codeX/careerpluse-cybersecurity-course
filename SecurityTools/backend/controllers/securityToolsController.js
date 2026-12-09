import dns from 'node:dns/promises';
import { ToolActivity } from '../models/ToolActivity.js';

const DOMAIN_REGEX = /^(?!-)[A-Za-z0-9-]{1,63}(?<!-)(\.[A-Za-z0-9-]{1,63})+$/;
const ALLOWED_DNS_TYPES = ['A', 'AAAA', 'MX', 'NS', 'TXT', 'CNAME', 'SOA'];

export async function dnsLookup(req, res) {
  try {
    const domain = String(req.query.domain || '').trim().toLowerCase();
    const type = String(req.query.type || 'A').trim().toUpperCase();

    if (!DOMAIN_REGEX.test(domain)) {
      return res.status(400).json({ error: 'Invalid domain name format.' });
    }
    if (!ALLOWED_DNS_TYPES.includes(type)) {
      return res.status(400).json({ error: `Unsupported record type. Allowed: ${ALLOWED_DNS_TYPES.join(', ')}` });
    }

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('DNS lookup timed out')), 5000)
    );

    const records = await Promise.race([dns.resolve(domain, type), timeoutPromise]);
    res.json({ domain, type, records });
  } catch (err) {
    res.status(400).json({ error: err.message || 'DNS lookup failed.' });
  }
}

export async function getActivity(req, res) {
  try {
    const studentId = req.user.studentId;
    const doc = await ToolActivity.findOne({ studentId }).lean();
    res.json({
      favorites: doc?.favorites || [],
      recentTools: doc?.recentTools || [],
      completedExercises: doc?.completedExercises || [],
    });
  } catch (err) {
    console.error('getActivity error:', err);
    res.status(500).json({ error: 'Failed to load tool activity.' });
  }
}

export async function recordUsage(req, res) {
  try {
    const studentId = req.user.studentId;
    const { toolId, toolName } = req.body || {};
    if (!toolId) return res.status(400).json({ error: 'toolId is required.' });

    let doc = await ToolActivity.findOne({ studentId });
    if (!doc) doc = new ToolActivity({ studentId });

    doc.recentTools = [
      { toolId, toolName: toolName || toolId, usedAt: new Date() },
      ...doc.recentTools.filter((t) => t.toolId !== toolId),
    ].slice(0, 10);

    await doc.save();
    res.json({ recentTools: doc.recentTools });
  } catch (err) {
    console.error('recordUsage error:', err);
    res.status(500).json({ error: 'Failed to record tool usage.' });
  }
}

export async function toggleFavorite(req, res) {
  try {
    const studentId = req.user.studentId;
    const { toolId } = req.body || {};
    if (!toolId) return res.status(400).json({ error: 'toolId is required.' });

    let doc = await ToolActivity.findOne({ studentId });
    if (!doc) doc = new ToolActivity({ studentId });

    const exists = doc.favorites.includes(toolId);
    if (exists) {
      doc.favorites = doc.favorites.filter((id) => id !== toolId);
    } else {
      doc.favorites.push(toolId);
    }
    await doc.save();
    res.json({ favorites: doc.favorites });
  } catch (err) {
    console.error('toggleFavorite error:', err);
    res.status(500).json({ error: 'Failed to update favorite.' });
  }
}

export async function completeExercise(req, res) {
  try {
    const studentId = req.user.studentId;
    const { exerciseId } = req.params;
    const doc = await ToolActivity.findOneAndUpdate(
      { studentId },
      { $addToSet: { completedExercises: exerciseId } },
      { upsert: true, new: true }
    );
    res.json({ completedExercises: doc.completedExercises });
  } catch (err) {
    console.error('completeExercise error:', err);
    res.status(500).json({ error: 'Failed to save exercise completion.' });
  }
}
