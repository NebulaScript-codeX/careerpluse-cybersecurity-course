import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { studentApi } from '../lib/api/studentApi';

export const useLabsStore = create(
  persist(
    (set, get) => ({
      solvedLabs: [],
      attemptedLabs: [],
      currentLabId: null,
      unlockedHints: {},
      givenUpLabs: [],
      submissions: [],
      totalLabXp: 0,
      isSyncing: false,

      hydrateFromBackend: async () => {
        set({ isSyncing: true });
        try {
          const { labProgress } = await studentApi.getLabProgress('cybersecurity');
          if (labProgress) {
            set({
              solvedLabs: labProgress.solvedLabs || [],
              attemptedLabs: labProgress.attemptedLabs || [],
              currentLabId: labProgress.currentLabId || null,
              unlockedHints: labProgress.unlockedHints || {},
              submissions: labProgress.submissions || [],
              totalLabXp: labProgress.totalLabXp || 0,
              isSyncing: false,
            });
          } else {
            set({ isSyncing: false });
          }
        } catch {
          set({ isSyncing: false });
        }
      },

      markAttempted: (labId) => {
        set((state) => ({
          attemptedLabs: state.attemptedLabs.includes(labId)
            ? state.attemptedLabs
            : [...state.attemptedLabs, labId],
          currentLabId: labId,
        }));
        studentApi.recordLabAttempt({ labId }).catch(() => {});
      },

      unlockHint: (labId, hintIndex) => {
        set((state) => {
          const existing = state.unlockedHints[labId] || [];
          if (existing.includes(hintIndex)) return state;
          return {
            unlockedHints: {
              ...state.unlockedHints,
              [labId]: [...existing, hintIndex],
            },
          };
        });
        studentApi.recordLabAttempt({ labId, hintIndex }).catch(() => {});
      },

      markGivenUp: (labId) => {
        set((state) => ({
          givenUpLabs: state.givenUpLabs.includes(labId)
            ? state.givenUpLabs
            : [...state.givenUpLabs, labId],
        }));
      },

      giveUpLab: (labId) => {
        get().markGivenUp(labId);
      },

      recordSubmission: (labId, { flag, passed, xpReward = 50 } = {}) => {
        const state = get();
        const alreadySolved = state.solvedLabs.includes(labId);
        set((prev) => ({
          attemptedLabs: prev.attemptedLabs.includes(labId)
            ? prev.attemptedLabs
            : [...prev.attemptedLabs, labId],
          solvedLabs:
            passed && !prev.solvedLabs.includes(labId)
              ? [...prev.solvedLabs, labId]
              : prev.solvedLabs,
          currentLabId: labId,
          totalLabXp:
            passed && !alreadySolved ? prev.totalLabXp + xpReward : prev.totalLabXp,
          submissions: Array.isArray(prev.submissions)
            ? [
                ...prev.submissions.slice(-99),
                { labId, flag, passed, submittedAt: new Date().toISOString() },
              ]
            : [{ labId, flag, passed, submittedAt: new Date().toISOString() }],
        }));
        studentApi.submitLabSolution({ labId, flag, xpReward, passed }).catch(() => {});
      },

      submitFlag: (labId, flag, expectedFlag, xpReward = 50) => {
        const passed =
          typeof flag === 'string' &&
          flag.trim().toLowerCase() === String(expectedFlag || '').trim().toLowerCase();

        const state = get();
        const alreadySolved = state.solvedLabs.includes(labId);

        set((prev) => ({
          attemptedLabs: prev.attemptedLabs.includes(labId)
            ? prev.attemptedLabs
            : [...prev.attemptedLabs, labId],
          solvedLabs:
            passed && !prev.solvedLabs.includes(labId)
              ? [...prev.solvedLabs, labId]
              : prev.solvedLabs,
          currentLabId: labId,
          totalLabXp:
            passed && !alreadySolved ? prev.totalLabXp + xpReward : prev.totalLabXp,
          submissions: [
            ...prev.submissions.slice(-99),
            {
              labId,
              flag,
              passed,
              submittedAt: new Date().toISOString(),
            },
          ],
        }));

        studentApi
          .submitLabSolution({ labId, flag, xpReward, passed })
          .catch(() => {});

        return { passed, alreadySolved };
      },
    }),
    {
      name: 'careerpluse-labs-store',
    }
  )
);
