import { useEffect, useRef, useState } from 'react';
import { X, AlertCircle } from 'lucide-react';

export default function BriefingVideoModal({ isOpen, onClose }) {
  const videoRef = useRef(null);
  const [hasError, setHasError] = useState(false);

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Course Briefing Video"
      onClick={handleClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.84)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '960px',
          borderRadius: '14px',
          overflow: 'hidden',
          backgroundColor: '#0b1120',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.75rem 1rem',
            borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
            color: '#f8fafc',
          }}
        >
          <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>
            CareerPlus Cybersecurity Program — Course Briefing
          </span>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close briefing video"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              border: '1px solid rgba(148, 163, 184, 0.25)',
              backgroundColor: 'rgba(30, 41, 59, 0.8)',
              color: '#f8fafc',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {hasError ? (
          <div
            style={{
              padding: '3rem 1.5rem',
              textAlign: 'center',
              color: '#cbd5e1',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <AlertCircle size={32} style={{ color: '#f87171' }} />
            <p style={{ margin: 0 }}>
              Unable to load the briefing video. Please try again later.
            </p>
          </div>
        ) : (
          <video
            ref={videoRef}
            src="/videos/careerplus_intro_nologo.mp4"
            controls
            autoPlay
            playsInline
            preload="metadata"
            onError={() => setHasError(true)}
            style={{
              display: 'block',
              width: '100%',
              maxHeight: '80vh',
              backgroundColor: '#000',
              objectFit: 'contain',
            }}
          >
            <track
              kind="captions"
              src="/videos/careerplus_intro.vtt"
              srcLang="en"
              label="English"
              default
            />
          </video>
        )}
      </div>
    </div>
  );
}
