import { motion } from 'motion/react';
import { Users, Swords, MessageSquare, Map, Shield, Award, Search, TrendingUp } from 'lucide-react';
import { cn } from '../lib/utils';

interface Guild {
  name: string;
  desc: string;
  members: number;
  xp: string;
  rank: number;
}

const GUILDS: Guild[] = [
  { name: 'JavaScript Mages', desc: 'Masters of the asynchronous void. We optimize the DOM for glory.', members: 420, xp: '1.2M', rank: 1 },
  { name: 'Rust Survivors', desc: 'Memory safety or death. Living on the edge of zero-cost abstractions.', members: 156, xp: '890k', rank: 2 },
  { name: 'Python Pythons', desc: 'Indentation is life. Scripting the future one line at a time.', members: 630, xp: '850k', rank: 3 },
];

export default function CommunityPage() {
  return (
    <div className="space-y-12 pb-20">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-zinc-100 italic">
        <div className="space-y-2 not-italic">
          <div className="flex items-center gap-3">
             <Users size={24} className="text-indigo-400" />
             <h1 className="text-4xl font-black tracking-tight uppercase italic">Guilds & Clans</h1>
          </div>
          <p className="text-zinc-400 text-sm max-w-xl">
             You are not building alone. Join a guild, participate in team boss battles, and ascend the planetary rankings together.
          </p>
        </div>
        <div className="relative w-full md:w-64">
           <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
           <input 
             type="text" 
             placeholder="Search Guilds..."
             className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-xs focus:outline-none focus:border-indigo-500/50 transition-all font-bold tracking-tight"
           />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 space-y-8">
           <h2 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Top Tier Guilds</h2>
           <div className="grid grid-cols-1 gap-6">
              {GUILDS.map(guild => (
                <motion.div 
                  key={guild.name}
                  whileHover={{ scale: 1.01 }}
                  className="glass p-6 rounded-3xl flex items-center gap-8 group hover:bg-white/5 transition-all cursor-pointer"
                >
                   <div className="w-20 h-20 shrink-0 rounded-2xl bg-linear-to-br from-indigo-500/20 to-fuchsia-500/20 flex flex-col items-center justify-center border border-white/5">
                      <span className="text-2xl font-black italic">{guild.name.charAt(0)}</span>
                      <span className="text-[8px] font-black text-zinc-500">RANK {guild.rank}</span>
                   </div>
                   <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                         <h3 className="text-lg font-bold tracking-tight group-hover:text-indigo-400 transition-colors uppercase">{guild.name}</h3>
                         <div className="flex gap-4">
                            <div className="text-center">
                               <p className="text-[8px] font-black text-zinc-500 uppercase">Members</p>
                               <p className="text-xs font-bold">{guild.members}</p>
                            </div>
                            <div className="text-center">
                               <p className="text-[8px] font-black text-zinc-500 uppercase">Season XP</p>
                               <p className="text-xs font-bold text-indigo-400">{guild.xp}</p>
                            </div>
                         </div>
                      </div>
                      <p className="text-xs text-zinc-500 leading-relaxed">{guild.desc}</p>
                   </div>
                </motion.div>
              ))}
           </div>
        </section>

        <section className="space-y-8">
          <div className="glass p-8 rounded-[3rem] space-y-6">
             <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                <Swords size={12} className="text-red-500" /> Active Guild Ops
             </h3>
             <div className="space-y-4">
                <OpCard title="Operation: Mainframe Meltdown" time="4h left" />
                <OpCard title="Bug Hydra Global Raid" time="Starts in 12h" />
                <OpCard title="Logic Loop Sprint" time="Ongoing" active />
             </div>
             <button className="w-full py-4 bg-indigo-500 hover:bg-indigo-400 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-500/20">
                Join Operation
             </button>
          </div>

          <div className="glass p-8 rounded-[3rem] space-y-4 bg-linear-to-br from-amber-500/5 to-transparent">
             <TrendingUp size={24} className="text-amber-400" />
             <h4 className="text-sm font-black uppercase tracking-widest">Rising Stars</h4>
             <div className="space-y-3">
                {['MetaMancers', 'AsyncNinjas', 'GoGophers'].map(name => (
                  <div key={name} className="flex justify-between items-center text-[11px] font-bold text-zinc-400">
                     <span>{name}</span>
                     <span className="text-emerald-400">+12% growth</span>
                  </div>
                ))}
             </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function OpCard({ title, time, active }: any) {
  return (
    <div className={cn("p-4 rounded-2xl border transition-all", active ? "bg-indigo-500/10 border-indigo-500/20" : "bg-white/5 border-white/5")}>
       <p className="text-xs font-bold leading-tight mb-1">{title}</p>
       <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{time}</p>
    </div>
  );
}
