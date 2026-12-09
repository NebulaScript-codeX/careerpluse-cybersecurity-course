import { cybersecurityModules } from '../courses/cybersecurity/index.js';

export const WORLD_DISTRICTS = [
  {
    id: 1,
    slug: 'foundation-valley',
    name: 'Foundation Valley',
    subtitle: 'Cybersecurity Foundations & Fundamentals',
    color: '#f59e0b',
    terrainColor: '#1e293b',
    center: [-34, 0, 18],
    cameraPos: [-34, 18, 38],
    range: [1, 4],
  },
  {
    id: 2,
    slug: 'recon-territory',
    name: 'Recon Territory',
    subtitle: 'Reconnaissance & Ethical Hacking',
    color: '#6366f1',
    terrainColor: '#1e2438',
    center: [-14, 2, -6],
    cameraPos: [-14, 20, 16],
    range: [5, 8],
  },
  {
    id: 3,
    slug: 'exploit-frontier',
    name: 'Exploit Frontier',
    subtitle: 'Vulnerability Discovery & App Security',
    color: '#10b981',
    terrainColor: '#172a28',
    center: [10, 3, 14],
    cameraPos: [10, 21, 34],
    range: [9, 12],
  },
  {
    id: 4,
    slug: 'defense-citadel',
    name: 'Defense Citadel',
    subtitle: 'Enterprise Security & Cloud Defense',
    color: '#f43f5e',
    terrainColor: '#291d28',
    center: [28, 5, -10],
    cameraPos: [28, 23, 12],
    range: [13, 16],
  },
  {
    id: 5,
    slug: 'intelligence-zone',
    name: 'Intelligence Zone',
    subtitle: 'Threat Intelligence, Forensics & SOC',
    color: '#8b5cf6',
    terrainColor: '#211c35',
    center: [6, 7, -28],
    cameraPos: [6, 25, -6],
    range: [17, 20],
  },
  {
    id: 6,
    slug: 'mastery-summit',
    name: 'Mastery Summit',
    subtitle: 'Advanced Mastery & Career Readiness',
    color: '#14b8a6',
    terrainColor: '#162b2d',
    center: [-22, 10, -30],
    cameraPos: [-22, 28, -8],
    range: [21, 24],
  },
];

// Local offsets for the 4 module nodes within each district island
const NODE_OFFSETS = [
  [-4.2, 1.3, 2.8],
  [-1.2, 1.5, -2.2],
  [2.0, 1.6, 2.2],
  [4.5, 1.4, -2.4],
];

export function buildWorldNodes(completedModules = [], currentModule = '01') {
  return cybersecurityModules.map((mod) => {
    const district =
      WORLD_DISTRICTS.find(
        (d) => mod.moduleNumber >= d.range[0] && mod.moduleNumber <= d.range[1]
      ) || WORLD_DISTRICTS[0];

    const idxInDistrict = (mod.moduleNumber - 1) % 4;
    const offset = NODE_OFFSETS[idxInDistrict];
    const pad = String(mod.moduleNumber).padStart(2, '0');

    let status = 'locked';
    if (completedModules.includes(pad)) {
      status = 'completed';
    } else if (pad === currentModule) {
      status = 'current';
    } else if (!mod.isPlaceholder) {
      status = 'available';
    }

    return {
      ...mod,
      pad,
      districtId: district.id,
      districtName: district.name,
      districtColor: district.color,
      status,
      position: [
        district.center[0] + offset[0],
        district.center[1] + offset[1],
        district.center[2] + offset[2],
      ],
    };
  });
}
