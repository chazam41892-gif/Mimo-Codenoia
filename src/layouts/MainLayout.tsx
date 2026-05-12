import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, Sword, GitBranch, Trophy, Settings, 
  Menu, X, Sparkles, Brain, Skull, LayoutGrid,
  Rocket, Mic, Users
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';
import brainStagesData from '../data/brain_stages.json';
import { BrainStage } from '../types';

interface SidebarItemProps {
  to: string;
  icon: any;
  label: string;
  active?: boolean;
}

function SidebarItem({ to, icon: Icon, label, active }: SidebarItemProps) {
  return (
    <Link 
      to={to}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
        active 
          ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-[0_0_15px_rgba(129,140,248,0.1)]" 
          : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
      )}
    >
      <Icon size={18} className={cn("transition-transform group-hover:scale-110", active && "text-indigo-400")} />
      <span className="text-[11px] font-black tracking-widest uppercase">{label}</span>
    </Link>
  );
}

export default function MainLayout({ children }: { children: ReactNode }) {
  const { xp, isSidebarOpen, toggleSidebar } = useStore();
  const location = useLocation();
  const brainStages = brainStagesData as BrainStage[];
  const brain = [...brainStages].reverse().find(stage => xp >= stage.minXp) || brainStages[0];

  return (
    <div className="fixed inset-0 bg-[#020203] text-zinc-100 font-sans selection:bg-indigo-500 selection:text-white flex overflow-hidden">
      {/* Background Orbs */}
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] orb-glow blur-[100px] -z-10 opacity-20 pointer-events-none"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] orb-glow blur-[100px] -z-10 opacity-10 pointer-events-none"></div>

      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-[#050507]/80 backdrop-blur-3xl border-r border-white/5 transition-transform duration-300 transform lg:relative lg:translate-x-0",
          !isSidebarOpen && "-translate-x-full lg:hidden"
        )}
      >
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center justify-between mb-10">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white shadow-[0_0_20px_rgba(129,140,248,0.4)]">
                <Brain size={18} />
              </div>
              <span className="font-black tracking-tighter text-lg italic">CODENOIA</span>
            </Link>
            <button onClick={toggleSidebar} className="lg:hidden text-zinc-500">
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 space-y-1.5 capitalize">
            <SidebarItem to="/" icon={Home} label="Dashboard" active={location.pathname === "/"} />
            <SidebarItem to="/quests" icon={Sword} label="Quest Board" active={location.pathname === "/quests"} />
            <SidebarItem to="/bosses" icon={Skull} label="Boss Arena" active={location.pathname === "/bosses"} />
            <SidebarItem to="/skill-tree" icon={GitBranch} label="Skill Trees" active={location.pathname === "/skill-tree"} />
            <SidebarItem to="/projects" icon={Rocket} label="Project Builder" active={location.pathname === "/projects"} />
            <SidebarItem to="/voice" icon={Mic} label="Voice Mode" active={location.pathname === "/voice"} />
            
            <div className="py-2">
               <div className="h-[1px] w-full bg-white/5"></div>
            </div>

            <SidebarItem to="/inventory" icon={LayoutGrid} label="Inventory" active={location.pathname === "/inventory"} />
            <SidebarItem to="/community" icon={Users} label="Community" active={location.pathname === "/community"} />
            <SidebarItem to="/hall-of-fame" icon={Trophy} label="Great Hall" active={location.pathname === "/hall-of-fame"} />
            <SidebarItem to="/settings" icon={Settings} label="Forge Config" active={location.pathname === "/settings"} />
          </nav>

          <div className="mt-auto pt-6 border-t border-white/5">
            <div className="glass p-4 rounded-2xl flex items-center gap-4 relative overflow-hidden group transition-all hover:bg-white/[0.05]">
              <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-3xl filter drop-shadow-[0_0_8px_rgba(129,140,248,0.3)]">{brain.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest truncate">{brain.name}</p>
                <div className="w-full h-1 bg-zinc-800 rounded-full mt-1.5 overflow-hidden">
                  <motion.div 
                    className="h-full bg-indigo-500 shadow-[0_0_8px_rgba(129,140,248,0.5)]" 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((xp / (brain.minXp + 500)) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-0 relative">
        <header className="h-16 flex items-center justify-between px-8 border-b border-white/5 shrink-0 z-40 backdrop-blur-md bg-black/5">
          <button onClick={toggleSidebar} className="lg:hidden text-zinc-500">
            <Menu size={20} />
          </button>
          <div className="flex-1"></div>
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-4">
               <div className="flex items-center gap-2 text-zinc-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span className="text-[9px] font-black uppercase tracking-widest">Neural Link Active</span>
               </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-xl bg-white/5 border border-white/10 shadow-inner group transition-all hover:bg-white/10">
              <Sparkles size={14} className="text-amber-400 group-hover:rotate-12 transition-transform" />
              <span className="text-xs font-black tracking-tight">{xp} XP</span>
            </div>
            <Link to="/login" className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-xs font-black hover:bg-indigo-500 transition-all text-indigo-400 hover:text-white">
              C
            </Link>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full max-w-7xl mx-auto"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
