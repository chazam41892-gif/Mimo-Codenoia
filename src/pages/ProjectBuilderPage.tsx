import { motion } from 'motion/react';
import { Rocket, Code, Laptop, Smartphone, Bot, Bitcoin, Globe, ArrowRight, Layout, Database, Terminal } from 'lucide-react';
import { cn } from '../lib/utils';

interface Project {
  id: string;
  title: string;
  desc: string;
  icon: any;
  tech: string[];
  complexity: 'Beginner' | 'Intermediate' | 'Master';
  xp: number;
}

const PROJECTS: Project[] = [
  { id: 'todo', title: 'Neural Tasks', desc: 'A minimalist task manager with local persistence.', icon: Layout, tech: ['React', 'Zustand'], complexity: 'Beginner', xp: 200 },
  { id: 'bot', title: 'Forge Sentience', desc: 'Build a Discord bot that monitors your coding flow.', icon: Bot, tech: ['Node.js', 'Discord.js'], complexity: 'Intermediate', xp: 450 },
  { id: 'tracker', title: 'Void Tracker', desc: 'Real-time crypto analytics dashboard.', icon: Bitcoin, tech: ['React', 'D3.js', 'API'], complexity: 'Master', xp: 800 },
];

export default function ProjectBuilderPage() {
  return (
    <div className="space-y-12 pb-20">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <Rocket size={24} className="text-indigo-400" />
          <h1 className="text-4xl font-black tracking-tight uppercase italic">Proof of Build</h1>
        </div>
        <p className="text-zinc-400 text-sm max-w-2xl">
          Construct real-world applications. Every project completed is exportable to GitHub and serves as a permanent mark of your mastery.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {PROJECTS.map(project => (
          <motion.div
            key={project.id}
            whileHover={{ y: -5 }}
            className="glass p-8 rounded-[3rem] space-y-6 group hover:border-indigo-500/50 transition-all border-white/5"
          >
             <div className="flex justify-between items-start">
               <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  <project.icon size={28} />
               </div>
               <span className={cn(
                 "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border",
                 project.complexity === 'Master' ? "text-fuchsia-400 border-fuchsia-500/20 bg-fuchsia-500/10" : 
                 project.complexity === 'Intermediate' ? "text-amber-400 border-amber-500/20 bg-amber-500/10" : "text-emerald-400 border-emerald-500/20 bg-emerald-500/10"
               )}>
                 {project.complexity}
               </span>
             </div>

             <div className="space-y-2">
               <h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
               <p className="text-xs text-zinc-500 leading-relaxed line-clamp-3">{project.desc}</p>
             </div>

             <div className="flex flex-wrap gap-2">
               {project.tech.map(t => (
                 <span key={t} className="text-[9px] font-black uppercase tracking-widest text-zinc-400 bg-white/5 px-2 py-1 rounded-md border border-white/5">
                   {t}
                 </span>
               ))}
             </div>

             <div className="pt-6 border-t border-white/5 flex justify-between items-center">
               <div className="text-xs font-black text-indigo-400">+{project.xp} XP</div>
               <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-colors group">
                 Blueprint <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
               </button>
             </div>
          </motion.div>
        ))}

        <div className="glass p-8 rounded-[3rem] border-dashed border-white/10 flex flex-col items-center justify-center text-center space-y-4 opacity-50 group hover:opacity-100 transition-opacity">
           <Terminal size={32} className="text-zinc-600 group-hover:text-indigo-400 transition-colors" />
           <div className="space-y-1">
             <h4 className="text-sm font-bold">Custom Build</h4>
             <p className="text-[10px] text-zinc-500">Initialize a blank neural sandbox for your own experiment.</p>
           </div>
           <button className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-[9px] font-black uppercase tracking-widest transition-colors">
              Startup Prompt
           </button>
        </div>
      </div>
    </div>
  );
}
