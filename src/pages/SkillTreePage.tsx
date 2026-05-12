import { motion } from 'motion/react';
import { GitBranch, Lock, CheckCircle2, Zap, Brain, Shield, Rocket, Database } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

interface SkillNode {
  id: string;
  name: string;
  description: string;
  icon: any;
  tier: number;
  dependencies: string[];
  cost: number;
}

const SKILL_TREE_DATA: SkillNode[] = [
  { id: 'python-basics', name: 'Python Basics', description: 'Master variables, loops, and data types.', icon: Zap, tier: 1, dependencies: [], cost: 0 },
  { id: 'js-basics', name: 'JS Basics', description: 'The fundamentals of the web.', icon: Zap, tier: 1, dependencies: [], cost: 0 },
  { id: 'frontend-mage-1', name: 'DOM Manipulation', description: 'Control the browser with your mind.', icon: Brain, tier: 2, dependencies: ['js-basics'], cost: 100 },
  { id: 'backend-architect-1', name: 'Python Flask', description: 'Build your first server fortress.', icon: Shield, tier: 2, dependencies: ['python-basics'], cost: 100 },
  { id: 'react-summoner', name: 'React Summoner', description: 'Create living interfaces from components.', icon: Brain, tier: 3, dependencies: ['frontend-mage-1'], cost: 250 },
  { id: 'database-mancer', name: 'SQL Alchemist', description: 'Extract wisdom from structured data.', icon: Database, tier: 3, dependencies: ['backend-architect-1'], cost: 250 },
  { id: 'ai-architect', name: 'LLM Summoning', description: 'Harness the power of the Great Models.', icon: Rocket, tier: 4, dependencies: ['react-summoner', 'database-mancer'], cost: 500 },
];

export default function SkillTreePage() {
  const { unlockedSkills, unlockSkill, xp, addXp } = useStore();

  const handleUnlock = (skill: SkillNode) => {
    if (unlockedSkills.includes(skill.id)) return;
    const canUnlock = skill.dependencies.every(dep => unlockedSkills.includes(dep));
    if (canUnlock && xp >= skill.cost) {
      unlockSkill(skill.id);
      // In a real app we'd subtract XP, but here we'll keep it simple
    }
  };

  const tiers = Array.from(new Set(SKILL_TREE_DATA.map(s => s.tier))).sort((a, b) => a - b);

  return (
    <div className="space-y-12 pb-20">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <GitBranch size={24} className="text-indigo-400" />
          <h1 className="text-4xl font-black tracking-tight">SKILL TREES</h1>
        </div>
        <p className="text-zinc-400 text-sm max-w-2xl">
          Evolve your neural architecture. Unlocking skills expands your ability to tackle high-tier projects and boss battles.
        </p>
      </header>

      <div className="relative space-y-20">
        {/* Background Vertical Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2 -z-10"></div>

        {tiers.map(tier => (
          <div key={tier} className="space-y-8">
            <div className="flex items-center gap-4 justify-center">
              <div className="h-[1px] flex-1 bg-linear-to-r from-transparent to-white/10"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 bg-[#020203] px-4 py-1 border border-white/5 rounded-full">
                Tier {tier}
              </span>
              <div className="h-[1px] flex-1 bg-linear-to-l from-transparent to-white/10"></div>
            </div>

            <div className="flex flex-wrap justify-center gap-12">
              {SKILL_TREE_DATA.filter(s => s.tier === tier).map(skill => {
                const isUnlocked = unlockedSkills.includes(skill.id);
                const isAvailable = skill.dependencies.every(dep => unlockedSkills.includes(dep));
                
                return (
                  <motion.div
                    key={skill.id}
                    whileHover={isAvailable && !isUnlocked ? { scale: 1.05 } : {}}
                    whileTap={isAvailable && !isUnlocked ? { scale: 0.95 } : {}}
                    onClick={() => handleUnlock(skill)}
                    className={cn(
                      "w-48 p-6 rounded-[2.5rem] border transition-all duration-300 relative text-center flex flex-col items-center gap-4 cursor-pointer group",
                      isUnlocked 
                        ? "bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_30px_rgba(129,140,248,0.1)]" 
                        : isAvailable 
                          ? "bg-white/5 border-white/10 hover:border-indigo-500/50 hover:bg-white/[0.07]" 
                          : "bg-black/40 border-white/5 opacity-40 grayscale pointer-events-none"
                    )}
                  >
                    {/* Connection Lines (Simulated for visual) */}
                    {tier > 1 && (
                      <div className="absolute -top-10 left-1/2 w-[2px] h-10 bg-linear-to-b from-white/10 to-indigo-500/20 -translate-x-1/2 -z-10"></div>
                    )}

                    <div className={cn(
                      "w-16 h-16 rounded-2xl flex items-center justify-center text-3xl transition-transform group-hover:rotate-6",
                      isUnlocked ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20" : "bg-zinc-800 text-zinc-500"
                    )}>
                      <skill.icon size={28} />
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-sm font-bold tracking-tight">{skill.name}</h3>
                      <p className="text-[10px] text-zinc-500 leading-snug line-clamp-2">{skill.description}</p>
                    </div>

                    <div className="pt-2 border-t border-white/5 w-full flex flex-col items-center gap-2">
                       {isUnlocked ? (
                         <div className="flex items-center gap-1.5 text-emerald-400 font-black text-[10px] uppercase tracking-widest">
                           <CheckCircle2 size={12} /> Mastered
                         </div>
                       ) : (
                         <div className="text-indigo-400 font-black text-[10px] uppercase tracking-widest">
                           {skill.cost > 0 ? `${skill.cost} XP` : 'Starter'}
                         </div>
                       )}
                    </div>

                    {!isAvailable && !isUnlocked && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-[2.5rem] backdrop-blur-[2px]">
                        <Lock size={20} className="text-zinc-600" />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
