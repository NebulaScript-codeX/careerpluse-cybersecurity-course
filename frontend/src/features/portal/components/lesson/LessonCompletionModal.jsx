import React, { useEffect, useState } from 'react';
import Confetti from 'react-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Zap,
  ArrowRight,
  X,
  Trophy,
  Sparkles,
  CheckCircle2,
  Shield,
  FileCheck2,
} from 'lucide-react';

function useWindowSize() {
  const [size, setSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  useEffect(() => {
    const onResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return size;
}

export default function LessonCompletionModal({
  open,
  lessonTitle,
  moduleId,
  xpEarned = 150,
  totalXp = 0,
  currentLevel = 'Cyber Initiate',
  scorePercent = null,
  earnedPoints = null,
  totalPoints = null,
  alreadyCompleted = false,
  nextLesson = null,
  nextModule = null,
  isFinalModule = false,
  onNextLesson,
  onNextModule,
  onCourseComplete,
  onViewResult,
  onClose,
}) {
  const { width, height } = useWindowSize();
  const [displayXpEarned, setDisplayXpEarned] = useState(0);
  const [displayTotalXp, setDisplayTotalXp] = useState(Math.max(0, totalXp - xpEarned));

  useEffect(() => {
    if (!open) return;

    const startTotal = Math.max(0, totalXp - xpEarned);
    setDisplayXpEarned(0);
    setDisplayTotalXp(startTotal);

    const duration = 850;
    const startTime = performance.now();
    let rafId = null;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayXpEarned(Math.round(xpEarned * eased));
      setDisplayTotalXp(Math.round(startTotal + xpEarned * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [open, xpEarned, totalXp]);

  if (!open) return null;

  const continueHandler = isFinalModule
    ? onCourseComplete
    : nextLesson && onNextLesson
    ? onNextLesson
    : nextModule && onNextModule
    ? onNextModule
    : onClose;

  const continueLabel = isFinalModule
    ? 'View Course Completion →'
    : nextLesson
    ? 'Continue to Next Lesson →'
    : nextModule
    ? `Continue to Module ${String(nextModule.moduleNumber).padStart(2, '0')} →`
    : 'Continue →';

  return (
    <AnimatePresence>
      <div className="cp-modal-backdrop" role="dialog" aria-modal="true">
        <div
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 70,
          }}
        >
          <Confetti
            width={width}
            height={height}
            recycle={false}
            numberOfPieces={340}
            gravity={0.22}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 10 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="cp-modal-card"
          style={{ maxWidth: 490, zIndex: 75 }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cp-icon-btn"
            style={{ position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <X size={16} />
          </button>

          <motion.div
            initial={{ scale: 0.6, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 16, delay: 0.08 }}
            style={{
              margin: '0 auto 1rem',
              width: 64,
              height: 64,
              borderRadius: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: isFinalModule
                ? '1px solid rgba(245, 158, 11, 0.55)'
                : '1px solid rgba(16, 185, 129, 0.45)',
              background: isFinalModule
                ? 'rgba(245, 158, 11, 0.16)'
                : 'rgba(16, 185, 129, 0.14)',
              color: isFinalModule ? '#fbbf24' : '#34d399',
              boxShadow: isFinalModule
                ? '0 0 28px rgba(245, 158, 11, 0.25)'
                : '0 0 28px rgba(16, 185, 129, 0.22)',
            }}
          >
            {isFinalModule ? <Trophy size={32} /> : <Award size={32} />}
          </motion.div>

          <p
            className="cp-eyebrow"
            style={{ color: isFinalModule ? '#fbbf24' : '#34d399' }}
          >
            {isFinalModule
              ? 'Course Completed · All 24 Modules Mastered!'
              : `Module ${moduleId} · Assessment Passed`}
          </p>

          <h3 className="cp-h3" style={{ marginTop: '0.35rem', fontSize: '1.35rem' }}>
            {isFinalModule ? 'Course Completed!' : 'Lesson Completed!'}
          </h3>

          <p style={{ marginTop: '0.25rem', fontSize: '0.84rem', color: '#94a3b8' }}>
            {lessonTitle}
          </p>

          {scorePercent !== null && (
            <div style={{ marginTop: '0.65rem' }}>
              <span className="cp-badge cp-badge--emerald">
                <CheckCircle2 size={13} />
                Score:{' '}
                {earnedPoints !== null && totalPoints !== null
                  ? `${earnedPoints}/${totalPoints} pts (${scorePercent}%)`
                  : `${scorePercent}%`}
              </span>
            </div>
          )}

          <p
            style={{
              marginTop: '0.7rem',
              fontSize: '0.82rem',
              color: 'var(--text-secondary, #cbd5e1)',
              lineHeight: 1.55,
            }}
          >
            {isFinalModule
              ? 'Outstanding work! You have completed the final module and mastered the entire Cybersecurity curriculum.'
              : alreadyCompleted
              ? 'Great review! Your new attempt has been saved. (Lesson XP was already awarded on first completion.)'
              : 'Congratulations! You mastered the core concepts, passed the checkpoint, and unlocked the next step in your journey.'}
          </p>

          {/* Animated XP & Level Stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="cp-grid-3"
            style={{ marginTop: '1.2rem' }}
          >
            <motion.div
              animate={xpEarned > 0 ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="cp-subcard"
              style={{
                borderColor:
                  xpEarned > 0
                    ? 'rgba(245, 158, 11, 0.45)'
                    : 'rgba(148, 163, 184, 0.14)',
                background:
                  xpEarned > 0 ? 'rgba(245, 158, 11, 0.08)' : undefined,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <Zap size={16} color="#fb923c" />
                {xpEarned > 0 && <Sparkles size={13} color="#fbbf24" />}
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontSize: '1.08rem',
                  fontWeight: 800,
                  color: xpEarned > 0 ? '#fbbf24' : '#94a3b8',
                }}
              >
                +{displayXpEarned} XP
              </div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                {alreadyCompleted ? 'Already Awarded' : 'XP Earned'}
              </div>
            </motion.div>

            <div className="cp-subcard">
              <Award size={16} color="#22d3ee" style={{ margin: '0 auto' }} />
              <div
                style={{
                  marginTop: 4,
                  fontSize: '1.08rem',
                  fontWeight: 800,
                  color: 'var(--text-primary, #ffffff)',
                }}
              >
                {displayTotalXp}
              </div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Total XP</div>
            </div>

            <div className="cp-subcard">
              <Shield size={16} color="#34d399" style={{ margin: '0 auto' }} />
              <div
                style={{
                  marginTop: 4,
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: 'var(--text-primary, #ffffff)',
                  lineHeight: 1.3,
                }}
              >
                {currentLevel}
              </div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Current Level</div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <div
            style={{
              marginTop: '1.35rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
            }}
          >
            <button
              type="button"
              onClick={continueHandler}
              className="cp-btn-primary"
              style={{ width: '100%', padding: '0.74rem 1rem' }}
            >
              <span>{continueLabel}</span>
            </button>

            <button
              type="button"
              onClick={onViewResult || onClose}
              className="cp-btn-secondary"
              style={{ width: '100%', padding: '0.64rem 1rem' }}
            >
              <FileCheck2 size={15} />
              <span>View Assessment Result</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
