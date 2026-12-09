import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit3, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { investigationApi } from '../services/investigationApi.js';

export default function InvestigationNotesPanel({ caseId, evidence = [] }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [noteType, setNoteType] = useState('observation');
  const [linkedEvidenceId, setLinkedEvidenceId] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const loadNotes = async () => {
    try {
      const data = await investigationApi.getNotes(caseId);
      setNotes(data.notes || []);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to load notes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [caseId]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await investigationApi.createNote(caseId, {
        title,
        content,
        noteType,
        linkedEvidenceId,
      });
      setTitle('');
      setContent('');
      setLinkedEvidenceId('');
      toast.success('Note saved to database');
      loadNotes();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save note');
    }
  };

  const handleUpdate = async (noteId, currentType, currentEv) => {
    try {
      await investigationApi.updateNote(caseId, noteId, {
        title: editTitle,
        content: editContent,
        noteType: currentType,
        linkedEvidenceId: currentEv,
      });
      setEditingId(null);
      toast.success('Note updated');
      loadNotes();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update note');
    }
  };

  const handleDelete = async (noteId) => {
    try {
      await investigationApi.deleteNote(caseId, noteId);
      toast.success('Note deleted');
      loadNotes();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to delete note');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Create Note Form */}
      <form
        onSubmit={handleCreate}
        style={{
          padding: '1.15rem',
          borderRadius: '12px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
        }}
      >
        <h3 style={{ fontSize: '0.98rem', fontWeight: 700 }}>Add Investigation Note / Hypothesis</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title..."
            required
            style={{
              flex: '1 1 220px',
              padding: '0.55rem 0.75rem',
              borderRadius: '8px',
              background: '#0b1120',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontSize: '0.86rem',
            }}
          />
          <select
            value={noteType}
            onChange={(e) => setNoteType(e.target.value)}
            style={{
              padding: '0.55rem 0.75rem',
              borderRadius: '8px',
              background: '#0b1120',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontSize: '0.86rem',
            }}
          >
            <option value="observation">Observation</option>
            <option value="hypothesis">Hypothesis</option>
            <option value="finding">Finding</option>
            <option value="general">General</option>
          </select>
          <select
            value={linkedEvidenceId}
            onChange={(e) => setLinkedEvidenceId(e.target.value)}
            style={{
              padding: '0.55rem 0.75rem',
              borderRadius: '8px',
              background: '#0b1120',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontSize: '0.86rem',
            }}
          >
            <option value="">Link Evidence (Optional)</option>
            {evidence.map((ev) => (
              <option key={ev.evidenceId} value={ev.evidenceId}>
                {ev.evidenceId} - {ev.title}
              </option>
            ))}
          </select>
        </div>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Document your analysis, indicators, or hypothesis..."
          rows={3}
          required
          style={{
            width: '100%',
            padding: '0.6rem 0.75rem',
            borderRadius: '8px',
            background: '#0b1120',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
            fontSize: '0.86rem',
            resize: 'vertical',
          }}
        />

        <div>
          <button type="submit" className="btn landing-cta-amber" style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}>
            <Plus size={15} /> Save Note
          </button>
        </div>
      </form>

      {/* Notes List */}
      {loading ? (
        <div style={{ color: 'var(--text-secondary)' }}>Loading notes...</div>
      ) : notes.length === 0 ? (
        <div style={{ padding: '1.5rem', background: 'var(--bg-card)', borderRadius: '10px', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          No notes recorded yet. Add your first observation above.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {notes.map((n) => (
            <div
              key={n._id}
              style={{
                padding: '1rem',
                borderRadius: '10px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {editingId === n._id ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    style={{ padding: '0.45rem 0.65rem', borderRadius: '6px', background: '#0b1120', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    rows={3}
                    style={{ padding: '0.45rem 0.65rem', borderRadius: '6px', background: '#0b1120', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button type="button" onClick={() => handleUpdate(n._id, n.noteType, n.linkedEvidenceId)} className="btn landing-cta-amber" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>
                      <Save size={13} /> Save
                    </button>
                    <button type="button" onClick={() => setEditingId(null)} className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>
                      <X size={13} /> Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ padding: '0.12rem 0.45rem', borderRadius: '5px', background: 'rgba(56, 189, 248, 0.12)', color: '#38bdf8', fontSize: '0.72rem', textTransform: 'uppercase', fontWeight: 700 }}>
                        {n.noteType}
                      </span>
                      {n.linkedEvidenceId && (
                        <span style={{ fontSize: '0.74rem', color: '#f59e0b', fontFamily: 'monospace' }}>
                          [{n.linkedEvidenceId}]
                        </span>
                      )}
                      <strong style={{ fontSize: '0.94rem' }}>{n.title}</strong>
                    </div>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(n._id);
                          setEditTitle(n.title);
                          setEditContent(n.content);
                        }}
                        className="btn btn-secondary"
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                      >
                        <Edit3 size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(n._id)}
                        className="btn btn-secondary"
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', color: '#ef4444' }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap' }}>{n.content}</p>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
