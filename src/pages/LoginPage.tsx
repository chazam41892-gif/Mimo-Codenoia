import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Brain, Lock, User, Mail, Sparkles, ArrowRight, Github } from 'lucide-react';
import { cn } from '../lib/utils';

export default function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#020203] flex items-center justify-center p-6 relative overflow-hidden">
       {/* Orbs */}
       <div className="absolute top-0 right-0 w-[500px] h-[500px] orb-glow blur-[120px] opacity-20 -z-10"></div>
       <div className="absolute bottom-0 left-0 w-[500px] h-[500px] orb-glow blur-[120px] opacity-10 -z-10"></div>

       <motion.div 
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         className="w-full max-w-md space-y-10"
       >
          <div className="text-center space-y-3">
             <div className="w-12 h-12 rounded-xl bg-indigo-500 mx-auto flex items-center justify-center text-white shadow-[0_0_20px_rgba(129,140,248,0.4)] mb-4">
                <Brain size={24} />
             </div>
             <h1 className="text-4xl font-black tracking-tighter italic uppercase text-white">Neural Ascent</h1>
             <p className="text-zinc-500 text-sm font-medium tracking-tight">Sync your mind with the Great Forge.</p>
          </div>

          <div className="glass p-8 rounded-[3rem] space-y-6 bg-white/[0.02]">
             <div className="space-y-4">
                <div className="relative">
                   <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                   <input 
                     type="text" 
                     placeholder="Builder Name" 
                     className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                   />
                </div>
                <div className="relative">
                   <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                   <input 
                     type="password" 
                     placeholder="Neuro-Key" 
                     className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                   />
                </div>
             </div>

             <button 
               onClick={() => navigate('/')}
               className="w-full py-5 bg-indigo-500 hover:bg-indigo-400 rounded-3xl text-sm font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-indigo-500/20 active:scale-[0.98] flex items-center justify-center gap-2"
             >
               Initialize Core <ArrowRight size={18} />
             </button>

             <div className="flex items-center gap-4 py-2">
                <div className="h-[1px] flex-1 bg-white/5"></div>
                <span className="text-[10px] font-black uppercase text-zinc-600 tracking-widest">Connect Outer Link</span>
                <div className="h-[1px] flex-1 bg-white/5"></div>
             </div>

             <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all text-xs font-bold">
                   <Github size={16} /> GitHub
                </button>
                <button className="flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all text-xs font-bold">
                   <Mail size={16} /> Google
                </button>
             </div>
          </div>

          <p className="text-center text-[10px] uppercase font-black tracking-widest text-zinc-600">
             New Builder? <span className="text-indigo-400 cursor-pointer hover:underline">Register neural-ID</span>
          </p>
       </motion.div>
    </div>
  );
}
