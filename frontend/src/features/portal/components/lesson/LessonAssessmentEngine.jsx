import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  Loader2,
  AlertCircle,
  Lock,
  Trophy,
  Clock,
  Shuffle,
  ArrowRight,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { studentApi } from '../../../../lib/api/studentApi.js';
import { useAuthStore } from '../../../../store/authStore.js';

function formatDateTime(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return String(iso);
  }
}

export default function LessonAssessmentEngine({
  lessonId,
  isCompleted,
  isPrerequisiteLocked = false,
  prerequisiteLabel = '',
  onPassed,
  onContinueNext,
}) {
  const [loading, setLoading] = useState(true);
  const [assessment, setAssessment] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [startingRetest, setStartingRetest] = useState(false);
  const [result, setResult] = useState(null);
  const [latestAttempt, setLatestAttempt] = useState(null);
  const [bestAttempt, setBestAttempt] = useState(null);
  const [viewMode, setViewMode] = useState('take'); // 'take' | 'saved' | 'retest'
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    if (isPrerequisiteLocked) {
      setLoading(false);
      setAssessment(null);
      setError('');
      return () => {
        active = false;
      };
    }
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await studentApi.getLessonAssessment(lessonId);
        if (!active) return;
        setAssessment(data.assessment);
        setLatestAttempt(data.latestAttempt || null);
        setBestAttempt(data.bestAttempt || null);

        if (
          (data.lessonState?.status === 'completed' || isCompleted) &&
          data.latestAttempt
        ) {
          setAnswers(data.latestAttempt.answers || {});
          setResult({
            ...data.latestAttempt,
            bestScore: data.bestAttempt?.scorePercent ?? data.lessonState?.bestScore,
            latestScore: data.latestAttempt.scorePercent,
          });
          setViewMode('saved');
        } else {
          setAnswers({});
          setResult(null);
          setViewMode('take');
        }
      } catch (err) {
        if (!active) return;
        setError(err?.response?.data?.error || 'Failed to load assessment.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [lessonId, isPrerequisiteLocked]);

  const setAnswer = (qId, value) => {
    setAnswers((prev) => ({ ...prev, [qId]: value }));
  };

  const toggleMultiSelect = (qId, optionId) => {
    setAnswers((prev) => {
      const curr = Array.isArray(prev[qId]) ? prev[qId] : [];
      const exists = curr.includes(optionId);
      return {
        ...prev,
        [qId]: exists ? curr.filter((x) => x !== optionId) : [...curr, optionId],
      };
    });
  };

  const setMatchPair = (qId, pairId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: { ...(prev[qId] || {}), [pairId]: value },
    }));
  };

  const setTrueFalseReason = (qId, field, value) => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: { ...(prev[qId] || {}), [field]: value },
    }));
  };

  const handleStartRetest = async () => {
    setStartingRetest(true);
    setError('');
    try {
      const data = await studentApi.getLessonAssessment(lessonId, { retest: true });
      setAssessment(data.assessment);
      setAnswers({});
      setResult(null);
      setError('');
      setViewMode('retest');
      toast.success('Fresh retest started with shuffled questions and options.');
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to start retest.');
    } finally {
      setStartingRetest(false);
    }
  };

  const handleCancelRetest = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await studentApi.getLessonAssessment(lessonId);
      setAssessment(data.assessment);
      if (data.latestAttempt) {
        setAnswers(data.latestAttempt.answers || {});
        setResult({
          ...data.latestAttempt,
          bestScore: data.bestAttempt?.scorePercent ?? data.lessonState?.bestScore,
          latestScore: data.latestAttempt.scorePercent,
        });
        setViewMode('saved');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (viewMode === 'saved') return;

    setSubmitting(true);
    setError('');
    let data = null;
    try {
      data = await studentApi.submitLessonQuiz({
        lessonId,
        answers,
        isRetest: viewMode === 'retest',
      });
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        err?.message ||
        'Failed to submit assessment.';
      setError(msg);
      toast.error(msg);
      setSubmitting(false);
      return;
    }

    try {
      setError('');
      setResult(data);
      const prevBestScore = bestAttempt?.scorePercent ?? 0;
      if (data.latestAttempt) setLatestAttempt(data.latestAttempt);
      if (data.bestAttempt) setBestAttempt(data.bestAttempt);

      if (data.passed || data.isFirstCompletion) {
        useAuthStore.getState().refreshEnrollment('cybersecurity');
      }

      if (viewMode === 'retest') {
        setViewMode('saved');
        const improved =
          data.bestScore === data.scorePercent &&
          data.attemptNumber > 1 &&
          data.scorePercent > prevBestScore;
        if (improved) {
          toast.success(
            `New Personal Best! ${data.scorePercent}% (Attempt #${data.attemptNumber})`
          );
        } else {
          toast.success(
            `Retest saved: ${data.scorePercent}% · Best remains ${data.bestScore}%`
          );
        }
        if (onPassed) onPassed(data);
      } else if (data.passed) {
        setViewMode('saved');
        toast.success(`Assessment passed (${data.scorePercent}%)!`);
        if (onPassed) onPassed(data);
      } else {
        toast.error(
          `Score ${data.scorePercent}% — minimum ${data.passPercent}% required to pass.`
        );
      }
    } catch (callbackErr) {
      console.error('Post-submit UI update error:', callbackErr);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetryFailed = () => {
    setResult(null);
    setError('');
  };

  if (loading) {
    return (
      <div
        className="cp-card"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          padding: '2rem',
          fontSize: '0.85rem',
          color: '#94a3b8',
        }}
      >
        <Loader2 size={16} />
        Loading graded assessment...
      </div>
    );
  }

  if (isPrerequisiteLocked) {
    return (
      <div className="cp-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Lock size={18} color="#f59e0b" />
          <span className="cp-eyebrow" style={{ color: '#f59e0b' }}>
            Assessment Locked · Prerequisite Required
          </span>
        </div>
        <h3 className="cp-h3">
          Pass {prerequisiteLabel || 'the previous lesson'} (≥ 60%) to Unlock This Exam
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #cbd5e1)', lineHeight: 1.6 }}>
          You can read all lesson topics, diagrams, and labs freely. However, the graded assessment (60% passing threshold) unlocks automatically once you pass {prerequisiteLabel || 'the prerequisite lesson'}.
        </p>
        <div>
          <button type="button" disabled className="cp-btn-primary" style={{ opacity: 0.5, cursor: 'not-allowed' }}>
            <Lock size={14} />
            Start Assessment (Locked)
          </button>
        </div>
      </div>
    );
  }

  if (!assessment) {
    return (
      <div className="cp-callout-rose" style={{ fontSize: '0.85rem', color: '#fecdd3' }}>
        {error || 'Assessment unavailable.'}
      </div>
    );
  }

  const isSavedView = viewMode === 'saved' && Boolean(latestAttempt);
  const activeResult = isSavedView ? latestAttempt : result;
  const resultMap = new Map((activeResult?.results || []).map((r) => [r.questionId, r]));
  const bestScorePct = bestAttempt?.scorePercent ?? result?.bestScore ?? latestAttempt?.scorePercent;
  const latestScorePct = latestAttempt?.scorePercent ?? result?.scorePercent;

  return (
    <form
      onSubmit={handleSubmit}
      className="cp-card"
      style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
          paddingBottom: '0.9rem',
        }}
      >
        <div>
          <p className="cp-eyebrow">
            {viewMode === 'retest'
              ? 'Optional Retest Mode · Shuffled Questions & Options'
              : isSavedView
                ? 'Saved Assessment Result · Lesson Completed'
                : `Graded Checkpoint · +${assessment.xpReward} XP`}
          </p>
          <h3 className="cp-h3" style={{ marginTop: 3 }}>
            {assessment.title}
          </h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className="cp-badge">{assessment.totalPoints} pts total</span>
          <span className="cp-badge cp-badge--blue">Pass: {assessment.passPercent}%</span>
          {viewMode === 'retest' && (
            <span className="cp-badge cp-badge--orange">
              <Shuffle size={12} />
              Shuffled
            </span>
          )}
        </div>
      </div>

      {/* Saved Result Summary Banner */}
      {isSavedView && latestAttempt && (
        <div className="cp-callout-emerald" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Award size={26} color="#34d399" />
              <div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary, #ffffff)' }}>
                  Assessment Completed · Attempt #{latestAttempt.attemptNumber}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.75rem',
                    color: 'var(--text-secondary, #cbd5e1)',
                    marginTop: 2,
                  }}
                >
                  <Clock size={13} />
                  <span>Last submitted: {formatDateTime(latestAttempt.submittedAt)}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={handleStartRetest}
                disabled={startingRetest}
                className="cp-btn-secondary"
              >
                <RotateCcw size={14} />
                {startingRetest ? 'Preparing Retest...' : 'Retest to Improve Score'}
              </button>
              {onContinueNext && (
                <button
                  type="button"
                  onClick={onContinueNext}
                  className="cp-btn-primary"
                >
                  <span>Continue to Next Lesson</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>

          <div className="cp-grid-3">
            <div className="cp-subcard">
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Latest Attempt Score</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary, #ffffff)', marginTop: 2 }}>
                {latestScorePct}%{' '}
                <span style={{ fontSize: '0.76rem', fontWeight: 500, color: '#94a3b8' }}>
                  ({latestAttempt.earnedPoints}/{latestAttempt.totalPoints} pts)
                </span>
              </div>
            </div>
            <div className="cp-subcard">
              <div style={{ fontSize: '0.7rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Trophy size={12} color="#fbbf24" />
                <span>Best Score</span>
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fbbf24', marginTop: 2 }}>
                {bestScorePct}%
              </div>
            </div>
            <div className="cp-subcard">
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Questions Correct</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#34d399', marginTop: 2 }}>
                {latestAttempt.correctCount} / {latestAttempt.totalQuestions}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Failed First-Attempt Banner */}
      {!isSavedView && result && !result.passed && (
        <div
          className="cp-callout-rose"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <AlertCircle size={24} color="#fb7185" />
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff' }}>
                Score: {result.earnedPoints}/{result.totalPoints} pts ({result.scorePercent}%) —
                Below {result.passPercent}%
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary, #cbd5e1)', marginTop: 2 }}>
                Review the explanations below and retry to pass and unlock the next lesson.
              </div>
            </div>
          </div>

          <button type="button" onClick={handleRetryFailed} className="cp-btn-secondary">
            <RotateCcw size={14} />
            Retry Assessment
          </button>
        </div>
      )}

      {error && (
        <div className="cp-callout-rose" style={{ fontSize: '0.8rem', color: '#fecdd3' }}>
          {error}
        </div>
      )}

      {/* Questions List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        {assessment.questions.map((q, index) => {
          const qRes = resultMap.get(q.id);
          const locked = isSavedView;

          return (
            <div key={q.id} className="cp-subcard">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  marginBottom: '0.7rem',
                }}
              >
                <p
                  style={{
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    color: 'var(--text-primary, #ffffff)',
                    lineHeight: 1.5,
                  }}
                >
                  <span style={{ fontFamily: 'monospace', color: '#22d3ee', marginRight: 6 }}>
                    Q{index + 1}.
                  </span>
                  {q.prompt}
                </p>
                <span className="cp-badge" style={{ flexShrink: 0, fontFamily: 'monospace' }}>
                  {q.points} pts
                </span>
              </div>

              {q.diagramSvg && (
                <div
                  style={{
                    marginBottom: '0.85rem',
                    padding: '0.75rem',
                    borderRadius: 8,
                    border: '1px solid rgba(56, 189, 248, 0.16)',
                    background: 'var(--bg-secondary, #0d1322)',
                  }}
                  dangerouslySetInnerHTML={{ __html: q.diagramSvg }}
                />
              )}

              {q.logSnippet && (
                <pre
                  className="cp-code-pre"
                  style={{
                    marginBottom: '0.75rem',
                    borderRadius: 8,
                    border: '1px solid rgba(148,163,184,0.16)',
                    background: 'var(--bg-primary, #070b14)',
                  }}
                >
                  <code>{q.logSnippet}</code>
                </pre>
              )}

              {q.type === 'order' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: 2 }}>
                    Arrange in order from Step 1 (top) to Step {q.items.length} (bottom):
                  </p>
                  {(() => {
                    const currentOrder =
                      Array.isArray(answers[q.id]) && answers[q.id].length === q.items.length
                        ? answers[q.id]
                        : q.items.map((it) => it.id);
                    const itemMap = new Map(q.items.map((it) => [it.id, it]));
                    const moveItem = (idx, dir) => {
                      const next = [...currentOrder];
                      const targetIdx = idx + dir;
                      if (targetIdx < 0 || targetIdx >= next.length) return;
                      [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
                      setAnswer(q.id, next);
                    };

                    return currentOrder.map((itemId, idx) => {
                      const item = itemMap.get(itemId);
                      if (!item) return null;
                      return (
                        <div
                          key={itemId}
                          className="cp-option-btn"
                          style={{
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <span
                              className="cp-badge cp-badge--blue"
                              style={{ fontFamily: 'monospace', minWidth: 28, justifyContent: 'center' }}
                            >
                              {idx + 1}
                            </span>
                            <span>{item.label}</span>
                          </div>
                          {!locked && (
                            <div style={{ display: 'flex', gap: '0.3rem', flexShrink: 0 }}>
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => moveItem(idx, -1)}
                                className="cp-btn-secondary"
                                style={{ padding: '0.25rem 0.5rem', fontSize: '0.72rem' }}
                              >
                                ↑
                              </button>
                              <button
                                type="button"
                                disabled={idx === currentOrder.length - 1}
                                onClick={() => moveItem(idx, 1)}
                                className="cp-btn-secondary"
                                style={{ padding: '0.25rem 0.5rem', fontSize: '0.72rem' }}
                              >
                                ↓
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    });
                  })()}
                </div>
              )}

              {q.type === 'numeric' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <input
                    type="number"
                    step="any"
                    value={answers[q.id] ?? ''}
                    onChange={(e) => setAnswer(q.id, e.target.value)}
                    disabled={locked}
                    placeholder={q.placeholder || 'Enter numeric value...'}
                    style={{
                      width: '240px',
                      maxWidth: '100%',
                      padding: '0.6rem 0.8rem',
                      borderRadius: 8,
                      border: '1px solid rgba(148, 163, 184, 0.25)',
                      background: 'var(--bg-card, #11192c)',
                      color: 'var(--text-primary, #f1f5f9)',
                      fontSize: '0.86rem',
                      fontFamily: 'monospace',
                    }}
                  />
                  {q.unit && (
                    <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontFamily: 'monospace' }}>
                      {q.unit}
                    </span>
                  )}
                </div>
              )}

              {(q.type === 'mcq' || q.type === 'log_analysis') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {q.options.map((opt) => (
                    <label
                      key={opt.id}
                      className={`cp-option-btn ${answers[q.id] === opt.id ? 'cp-option-btn--selected' : ''
                        }`}
                      style={{ cursor: locked ? 'default' : 'pointer' }}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={opt.id}
                        checked={answers[q.id] === opt.id}
                        onChange={() => setAnswer(q.id, opt.id)}
                        disabled={locked}
                        style={{ marginTop: 3 }}
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              )}

              {q.type === 'multi_select' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {q.options.map((opt) => {
                    const selected =
                      Array.isArray(answers[q.id]) && answers[q.id].includes(opt.id);
                    return (
                      <label
                        key={opt.id}
                        className={`cp-option-btn ${selected ? 'cp-option-btn--selected' : ''
                          }`}
                        style={{ cursor: locked ? 'default' : 'pointer' }}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggleMultiSelect(q.id, opt.id)}
                          disabled={locked}
                          style={{ marginTop: 3 }}
                        />
                        <span>{opt.label}</span>
                      </label>
                    );
                  })}
                </div>
              )}

              {q.type === 'match' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {q.pairs.map((pair) => (
                    <div
                      key={pair.id}
                      className="cp-grid-2"
                      style={{
                        alignItems: 'center',
                        padding: '0.6rem 0.75rem',
                        borderRadius: 8,
                        border: '1px solid rgba(148, 163, 184, 0.14)',
                        background: 'var(--bg-card, #11192c)',
                      }}
                    >
                      <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary, #e2e8f0)' }}>
                        {pair.left}
                      </span>
                      <select
                        value={answers[q.id]?.[pair.id] || ''}
                        onChange={(e) => setMatchPair(q.id, pair.id, e.target.value)}
                        disabled={locked}
                        style={{
                          width: '100%',
                          padding: '0.45rem 0.6rem',
                          borderRadius: 6,
                          border: '1px solid rgba(148, 163, 184, 0.25)',
                          background: 'var(--bg-primary, #070b14)',
                          color: 'var(--text-primary, #e2e8f0)',
                          fontSize: '0.76rem',
                        }}
                      >
                        <option value="">Select responsibility...</option>
                        {q.rightOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              )}

              {q.type === 'true_false_reason' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <div style={{ display: 'flex', gap: '0.6rem' }}>
                    {(q.statementOptions || [
                      { id: true, label: 'True' },
                      { id: false, label: 'False' },
                    ]).map((stmt) => (
                      <button
                        key={stmt.id}
                        type="button"
                        disabled={locked}
                        onClick={() => setTrueFalseReason(q.id, 'statement', stmt.id)}
                        className={`cp-option-btn ${answers[q.id]?.statement === stmt.id
                          ? 'cp-option-btn--selected'
                          : ''
                          }`}
                        style={{ justifyContent: 'center', fontWeight: 700 }}
                      >
                        {stmt.label}
                      </button>
                    ))}
                  </div>
                  <p style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                    Select the supporting justification:
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {q.reasonOptions.map((r) => (
                      <label
                        key={r.id}
                        className={`cp-option-btn ${answers[q.id]?.reason === r.id ? 'cp-option-btn--selected' : ''
                          }`}
                        style={{ cursor: locked ? 'default' : 'pointer' }}
                      >
                        <input
                          type="radio"
                          name={`${q.id}-reason`}
                          checked={answers[q.id]?.reason === r.id}
                          onChange={() => setTrueFalseReason(q.id, 'reason', r.id)}
                          disabled={locked}
                          style={{ marginTop: 3 }}
                        />
                        <span>{r.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {q.type === 'short_answer' && (
                <div>
                  <textarea
                    rows={4}
                    value={answers[q.id] || ''}
                    onChange={(e) => setAnswer(q.id, e.target.value)}
                    disabled={locked}
                    placeholder={q.placeholder}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: 8,
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      background: 'var(--bg-card, #11192c)',
                      color: 'var(--text-primary, #f1f5f9)',
                      fontSize: '0.8rem',
                      fontFamily: 'inherit',
                    }}
                  />
                  <div
                    style={{
                      textAlign: 'right',
                      fontSize: '0.72rem',
                      color: '#64748b',
                      marginTop: 4,
                    }}
                  >
                    {(answers[q.id] || '').trim().length} characters (min {q.minLength || 40})
                  </div>
                </div>
              )}

              {qRes && (
                <div
                  style={{
                    marginTop: '0.7rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                    padding: '0.65rem 0.8rem',
                    borderRadius: 8,
                    fontSize: '0.76rem',
                    border: qRes.isCorrect
                      ? '1px solid rgba(16, 185, 129, 0.4)'
                      : '1px solid rgba(245, 158, 11, 0.4)',
                    background: qRes.isCorrect
                      ? 'rgba(16, 185, 129, 0.1)'
                      : 'rgba(245, 158, 11, 0.1)',
                    color: qRes.isCorrect ? '#a7f3d0' : '#fde68a',
                  }}
                >
                  {qRes.isCorrect ? (
                    <CheckCircle2
                      size={15}
                      color="#34d399"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                  ) : (
                    <XCircle
                      size={15}
                      color="#fb7185"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                  )}
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      {qRes.pointsAwarded} / {qRes.maxPoints} pts
                    </div>
                    <p style={{ marginTop: 2 }}>{qRes.explanation}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!isSavedView && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          {viewMode === 'retest' ? (
            <button
              type="button"
              onClick={handleCancelRetest}
              className="cp-btn-secondary"
            >
              Back to Saved Result
            </button>
          ) : (
            <span />
          )}
          <button type="submit" disabled={submitting} className="cp-btn-primary">
            {submitting && <Loader2 size={15} />}
            {viewMode === 'retest' ? 'Submit Retest' : 'Submit Assessment'}
          </button>
        </div>
      )}
    </form>
  );
}
