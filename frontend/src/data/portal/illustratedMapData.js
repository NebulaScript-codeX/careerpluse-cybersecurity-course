import { cybersecurityModules } from '../courses/cybersecurity/index.js';

export const ILLUSTRATED_DISTRICTS = [
  {
    id: 1,
    slug: 'foundation-valley',
    name: 'Foundation Valley',
    subtitle: 'Cybersecurity Foundations & Fundamentals',
    bgGradient: 'linear-gradient(180deg, #dcfce7 0%, #bbf7d0 55%, #86efac 100%)',
    hillBack: '#4ade80',
    hillFront: '#22c55e',
    accent: '#16a34a',
    bannerBg: 'linear-gradient(135deg, #15803d, #16a34a)',
    range: [1, 4],
  },
  {
    id: 2,
    slug: 'recon-territory',
    name: 'Recon Territory',
    subtitle: 'Reconnaissance & Ethical Hacking',
    bgGradient: 'linear-gradient(180deg, #e0f2fe 0%, #bae6fd 55%, #7dd3fc 100%)',
    hillBack: '#38bdf8',
    hillFront: '#0284c7',
    accent: '#0369a1',
    bannerBg: 'linear-gradient(135deg, #0369a1, #2563eb)',
    range: [5, 8],
  },
  {
    id: 3,
    slug: 'exploit-frontier',
    name: 'Exploit Frontier',
    subtitle: 'Vulnerability Discovery & App Security',
    bgGradient: 'linear-gradient(180deg, #fef3c7 0%, #fde68a 55%, #fcd34d 100%)',
    hillBack: '#fbbf24',
    hillFront: '#d97706',
    accent: '#b45309',
    bannerBg: 'linear-gradient(135deg, #d97706, #ea580c)',
    range: [9, 12],
  },
  {
    id: 4,
    slug: 'defense-citadel',
    name: 'Defense Citadel',
    subtitle: 'Enterprise Security & Cloud Defense',
    bgGradient: 'linear-gradient(180deg, #e0e7ff 0%, #c7d2fe 55%, #a5b4fc 100%)',
    hillBack: '#818cf8',
    hillFront: '#4f46e5',
    accent: '#4338ca',
    bannerBg: 'linear-gradient(135deg, #4338ca, #6366f1)',
    range: [13, 16],
  },
  {
    id: 5,
    slug: 'intelligence-zone',
    name: 'Intelligence Zone',
    subtitle: 'Threat Intelligence, Forensics & SOC',
    bgGradient: 'linear-gradient(180deg, #f3e8ff 0%, #e9d5ff 55%, #d8b4fe 100%)',
    hillBack: '#c084fc',
    hillFront: '#9333ea',
    accent: '#7e22ce',
    bannerBg: 'linear-gradient(135deg, #7e22ce, #9333ea)',
    range: [17, 20],
  },
  {
    id: 6,
    slug: 'mastery-summit',
    name: 'Mastery Summit',
    subtitle: 'Advanced Mastery & Career Readiness',
    bgGradient: 'linear-gradient(180deg, #ffe4e6 0%, #fecdd3 55%, #fda4af 100%)',
    hillBack: '#fb7185',
    hillFront: '#e11d48',
    accent: '#be123c',
    bannerBg: 'linear-gradient(135deg, #be123c, #f59e0b)',
    range: [21, 24],
  },
];

// Winding S-curve X percentages for the 4 checkpoints in each district
const WINDING_X = [26, 72, 28, 70];

export function buildIllustratedNodes(completedModules = [], _currentModule = '01') {
  // Always place the active "YOU ARE HERE" pin on the first uncompleted module in sequence
  const firstIncomplete = cybersecurityModules.find(
    (mod) => !completedModules.includes(String(mod.moduleNumber).padStart(2, '0'))
  );
  const activeModule = firstIncomplete
    ? String(firstIncomplete.moduleNumber).padStart(2, '0')
    : String(cybersecurityModules[cybersecurityModules.length - 1]?.moduleNumber || 24).padStart(2, '0');

  return cybersecurityModules.map((mod) => {
    const district =
      ILLUSTRATED_DISTRICTS.find(
        (d) => mod.moduleNumber >= d.range[0] && mod.moduleNumber <= d.range[1]
      ) || ILLUSTRATED_DISTRICTS[0];

    const idxInDistrict = (mod.moduleNumber - 1) % 4;
    const pad = String(mod.moduleNumber).padStart(2, '0');

    let status = 'locked';
    if (completedModules.includes(pad)) {
      status = 'completed';
    } else if (pad === activeModule) {
      status = 'current';
    } else if (!mod.isPlaceholder) {
      status = 'available';
    }

    return {
      ...mod,
      pad,
      districtId: district.id,
      districtName: district.name,
      districtColor: district.accent,
      status,
      xPercent: WINDING_X[idxInDistrict],
      idxInDistrict,
    };
  });
}
