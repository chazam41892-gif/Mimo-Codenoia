import { create } from 'zustand';
import { Quest, BrainStage } from '../types';
import lessonsData from '../data/lessons.json';
import brainStagesData from '../data/brain_stages.json';

interface GameState {
  xp: number;
  combo: number;
  attempts: number;
  streak: number;
  selectedLanguage: string;
  selectedQuest: Quest;
  hintLevel: number;
  coachMessage: string;
  isSidebarOpen: boolean;
  unlockedSkills: string[];
  unlockedCosmetics: string[];
  activeCosmetic: string;
  
  // Actions
  setXp: (xp: number) => void;
  addXp: (amount: number) => void;
  setCombo: (combo: number) => void;
  incrementCombo: () => void;
  setAttempts: (attempts: number) => void;
  incrementAttempts: () => void;
  setSelectedLanguage: (lang: string) => void;
  setSelectedQuest: (quest: Quest) => void;
  setHintLevel: (level: number) => void;
  incrementHintLevel: () => void;
  setCoachMessage: (msg: string) => void;
  toggleSidebar: () => void;
  completeQuest: () => void;
  failAttempt: () => void;
  unlockSkill: (skillId: string) => void;
  unlockCosmetic: (cosmeticId: string) => void;
  setActiveCosmetic: (cosmeticId: string) => void;
}

export const useStore = create<GameState>((set, get) => ({
  xp: 260,
  combo: 2,
  attempts: 0,
  streak: 14,
  selectedLanguage: 'All',
  selectedQuest: lessonsData[0] as Quest,
  hintLevel: 0,
  coachMessage: 'Good. A failed attempt is not failure; it is evidence. Now we can read the pattern together.',
  isSidebarOpen: true,
  unlockedSkills: ['python-basics', 'js-basics'],
  unlockedCosmetics: ['default-aura'],
  activeCosmetic: 'default-aura',

  setXp: (xp) => set({ xp }),
  addXp: (amount) => set((state) => ({ xp: state.xp + amount })),
  setCombo: (combo) => set({ combo }),
  incrementCombo: () => set((state) => ({ combo: state.combo + 1 })),
  setAttempts: (attempts) => set({ attempts }),
  incrementAttempts: () => set((state) => ({ attempts: state.attempts + 1 })),
  setSelectedLanguage: (selectedLanguage) => set({ selectedLanguage }),
  setSelectedQuest: (selectedQuest) => set({ selectedQuest, hintLevel: 0, attempts: 0 }),
  setHintLevel: (hintLevel) => set({ hintLevel }),
  incrementHintLevel: () => set((state) => ({ hintLevel: Math.min(state.hintLevel + 1, state.selectedQuest.hints.length + 1) })),
  setCoachMessage: (coachMessage) => set({ coachMessage }),
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  
  unlockSkill: (skillId) => set((state) => ({ 
    unlockedSkills: state.unlockedSkills.includes(skillId) ? state.unlockedSkills : [...state.unlockedSkills, skillId] 
  })),
  unlockCosmetic: (cosmeticId) => set((state) => ({ 
    unlockedCosmetics: state.unlockedCosmetics.includes(cosmeticId) ? state.unlockedCosmetics : [...state.unlockedCosmetics, cosmeticId] 
  })),
  setActiveCosmetic: (activeCosmetic) => set({ activeCosmetic }),
  
  completeQuest: () => {
    const { combo, selectedQuest } = get();
    const bonus = combo * 10;
    const totalEarned = selectedQuest.xp + bonus;
    set((state) => ({
      xp: state.xp + totalEarned,
      combo: state.combo + 1,
      hintLevel: 0,
      attempts: 0,
      coachMessage: `Quest complete! +${selectedQuest.xp} XP and +${bonus} combo XP. The forge remembers your effort.`
    }));
  },
  
  failAttempt: () => {
    set((state) => ({
      attempts: state.attempts + 1,
      xp: state.xp + 5,
      coachMessage: 'Good. A failed attempt is not failure; it is evidence. Now we can read the pattern.'
    }));
  }
}));
