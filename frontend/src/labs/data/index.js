import { ALL_CATALOG_LABS } from './allLabsCatalog';

export const ALL_LABS = ALL_CATALOG_LABS;

export function getLabById(labId) {
  return ALL_LABS.find((lab) => lab.id === labId || lab.slug === labId) || null;
}

export function getLabCategories() {
  return [...new Set(ALL_LABS.map((lab) => lab.category))];
}

export function getLabDifficulties() {
  return ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
}
