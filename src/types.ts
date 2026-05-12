export interface Quest {
  id: number;
  language: string;
  title: string;
  xp: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  type: string;
  prompt: string;
  starterCode: string;
  solution: string;
  hints: string[];
}

export interface BrainStage {
  name: string;
  minXp: number;
  icon: string;
  description: string;
}

export interface System {
  title: string;
  icon: any; // Lucide icon component
  description: string;
}
