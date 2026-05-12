import { motion } from 'motion/react';
import { Trophy, Star, Medal, Sparkles, Shield, Rocket, Target, Users } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: any;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Divine';
  dateUnlocked?: string;
  progress?: number;
}

const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-burn', title: 'First Spark', description: 'Complete your first microquest.', icon: Sparkles, rarity: 'Common', dateUnlocked: '2 days ago' },
  { id: 'combo-king', title: 'Momentum Master', description: 'Reach a x10 combo multiplier.', icon: Medal, rarity: 'Rare' },
  { id: 'logic-shield', title: 'logic_shield.exe', description: 'Solve a Medium quest with zero hints.', icon: Shield, rarity: 'Epic' },
  { id: 'hydra-slayer', title: 'Hydra Slayer', description: 'Defeat the Bug Hydra boss.', icon: Trophy, rarity: 'Epic' },
  { id: 'cosmic-ascension', title: 'Cosmic Ascension', description: 'Reach the Cosmic Architect brain stage.', icon: Star, rarity: 'Divine' },
];

export default function AchievementsPage() {
  const { xp } = useStore();

  return (
    <div className="space-y-12 pb-20">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-2">
           <div className="flex items-center gap-3">
             <Trophy size={28} className="text-amber-400" />
             <h1 className="text-4xl font-black tracking-tight uppercase italic">The Great Hall</h1>
           </div>
           <p className="text-zinc-400 text-sm max-w-xl">
             A record of your breakthroughs and neural evolution. Every medal here was earned through persistence, logic, and struggle.
           </p>
        </div>
        <div className="flex gap-4">
           <HallStat label="Medals" value={12} icon={Medal} color="text-amber-400" />
           <HallStat label="Glory" value={xp} icon={Star} color="text-fuchsia-400" />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ACHIEVEMENTS.map(achievement => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "glass p-8 rounded-[3rem] relative overflow-hidden group transition-all duration-500",
              achievement.dateUnlocked ? "border-amber-500/20" : "opacity-30 grayscale saturate-0"
            )}
          >
            {/* Achievement Glow */}
            <div className={cn(
              "absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-10 transition-opacity -z-10",
              achievement.rarity === 'Divine' ? "bg-fuchsia-500" : 
              achievement.rarity === 'Epic' ? "bg-indigo-500" : 
              achievement.rarity === 'Rare' ? "bg-amber-400" : "bg-zinc-500"
            )}></div>

            <div className="flex justify-between items-start mb-6">
               <div className={cn(
                 "w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-xl",
                 achievement.dateUnlocked ? "bg-zinc-800 text-amber-400" : "bg-zinc-900 text-zinc-600"
               )}>
                 <achievement.icon size={32} />
               </div>
               <div className={cn(
                 "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest",
                 achievement.rarity === 'Divine' ? "text-fuchsia-400 border border-fuchsia-500/20" : 
                 achievement.rarity === 'Epic' ? "text-indigo-400 border border-indigo-500/20" : 
                 achievement.rarity === 'Rare' ? "text-amber-400 border border-amber-500/20" : "text-zinc-500 border border-white/5"
               )}>
                 {achievement.rarity}
               </div>
            </div>

            <div className="space-y-2">
               <h3 className="text-xl font-bold tracking-tight">{achievement.title}</h3>
               <p className="text-xs text-zinc-500 leading-relaxed">{achievement.description}</p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-[9px] font-black uppercase tracking-[0.2em]">
               {achievement.dateUnlocked ? (
                 <>
                   <span className="text-emerald-400">UNLOCKED</span>
                   <span className="text-zinc-500">{achievement.dateUnlocked}</span>
                 </>
               ) : (
                 <span className="text-zinc-600">IN PROGRESS • 45%</span>
               )}
            </div>
          </motion.div>
        ))}

        {/* Global Leaderboard Mini */}
        <div className="glass rounded-[3rem] p-8 flex flex-col gap-6">
           <div className="flex justify-between items-center">
              <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500">Global Standings</h3>
              <Users size={16} className="text-indigo-400" />
           </div>
           <div className="space-y-4">
              <LeaderboardRow rank={1} name="CyberRunner_42" xp="12,500" isMe={false} />
              <LeaderboardRow rank={2} name="NodeArch" xp="11,200" isMe={false} />
              <LeaderboardRow rank={3} name="ReactMage" xp="9,800" isMe={false} />
              <div className="h-[1px] bg-white/5"></div>
              <LeaderboardRow rank={142} name="YOU (Chazam)" xp="260" isMe={true} />
           </div>
           <button className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
              View Full Leaderboard <Rocket size={12} />
           </button>
        </div>
      </div>
    </div>
  );
}

function HallStat({ label, value, icon: Icon, color }: any) {
  return (
    <div className="glass px-6 py-3 rounded-2xl flex items-center gap-4 border-white/5 group hover:border-indigo-500/30 transition-all">
       <div className={cn("w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center transition-transform group-hover:scale-110", color)}>
          <Icon size={20} />
       </div>
       <div>
          <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest leading-none mb-1">{label}</p>
          <strong className="text-xl font-black tracking-tighter leading-none">{value}</strong>
       </div>
    </div>
  );
}

function LeaderboardRow({ rank, name, xp, isMe }: any) {
  return (
    <div className={cn("flex justify-between items-center", isMe ? "text-indigo-300 font-bold" : "text-zinc-400")}>
       <div className="flex items-center gap-3">
          <span className="text-[10px] font-black w-4">{rank}.</span>
          <span className="text-xs">{name}</span>
       </div>
       <span className="text-[10px] font-black">{xp} XP</span>
    </div>
  );
}
