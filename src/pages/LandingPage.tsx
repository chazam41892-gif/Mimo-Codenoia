import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Brain, Zap, Swords, Trophy, Terminal, ArrowRight, ShieldCheck, Github } from 'lucide-react';
import { cn } from '../lib/utils';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#020203] text-zinc-100 overflow-x-hidden font-sans">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] orb-glow blur-[120px] opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] orb-glow blur-[120px] opacity-10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(129,140,248,0.05)_0%,transparent_70%)]"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 h-20 px-8 flex items-center justify-between backdrop-blur-md border-b border-white/5 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center shadow-[0_0_20px_rgba(129,140,248,0.4)]">
            <Brain size={18} />
          </div>
          <span className="font-black text-xl italic tracking-tighter">CODENOIA</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-[10px] uppercase font-black tracking-widest text-zinc-400">
           <a href="#features" className="hover:text-white transition-colors">Neural Architecture</a>
           <a href="#evolution" className="hover:text-white transition-colors">Evolution Paths</a>
           <a href="#academy" className="hover:text-white transition-colors">Forge Academy</a>
        </div>
        <button 
          onClick={() => navigate('/')}
          className="bg-white text-black px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
        >
          Begin Ascent
        </button>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-20 px-8 flex flex-col items-center text-center max-w-5xl mx-auto space-y-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-black uppercase tracking-widest text-indigo-400">
             <Zap size={12} /> Dopamine-Driven Development
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none glow-text">
            FORGE YOUR<br />NEURAL CODE.
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            The coding academy for the modern mind. Evolve from a Spark Brain to a Cosmic Architect through microquests, AI coaching, and legendary boss battles.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 w-full justify-center"
        >
          <button 
            onClick={() => navigate('/')}
            className="group px-12 py-5 bg-indigo-500 hover:bg-indigo-400 rounded-3xl text-sm font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all shadow-[0_0_40px_rgba(129,140,248,0.2)]"
          >
            Enter The Forge <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-12 py-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-3xl text-sm font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all">
             Watch Trailer
          </button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="w-full mt-20 relative px-4"
        >
           <div className="absolute inset-0 bg-indigo-500/40 blur-[100px] -z-10 rounded-full scale-110"></div>
           <div className="glass rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden aspect-video">
             <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-30 mix-blend-overlay" />
             <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                <div className="text-center space-y-4">
                   <Terminal className="w-16 h-16 text-indigo-400 mx-auto animate-pulse" />
                   <p className="font-mono text-xs text-indigo-300 tracking-widest uppercase">Initializing Immersive Workspace...</p>
                </div>
             </div>
           </div>
        </motion.div>
      </header>

      {/* Features Grid */}
      <section id="features" className="py-40 px-8 max-w-7xl mx-auto space-y-20">
        <div className="text-center space-y-4">
           <h2 className="text-4xl font-black tracking-tight uppercase">NOT JUST ANOTHER APP.</h2>
           <p className="text-zinc-500 text-sm tracking-widest uppercase font-bold">15 interconnected systems designed for mastery.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <FeatureCard 
             icon={ShieldCheck} 
             title="Attempt First" 
             desc="Hints are earned through persistence. Our AI detects your struggle and guides, never reveals."
           />
           <FeatureCard 
             icon={Swords} 
             title="Boss Battles" 
             desc="Defeat the Callback Hydra or Async Phantom in high-stakes multi-concept trials."
           />
           <FeatureCard 
             icon={Zap} 
             title="Momentum Loops" 
             desc="Flow state is rewarded with XP multipliers and visual auras. No punitive streak systems."
           />
           <FeatureCard 
             icon={Brain} 
             title="Brain Evolution" 
             desc="Watch your symbolic neural architecture evolve from a Spark to a Cosmic Architect."
           />
           <FeatureCard 
             icon={Terminal} 
             title="Live Sandbox" 
             desc="Zero-config terminal. Run and break real code in an instant, safe interactive environment."
           />
           <FeatureCard 
             icon={Trophy} 
             title="GitHub Ready" 
             desc="Projects are for more than learning. They are for building. Export direct to your portfolio."
           />
        </div>
      </section>

      {/* Evolution Section */}
      <section id="evolution" className="py-40 bg-white/[0.02] border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-fuchsia-500/10 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
           <div className="space-y-8">
              <h2 className="text-5xl font-black tracking-tighter uppercase leading-[1.1]">EVOLVE YOUR<br />LOGIC CORE.</h2>
              <p className="text-zinc-400 leading-relaxed">
                 Traditional learning is boring because it lacks visual growth. At Codenoia, your skill is tied to the evolution of your Brain. Each XP milestone triggers a neural breakthrough.
              </p>
              <div className="space-y-4">
                 {['Spark Brain', 'Glow Brain', 'Lightning Brain', 'Cosmic Architect'].map((stage, i) => (
                   <div key={stage} className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[10px] font-black text-zinc-500 group-hover:bg-indigo-500 group-hover:text-white transition-all">0{i+1}</div>
                      <span className="font-bold tracking-tight text-zinc-300 uppercase">{stage}</span>
                      <div className="h-[1px] flex-1 bg-white/5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></div>
                   </div>
                 ))}
              </div>
           </div>
           <div className="relative aspect-square flex items-center justify-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-white/5 rounded-full scale-110 border-dashed"
              ></motion.div>
              <motion.div 
                animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="text-[15rem] relative z-10 filter drop-shadow-[0_0_60px_rgba(129,140,248,0.3)]"
              >
                🧠
              </motion.div>
              <div className="absolute inset-0 bg-indigo-500/10 blur-[100px] rounded-full"></div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-8 border-t border-white/5">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center text-[10px] font-black italic">CF</div>
              <span className="font-black text-sm tracking-tighter uppercase">Codenoia</span>
            </div>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-zinc-500">
               <a href="#" className="hover:text-white">Twitter</a>
               <a href="#" className="hover:text-white">Discord</a>
               <a href="#" className="hover:text-white">Github</a>
            </div>
            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">© 2024 CODENOIA SYSTEMS. ALL RIGHTS RESERVED.</p>
         </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }: any) {
  return (
    <div className="glass p-10 rounded-[3rem] space-y-6 hover:border-indigo-500/50 hover:bg-white/5 transition-all group">
       <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-500 group-hover:text-white transition-all shadow-[0_0_30px_rgba(129,140,248,0.1)]">
          <Icon size={28} />
       </div>
       <div className="space-y-2">
          <h3 className="text-xl font-bold tracking-tight uppercase">{title}</h3>
          <p className="text-zinc-500 text-sm leading-relaxed">{desc}</p>
       </div>
    </div>
  );
}
