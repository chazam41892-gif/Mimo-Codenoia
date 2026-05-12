import { motion } from 'motion/react';
import { Settings, User, Bell, Shield, Palette, Volume2, Globe, Save } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <Settings size={24} className="text-zinc-400" />
          <h1 className="text-4xl font-black tracking-tight uppercase">Forge Config</h1>
        </div>
        <p className="text-zinc-400 text-sm">
          Calibrate your neural interface and adjust the parameters of the HaChazal mentor.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <nav className="space-y-1">
          <SettingsNav icon={User} label="Profile Architecture" active />
          <SettingsNav icon={Palette} label="Visual Harmonics" />
          <SettingsNav icon={Volume2} label="Audio Feed" />
          <SettingsNav icon={Bell} label="Signal Priority" />
          <SettingsNav icon={Shield} label="Security Core" />
          <SettingsNav icon={Globe} label="Localization" />
        </nav>

        <main className="md:col-span-2 space-y-8">
          <section className="glass p-8 rounded-[2.5rem] space-y-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500">Mentor Personality</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold">Harshness Level</p>
                  <p className="text-xs text-zinc-500">HaChazal will challenge you more when failed.</p>
                </div>
                <input type="range" className="accent-indigo-500 bg-zinc-800" />
              </div>
              <div className="flex justify-between items-center">
                 <div>
                   <p className="text-sm font-bold">Encouragement Frequency</p>
                   <p className="text-xs text-zinc-500">Emotional reinforcement after persistent struggles.</p>
                 </div>
                 <div className="w-12 h-6 bg-indigo-500 rounded-full flex items-center px-1">
                   <div className="w-4 h-4 bg-white rounded-full translate-x-6"></div>
                 </div>
              </div>
            </div>
          </section>

          <section className="glass p-8 rounded-[2.5rem] space-y-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500">Neural Interface</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                 <div>
                   <p className="text-sm font-bold">ADHD Focus Mode</p>
                   <p className="text-xs text-zinc-500">Reduces visual noise and isolates current microquest.</p>
                 </div>
                 <div className="w-12 h-6 bg-zinc-700 rounded-full flex items-center px-1">
                   <div className="w-4 h-4 bg-white rounded-full"></div>
                 </div>
              </div>
              <div className="flex justify-between items-center">
                 <div>
                   <p className="text-sm font-bold">High-Dopamine Feedback</p>
                   <p className="text-xs text-zinc-500">Intensify visual and audio rewards for combos.</p>
                 </div>
                 <div className="w-12 h-6 bg-indigo-500 rounded-full flex items-center px-1">
                   <div className="w-4 h-4 bg-white rounded-full translate-x-6"></div>
                 </div>
              </div>
            </div>
          </section>

          <div className="flex justify-end gap-4">
            <button className="px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">
              Reset to Zero
            </button>
            <button className="px-8 py-3 bg-indigo-500 hover:bg-indigo-400 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-indigo-500/20 active:scale-95 transition-all">
              <Save size={14} /> Update Node
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

function SettingsNav({ icon: Icon, label, active }: any) {
  return (
    <button className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
      active ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" : "text-zinc-500 hover:bg-white/5 hover:text-zinc-300"
    )}>
      <Icon size={16} />
      {label}
    </button>
  );
}
