import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Flame, Trophy, Sparkles, Zap, Target, Star, 
  ArrowRight, Activity, TrendingUp, Clock, GitBranch
} from 'lucide-react';
import { useStore } from '../store/useStore';
import brainStagesData from '../data/brain_stages.json';
import { BrainStage } from '../types';

interface StatTileProps {
  label: string;
  value: string | number;
  icon: any;
  color: string;
}

function StatTile({ label, value, icon: Icon, color }: StatTileProps) {
  return (
    <div className="glass p-5 rounded-3xl space-y-3 relative overflow-hidden group hover:scale-[1.02] transition-transform">
      <div className={`absolute top-0 right-0 w-20 h-20 opacity-10 blur-2xl -z-10 group-hover:opacity-20 transition-opacity ${color}`}></div>
      <div className="flex justify-between items-start">
        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{label}</p>
        <Icon size={16} className={color.replace('bg-', 'text-')} />
      </div>
      <strong className="text-3xl font-black block tracking-tighter">{value}</strong>
    </div>
  );
}

export default function DashboardPage() {
  const { xp, combo, streak } = useStore();
  const brainStages = brainStagesData as BrainStage[];
  const brain = [...brainStages].reverse().find(stage => xp >= stage.minXp) || brainStages[0];
  const nextBrain = brainStages[brainStages.indexOf(brain) + 1] || null;

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Welcome */}
      <section className="flex flex-col md:flex-row gap-8 items-end justify-between">
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-[0.3em] font-extrabold text-indigo-400">Master Level Dashboard</p>
          <h1 className="text-5xl font-black tracking-tight leading-none">WELCOME, BUILDER</h1>
          <p className="text-zinc-400 max-w-xl text-sm leading-relaxed">
            Your neural paths are strengthening. Today is a prime opportunity for a breakthrough. 
            The forge is hot, high-XP quests await.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full md:w-auto">
          <StatTile label="Total XP" value={xp} icon={Sparkles} color="bg-indigo-500" />
          <StatTile label="Momentum" value={`x${combo}`} icon={Flame} color="bg-fuchsia-500" />
          <StatTile label="Streak" value={`${streak}d`} icon={Zap} color="bg-amber-500" />
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8">
        {/* Brain Evolution Progress */}
        <section className="col-span-12 lg:col-span-8 space-y-6">
          <div className="glass rounded-[32px] p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] -z-10"></div>
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="shrink-0 relative">
                <motion.div 
                  className="text-9xl z-10 block"
                  animate={{ scale: [1, 1.05, 1], filter: ["blur(0px)", "blur(2px)", "blur(0px)"] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                >
                  {brain.icon}
                </motion.div>
                <div className="absolute inset-0 bg-indigo-500/30 blur-2xl rounded-full scale-125 -z-10"></div>
              </div>
              <div className="flex-1 space-y-6 w-full">
                <div className="space-y-1">
                  <h3 className="text-3xl font-black glow-text tracking-tighter uppercase">{brain.name}</h3>
                  <p className="text-zinc-400 text-sm">{brain.description}</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-zinc-500">Evolution Progress</span>
                    <span className="text-indigo-400">{xp} / {nextBrain ? nextBrain.minXp : 'MAX'} XP</span>
                  </div>
                  <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden border border-zinc-700/50">
                    <motion.div 
                      className="h-full bg-linear-to-r from-indigo-500 to-fuchsia-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((xp / (nextBrain?.minXp || 1500)) * 100, 100)}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </div>
                  <p className="text-[10px] text-zinc-500 italic">
                    {nextBrain ? `Next breakthrough: ${nextBrain.name}` : "You have reached the Cosmic Architect state."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass p-6 rounded-3xl space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400">Active Skill Path</h4>
                <GitBranch size={16} className="text-indigo-400" />
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-xl">🧙🏽‍♂️</div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">Frontend Mage</p>
                    <p className="text-[10px] text-zinc-500">Tier 2 • 65% Mastery</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className="text-[9px] bg-zinc-800 px-2 py-1 rounded">React Mastery</span>
                  <span className="text-[9px] bg-zinc-800 px-2 py-1 rounded">CSS Wizardry</span>
                </div>
                <Link to="/skill-tree" className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
                  View Skill Tree <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            <div className="glass p-6 rounded-3xl space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400">Recent Milestones</h4>
                <Trophy size={16} className="text-amber-400" />
              </div>
              <div className="space-y-3">
                <MilestoneItem label="First React State Saved" time="2h ago" xp={50} />
                <MilestoneItem label="Logic Loop Master" time="Yesterday" xp={100} />
                <MilestoneItem label="Clean Code Badge" time="3d ago" xp={75} />
              </div>
            </div>
          </div>
        </section>

        {/* System & Insights */}
        <section className="col-span-12 lg:col-span-4 space-y-6">
          <div className="glass rounded-[32px] p-6 space-y-6">
            <h2 className="text-xs font-black uppercase tracking-widest text-zinc-400">Forge Insights</h2>
            <div className="space-y-6">
              <InsightCard 
                icon={TrendingUp} 
                title="Pattern Recognition" 
                value="+12%" 
                desc="Your speed in solving 'Medium' difficulty logic puzzles has increased this week."
                color="text-emerald-400"
              />
              <InsightCard 
                icon={Clock} 
                title="Optimal Flow Window" 
                value="9:00 AM" 
                desc="You complete 40% more quests with zero hints during morning sessions."
                color="text-indigo-400"
              />
              <InsightCard 
                icon={Activity} 
                title="Debugging Resilience" 
                value="High" 
                desc="You average 4.2 attempts before requesting a hint. Persistence is high."
                color="text-fuchsia-400"
              />
            </div>
          </div>

          <div className="glass rounded-[32px] p-6 space-y-4 bg-linear-to-br from-indigo-500/10 to-transparent">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500 flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/30">⚔️</div>
            <h3 className="text-xl font-black">BOSS BATTLE DETECTED</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              The <strong>Bug Hydra</strong> has manifested in the React Skill Tree.
              Defeat it to unlock Tier 3 components and obtain the 'Aura of State'.
            </p>
            <Link to="/bosses" className="w-full py-3 bg-indigo-500 hover:bg-indigo-400 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-500/20 active:scale-95 flex items-center justify-center">
              Enter The Arena
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function MilestoneItem({ label, time, xp }: { label: string, time: string, xp: number }) {
  return (
    <div className="flex items-center justify-between group">
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 group-hover:scale-150 transition-transform"></div>
        <div>
          <p className="text-[11px] font-bold">{label}</p>
          <p className="text-[9px] text-zinc-500">{time}</p>
        </div>
      </div>
      <span className="text-[10px] font-black text-indigo-400">+{xp} XP</span>
    </div>
  );
}

function InsightCard({ icon: Icon, title, value, desc, color }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Icon size={14} className={color} />
          <h5 className="text-[10px] font-black uppercase text-zinc-300">{title}</h5>
        </div>
        <span className={`text-xs font-black ${color}`}>{value}</span>
      </div>
      <p className="text-[10px] text-zinc-500 leading-relaxed">{desc}</p>
    </div>
  );
}
