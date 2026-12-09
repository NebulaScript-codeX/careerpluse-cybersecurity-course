import { useEffect, useMemo, useRef, useState } from 'react';
import { Crosshair, Shield } from 'lucide-react';
import DistrictSection from './DistrictSection.jsx';
import { ILLUSTRATED_DISTRICTS } from '../../../../data/portal/illustratedMapData.js';

const DISTRICT_HEIGHT = 460;
const TOTAL_HEIGHT = ILLUSTRATED_DISTRICTS.length * DISTRICT_HEIGHT;

export default function IllustratedMap({
  nodes,
  selectedNodeId,
  avatarNodeId,
  onSelectNode,
  onDistrictInView,
  scrollRef,
}) {
  const pathRef = useRef(null);
  const avatarElRef = useRef(null);
  const animFrameRef = useRef(null);
  const currentLengthRef = useRef(0);
  const [showLocateMe, setShowLocateMe] = useState(false);

  const { points, pathD } = useMemo(() => {
    const pts = nodes.map((node, idx) => {
      const distIdx = Math.floor(idx / 4);
      const localIdx = idx % 4;
      const topPercent = 28 + localIdx * 18;
      const y = distIdx * DISTRICT_HEIGHT + (topPercent / 100) * DISTRICT_HEIGHT;
      const x = (node.xPercent / 100) * 1000;
      return { x, y, id: node.id };
    });

    let d = '';
    if (pts.length > 0) {
      d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1];
        const curr = pts[i];
        const midY = (prev.y + curr.y) / 2;
        d += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
      }
    }
    return { points: pts, pathD: d };
  }, [nodes]);

  const locateAvatar = () => {
    const container = scrollRef?.current;
    const idx = nodes.findIndex((n) => n.id === avatarNodeId);
    if (!container || idx < 0) return;
    const targetY = points[idx]?.y || 0;
    container.scrollTo({
      top: Math.max(0, targetY - container.clientHeight / 2),
      behavior: 'smooth',
    });
  };

  // Animate avatar along SVG path using getPointAtLength (zero React re-renders per frame)
  useEffect(() => {
    const pathEl = pathRef.current;
    const avatarEl = avatarElRef.current;
    if (!pathEl || !avatarEl || points.length === 0) return;

    const totalLen = pathEl.getTotalLength();
    const targetIdx = Math.max(
      0,
      nodes.findIndex((n) => n.id === avatarNodeId)
    );
    const targetLen =
      nodes.length > 1 ? (targetIdx / (nodes.length - 1)) * totalLen : 0;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || currentLengthRef.current === 0) {
      currentLengthRef.current = targetLen;
      const pt = pathEl.getPointAtLength(targetLen);
      avatarEl.style.transform = `translate3d(${pt.x / 10}%, ${pt.y}px, 0) translate(-50%, -50%)`;
      return;
    }

    const startLen = currentLengthRef.current;
    const duration = 900;
    const startTime = performance.now();

    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

    const step = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const len = startLen + (targetLen - startLen) * ease;
      currentLengthRef.current = len;
      const pt = pathEl.getPointAtLength(len);
      avatarEl.style.transform = `translate3d(${pt.x / 10}%, ${pt.y}px, 0) translate(-50%, -50%)`;
      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      }
    };

    animFrameRef.current = requestAnimationFrame(step);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [avatarNodeId, nodes, points]);

  // Center on avatar on initial load
  useEffect(() => {
    locateAvatar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Track scroll for "Locate me" button & active district sync
  useEffect(() => {
    const container = scrollRef?.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const viewBottom = scrollTop + container.clientHeight;
      const idx = Math.max(
        0,
        nodes.findIndex((n) => n.id === avatarNodeId)
      );
      const avatarY = points[idx]?.y || 0;
      setShowLocateMe(avatarY < scrollTop + 40 || avatarY > viewBottom - 40);

      const distIdx = Math.min(
        ILLUSTRATED_DISTRICTS.length,
        Math.max(1, Math.floor((scrollTop + container.clientHeight * 0.35) / DISTRICT_HEIGHT) + 1)
      );
      onDistrictInView?.(distIdx);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [avatarNodeId, nodes, points, onDistrictInView, scrollRef]);

  return (
    <div style={{ position: 'relative' }}>
      <div
        ref={scrollRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '620px',
          overflowY: 'auto',
          overflowX: 'hidden',
          borderRadius: '16px',
          border: '1px solid var(--border-strong)',
          boxShadow: '0 18px 44px rgba(2, 6, 23, 0.28)',
          scrollbarWidth: 'thin',
        }}
      >
        <div style={{ position: 'relative', width: '100%', height: `${TOTAL_HEIGHT}px` }}>
          {/* 6 Illustrated District Sections */}
          {ILLUSTRATED_DISTRICTS.map((dist) => {
            const distNodes = nodes.filter((n) => n.districtId === dist.id);
            return (
              <DistrictSection
                key={dist.id}
                district={dist}
                nodes={distNodes}
                selectedNodeId={selectedNodeId}
                onSelectNode={onSelectNode}
              />
            );
          })}

          {/* Continuous Winding SVG Road */}
          <svg
            viewBox={`0 0 1000 ${TOTAL_HEIGHT}`}
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 5,
            }}
          >
            <path
              d={pathD}
              fill="none"
              stroke="rgba(15, 23, 42, 0.65)"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              ref={pathRef}
              d={pathD}
              fill="none"
              stroke="rgba(56, 189, 248, 0.4)"
              strokeWidth="4"
              strokeDasharray="12 12"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Floating Locate Me Button */}
      {showLocateMe && (
        <button
          type="button"
          onClick={locateAvatar}
          className="btn landing-cta-amber"
          style={{
            position: 'absolute',
            right: '16px',
            bottom: '16px',
            zIndex: 25,
            padding: '0.5rem 0.9rem',
            fontSize: '0.8rem',
            borderRadius: '999px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
          }}
        >
          <Crosshair size={14} /> Locate me
        </button>
      )}
    </div>
  );
}
