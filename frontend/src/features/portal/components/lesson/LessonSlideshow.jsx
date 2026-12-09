import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Shield,
  Layers,
  Globe,
  AlertTriangle,
  Cpu,
  Target,
  ArrowRight,
} from 'lucide-react';

const M01_L1_SLIDES = [
  {
    id: 1,
    eyebrow: 'Slide 1 of 6 · Welcome',
    title: 'What Is Cybersecurity Really About?',
    subtitle: 'Why modern digital & physical infrastructure depends on trust boundaries.',
    badge: 'CIA Triad + Resilience',
    icon: Shield,
    narration:
      'Every bank transfer, hospital monitor, cloud container, and industrial controller runs on software built to work under normal conditions. Cybersecurity begins the moment an adversary tests what happens under hostile conditions.',
    keyPoints: [
      'Protects Confidentiality, Integrity, and Availability (CIA)',
      'Blends networking, OS internals, software architecture & risk',
      'Security is an engineering habit, not a single product',
    ],
  },
  {
    id: 2,
    eyebrow: 'Slide 2 of 6 · Governance & Frameworks',
    title: 'NIST CSF 2.0: Six Functions, One Lifecycle',
    subtitle: 'Moving from ad-hoc firefighting to structured defensive engineering.',
    badge: 'NIST CSF 2.0',
    icon: Layers,
    narration:
      'NIST CSF 2.0 places Govern at the center of Identify, Protect, Detect, Respond, and Recover—ensuring executive risk strategy, third-party vendor oversight, and technical controls work together.',
    keyPoints: [
      'Govern aligns policy, risk appetite & vendor oversight',
      'Identify & Protect shrink attack surfaces before impact',
      'Detect, Respond & Recover limit blast radius and downtime',
    ],
  },
  {
    id: 3,
    eyebrow: 'Slide 3 of 6 · Scope & Domains',
    title: 'Enterprise IT, Cloud & OT/ICS Domains',
    subtitle: 'Modern security spans code pipelines, cloud IAM, and physical safety.',
    badge: '6 Core Domains',
    icon: Globe,
    narration:
      'Defenders operate across Network Security, AppSec, Cloud Security, OT/ICS (PLCs & SCADA), GRC, and Incident Response (DFIR)—each with unique telemetry and trust assumptions.',
    keyPoints: [
      'AppSec secures code & CI/CD before flaws reach production',
      'Cloud Security hardens IAM, storage ACLs & workloads',
      'OT/ICS protects physical valves, grids & factory HMIs',
    ],
  },
  {
    id: 4,
    eyebrow: 'Slide 4 of 6 · Real-World Threats',
    title: 'Third-Party & Supply-Chain Cascades',
    subtitle: 'How one vendor zero-day (MOVEit) impacted thousands of organizations.',
    badge: 'CVE-2023-34362',
    icon: AlertTriangle,
    narration:
      'In 2023, a single SQL injection zero-day in MOVEit Managed File Transfer cascaded across over 2,700 organizations—proving that third-party software is part of your attack surface.',
    keyPoints: [
      'Vendors & MFT appliances extend your trust boundary',
      'WAF rules, segmentation & egress monitoring contain blast radius',
      'Stolen credentials & unpatched edge apps remain top vectors',
    ],
  },
  {
    id: 5,
    eyebrow: 'Slide 5 of 6 · Defender Mindset',
    title: 'Avoid the "Tool Collector" Trap',
    subtitle: 'Fundamentals outlast every scanner, dashboard, and buzzword.',
    badge: 'Engineering Mindset',
    icon: Cpu,
    narration:
      'Memorizing 50 scanner flags without understanding TCP handshakes, Linux permissions, or /var/log/auth.log leaves defenders blind when real incidents strike.',
    keyPoints: [
      'Ask: What assets matter? Who has access? How is it monitored?',
      'Read raw telemetry (/var/log/auth.log, CloudTrail, PCAPs)',
      'Defense in Depth ensures one failed control is never fatal',
    ],
  },
  {
    id: 6,
    eyebrow: 'Slide 6 of 6 · Mission Ready',
    title: 'Your Lesson Roadmap & Checkpoint',
    subtitle: 'Read the full briefing, triage SOC tickets, and pass the 60% assessment.',
    badge: '+150 XP',
    icon: Target,
    narration:
      'Next, dive into the interactive NIST CSF 2.0 architecture, inspect real SSH brute-force logs, triage 3 SOC tickets in the guided lab, and complete the 6-question checkpoint.',
    keyPoints: [
      'Step 1: Study Sections 2.1–2.3 & NIST CSF 2.0 diagram',
      'Step 2: Complete the Threat Vector Triage Lab (Tickets #101–#103)',
      'Step 3: Mark as Read & score ≥ 60% (30/50 pts) to unlock Lesson 02',
    ],
  },
];

export default function LessonSlideshow({
  slides = M01_L1_SLIDES,
  lessonTitle = 'What is Cybersecurity? Scope, Domains & Threat Landscape',
  onBeginLesson,
}) {
  const [index, setIndex] = useState(0);
  const current = slides[index] || slides[0];
  const Icon = current.icon || Shield;
  const isFirst = index === 0;
  const isLast = index === slides.length - 1;

  useEffect(() => {
    setIndex(0);
  }, [lessonTitle, slides.length]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        return;
      }
      if (e.key === 'ArrowRight') {
        setIndex((i) => Math.min(slides.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [slides.length]);

  const progressPct = ((index + 1) / slides.length) * 100;

  return (
    <div className="cp-slideshow">
      <div className="cp-slideshow-header">
        <div>
          <p className="cp-eyebrow">Interactive Briefing · {current.eyebrow}</p>
          <p style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: 2 }}>{lessonTitle}</p>
        </div>
        <span className="cp-badge cp-badge--orange">{current.badge}</span>
      </div>

      <div className="cp-slideshow-body">
        <div>
          <div className="cp-slideshow-icon">
            <Icon size={22} />
          </div>
          <h2 className="cp-h2">{current.title}</h2>
          <p style={{ fontSize: '0.88rem', color: '#94a3b8', marginTop: '0.35rem' }}>
            {current.subtitle}
          </p>
          <div className="cp-slideshow-narration">{current.narration}</div>
        </div>

        <div>
          <div className="cp-slideshow-keypoints">
            <p className="cp-eyebrow" style={{ marginBottom: '0.75rem' }}>
              Key Points
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {current.keyPoints.map((pt) => (
                <li
                  key={pt}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                    fontSize: '0.84rem',
                    color: 'var(--text-primary, #e2e8f0)',
                    lineHeight: 1.5,
                  }}
                >
                  <ChevronRight size={16} color="#22d3ee" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div style={{ height: 4, width: '100%', background: 'var(--border-subtle, #1e293b)' }}>
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            background: 'linear-gradient(90deg, #22d3ee, #f59e0b)',
            transition: 'width 0.3s ease',
          }}
        />
      </div>

      <div className="cp-slideshow-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            type="button"
            disabled={isFirst}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="cp-btn-secondary"
          >
            <ChevronLeft size={15} />
            Prev
          </button>
          <button
            type="button"
            disabled={isLast}
            onClick={() => setIndex((i) => Math.min(slides.length - 1, i + 1))}
            className="cp-btn-secondary"
          >
            Next
            <ChevronRight size={15} />
          </button>
        </div>

        <div className="cp-dots">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`cp-dot ${i === index ? 'cp-dot--active' : ''}`}
            />
          ))}
        </div>

        <button type="button" onClick={onBeginLesson} className="cp-btn-primary">
          <span>Begin Detailed Lesson</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
