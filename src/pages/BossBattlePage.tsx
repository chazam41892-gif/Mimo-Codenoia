import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Zap, Skull, Flame, Timer, Swords, Heart, Target, AlertTriangle, Trophy, Terminal } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

interface Boss {
  id: string;
  name: string;
  description: string;
  health: number;
  maxHealth: number;
  moves: string[];
  emoji: string;
  color: string;
  difficulty: 'Legendary' | 'Mythic' | 'Elite';
  rewardXp: number;
}

const BOSSES: Boss[] = [
  {
    id: 'bug-hydra',
    name: 'Bug Hydra',
    description: 'Each head cut off spawns two more. A recursive nightmare manifest.',
    health: 450,
    maxHealth: 500,
    moves: ['State Desync Burst', 'Undefined Breath', 'Callback Loop Slam'],
    emoji: '🐍',
    color: 'from-emerald-500 to-teal-700',
    difficulty: 'Elite',
    rewardXp: 500
  }
];

export default function BossBattlePage() {
  const { xp } = useStore();
  const [activeBoss, setActiveBoss] = useState<Boss>(BOSSES[0]);
  const [playerHealth, setPlayerHealth] = useState(100);
  const [isFighting, setIsFighting] = useState(false);
  const [terminalLines, setTerminalLines] = useState<string[]>(['Initialization... OK', 'Scanning for vulnerabilities...', 'TARGET DETECTED: BUG_HYDRA_v4']);

  const startFight = () => {
    setIsFighting(true);
    setTerminalLines(prev => [...prev.slice(-4), '> Engaging core logic...', '> Monitoring heap memory...', '> SHIELD_ACTIVE: TRUE']);
  };

  return (
    <div className="h-full flex flex-col gap-8">
      <header className="flex justify-between items-end">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Skull size={24} className="text-red-500" />
            <h1 className="text-4xl font-black tracking-tight">BOSS ARENA</h1>
          </div>
          <p className="text-zinc-400 text-sm max-w-xl">
            High-stakes logic trials. Victory grants legendary coding auras and massive XP breakthroughs.
          </p>
        </div>
        <div className="flex gap-4">
           <div className="glass px-6 py-2 rounded-2xl flex items-center gap-3 border-emerald-500/20">
             <Heart size={18} className="text-emerald-500 fill-emerald-500" />
             <span className="font-black text-xl">{playerHealth}%</span>
           </div>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-12 gap-8 min-h-0">
        {/* Battle Scene */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <div className="flex-1 glass rounded-[3rem] relative overflow-hidden flex flex-col items-center justify-center p-12">
            {/* Visual Background Effects */}
            <div className="absolute inset-0 bg-linear-to-b from-transparent to-red-500/5 -z-10"></div>
            <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 opacity-5 pointer-events-none">
              {Array.from({ length: 144 }).map((_, i) => (
                <div key={i} className="border-[0.5px] border-white/20"></div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {!isFighting ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  className="text-center space-y-8 z-10"
                >
                  <div className="text-[12rem] filter drop-shadow-[0_0_50px_rgba(16,185,129,0.3)] select-none">
                    {activeBoss.emoji}
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-4xl font-black tracking-tighter uppercase">{activeBoss.name}</h2>
                    <p className="text-zinc-400 max-w-md mx-auto italic">“{activeBoss.description}”</p>
                  </div>
                  <div className="flex gap-4 justify-center">
                    <div className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-full text-[10px] font-black uppercase text-red-400 tracking-widest">
                       <Shield size={12} /> {activeBoss.difficulty} Entity
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full text-[10px] font-black uppercase text-amber-400 tracking-widest">
                       <Trophy size={12} /> {activeBoss.rewardXp} XP Reward
                    </div>
                  </div>
                  <button 
                    onClick={startFight}
                    className="group relative px-12 py-4 bg-white text-black font-black uppercase tracking-[0.2em] text-sm rounded-2xl flex items-center gap-3 overflow-hidden transition-all hover:scale-105 active:scale-95"
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-red-500 to-fuchsia-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                    <Swords size={18} />
                    Begin Protocol
                  </button>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full flex flex-col gap-12 items-center"
                >
                  {/* Boss Health Bar */}
                  <div className="w-full max-w-2xl space-y-4">
                    <div className="flex justify-between items-end">
                       <div className="flex items-center gap-3">
                         <span className="text-2xl">{activeBoss.emoji}</span>
                         <h3 className="font-black text-xl tracking-tight text-white uppercase">{activeBoss.name}</h3>
                       </div>
                       <span className="text-xs font-black text-red-500 tracking-widest uppercase">Target Integrity: {Math.round((activeBoss.health / activeBoss.maxHealth) * 100)}%</span>
                    </div>
                    <div className="h-6 bg-zinc-900 border border-white/5 rounded-full overflow-hidden p-1 shadow-[0_0_20px_rgba(239,68,68,0.1)]">
                      <motion.div 
                        initial={{ width: '100%' }}
                        animate={{ width: `${(activeBoss.health / activeBoss.maxHealth) * 100}%` }}
                        className="h-full bg-linear-to-r from-red-600 to-fuchsia-600 rounded-full flex items-center px-4 relative overflow-hidden"
                      >
                         <motion.div 
                           animate={{ x: ['100%', '-100%'] }} 
                           transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                           className="absolute inset-0 bg-white/20 skew-x-30"
                         />
                      </motion.div>
                    </div>
                  </div>

                  <div className="text-[14rem] animate-pulse-slow">
                    {activeBoss.emoji}
                  </div>

                  {/* Combat Actions */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl">
                    <CombatAction icon={Zap} label="Optimize Loop" desc="+15 DMG" />
                    <CombatAction icon={Shield} label="Sanitize Input" desc="Reflect ATK" />
                    <CombatAction icon={Target} label="Pattern Catch" desc="Critical CRT" />
                    <CombatAction icon={Flame} label="Unleash Flow" desc="3x Overload" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Console & Intel */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          <div className="glass rounded-[2rem] p-6 flex-1 flex flex-col gap-4 overflow-hidden">
             <div className="flex justify-between items-center shrink-0">
               <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                 <Terminal size={12} className="text-indigo-400" /> System Log
               </h4>
               <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
             </div>
             <div className="flex-1 bg-black/40 border border-white/5 rounded-xl p-4 font-mono text-xs text-indigo-300 flex flex-col gap-2 overflow-y-auto">
               {terminalLines.map((line, i) => (
                 <motion.div 
                   initial={{ opacity: 0, x: -5 }} 
                   animate={{ opacity: 1, x: 0 }} 
                   key={i}
                   className={cn(line.startsWith('!') ? 'text-red-400' : line.startsWith('>') ? 'text-emerald-400' : '')}
                 >
                   {line}
                 </motion.div>
               ))}
               <div className="animate-pulse">_</div>
             </div>
          </div>

          <div className="glass rounded-[2rem] p-6 space-y-4 shrink-0">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Boss Intel</h4>
            <div className="space-y-4">
              {activeBoss.moves.map(move => (
                <div key={move} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5 group hover:border-red-500/30 transition-all">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <AlertTriangle size={14} className="text-red-500" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-zinc-200 uppercase">{move}</p>
                    <p className="text-[9px] text-zinc-500 leading-none">Hazard: Memory Fragmentation</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-white/5">
              <p className="text-[10px] text-zinc-400 leading-relaxed italic">
                 “HaChazal: Use your recursions wisely. The hydra feeds on shallow logic.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CombatAction({ icon: Icon, label, desc }: any) {
  return (
    <button className="glass p-4 rounded-3xl text-left space-y-2 hover:border-indigo-500/50 hover:bg-white/5 transition-all group active:scale-95">
      <div className="text-indigo-400 group-hover:scale-110 transition-transform">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-xs font-black uppercase tracking-tighter">{label}</p>
        <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">{desc}</p>
      </div>
    </button>
  );
}
