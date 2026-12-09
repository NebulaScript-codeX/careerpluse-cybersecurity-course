import { useMemo, useRef, useState } from 'react';
import { Compass, Zap } from 'lucide-react';
import toast from 'react-hot-toast';
import PortalLayout from '../components/PortalLayout.jsx';
import IllustratedMap from '../components/map/IllustratedMap.jsx';
import DistrictNavigation from '../components/map/DistrictNavigation.jsx';
import MapLegend from '../components/world/MapLegend.jsx';
import ModuleInfoPanel from '../components/world/ModuleInfoPanel.jsx';
import { useAuthStore } from '../../../store/authStore.js';
import {
  ILLUSTRATED_DISTRICTS,
  buildIllustratedNodes,
} from '../../../data/portal/illustratedMapData.js';

export default function LearningMapPage() {
  const { enrollment } = useAuthStore();
  const progress = enrollment?.learningProgress || {};
  const completedModules = progress.completedModules || [];
  const completedLessons = progress.completedLessons || [];
  const currentModule = progress.currentModule || '01';
  const overallProgress = progress.overallProgress ?? 0;
  const totalXp = progress.xp ?? 0;

  const nodes = useMemo(
    () => buildIllustratedNodes(completedModules, currentModule),
    [completedModules, currentModule]
  );

  const [selectedNodeId, setSelectedNodeId] = useState(
    () => nodes.find((n) => n.status === 'current')?.id || nodes[0]?.id
  );
  const [avatarNodeId, setAvatarNodeId] = useState(
    () => nodes.find((n) => n.status === 'current')?.id || nodes[0]?.id
  );
  const [activeDistrictId, setActiveDistrictId] = useState(1);
  const mapScrollRef = useRef(null);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) || null;
  const currentDistrict =
    ILLUSTRATED_DISTRICTS.find((d) => d.id === activeDistrictId) ||
    ILLUSTRATED_DISTRICTS[0];

  const handleSelectNode = (nodeId) => {
    setSelectedNodeId(nodeId);
    const node = nodes.find((n) => n.id === nodeId);
    if (!node) return;
    if (node.status === 'locked') {
      toast.error(`Complete Module ${String(Math.max(1, Number(node.moduleNumber) - 1)).padStart(2, '0')} to unlock`);
      return;
    }
    setAvatarNodeId(nodeId);
    setActiveDistrictId(node.districtId);
  };

  const handleJumpToDistrict = (districtId) => {
    setActiveDistrictId(districtId);
    if (mapScrollRef.current) {
      mapScrollRef.current.scrollTo({
        top: (districtId - 1) * 460,
        behavior: 'smooth',
      });
    }
  };

  return (
    <PortalLayout>
      {/* Top Area */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1rem',
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.76rem',
              fontWeight: 700,
              color: 'var(--accent-cyan)',
              marginBottom: '0.2rem',
            }}
          >
            <Compass size={14} />
            <span>CYBERSECURITY ADVENTURE MAP</span>
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            {currentDistrict.name}
          </h1>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.75rem',
            fontSize: '0.82rem',
          }}
        >
          <span style={{ color: 'var(--text-secondary)' }}>
            Progress: <strong>{overallProgress}%</strong> ({completedModules.length}/24 Modules)
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.3rem 0.65rem',
              borderRadius: '999px',
              background: 'rgba(245, 158, 11, 0.12)',
              color: '#f59e0b',
              fontWeight: 700,
            }}
          >
            <Zap size={13} /> {totalXp} XP
          </span>
        </div>
      </div>

      {/* District Navigation + Legend */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          marginBottom: '1rem',
        }}
      >
        <DistrictNavigation
          activeDistrictId={activeDistrictId}
          onJumpToDistrict={handleJumpToDistrict}
        />
        <MapLegend />
      </div>

      {/* Illustrated Scrollable Map + Module Info Panel */}
      <div
        className="portal-two-col"
        style={{
          display: 'grid',
          gridTemplateColumns: selectedNode ? '1fr 330px' : '1fr',
          gap: '1rem',
          alignItems: 'start',
        }}
      >
        <IllustratedMap
          nodes={nodes}
          selectedNodeId={selectedNodeId}
          avatarNodeId={avatarNodeId}
          onSelectNode={handleSelectNode}
          onDistrictInView={setActiveDistrictId}
          scrollRef={mapScrollRef}
        />

        {selectedNode && (
          <ModuleInfoPanel
            node={selectedNode}
            completedLessons={completedLessons}
            onClose={() => setSelectedNodeId(null)}
          />
        )}
      </div>
    </PortalLayout>
  );
}
