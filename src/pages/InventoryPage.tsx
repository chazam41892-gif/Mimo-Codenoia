import { motion } from 'motion/react';
import { LayoutGrid, Sparkles, Wand2, Monitor, Mic, Music, Lock, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

interface Cosmetic {
  id: string;
  name: string;
  category: 'Aura' | 'Voice' | 'Theme' | 'Sound';
  description: string;
  icon: any;
  rarity: 'Common' | 'Rare' | 'Legendary' | 'Mythic';
  unlocked: boolean;
}

const COSMETICS: Cosmetic[] = [
  { id: 'default-aura', name: 'Neural Pulse', category: 'Aura', description: 'The faint glow of a growing mind.', icon: Sparkles, rarity: 'Common', unlocked: true },
  { id: 'electric-blue', name: 'Electric Blue', category: 'Aura', description: 'Surge with logical intensity.', icon: Sparkles, rarity: 'Rare', unlocked: true },
  { id: 'cosmic-void', name: 'Cosmic Void', category: 'Theme', description: 'The absolute silence of deep space.', icon: Monitor, rarity: 'Legendary', unlocked: false },
  { id: 'chazal-voice-1', name: 'Original Chazal', category: 'Voice', description: 'The default voice of the mentor.', icon: Mic, rarity: 'Common', unlocked: true },
  { id: 'syntax-whisper', name: 'Syntax Whisper', category: 'Voice', description: 'A soft, calming logic coach.', icon: Mic, rarity: 'Rare', unlocked: false },
  { id: 'lofi-forge', name: 'Lofi Forge', category: 'Sound', description: 'Productivity beats to code to.', icon: Music, rarity: 'Common', unlocked: false },
  { id: 'neon-drifter', name: 'Neon Drifter', category: 'Theme', description: 'Cyberpunk aesthetics for the forge.', icon: Monitor, rarity: 'Mythic', unlocked: false },
];

export default function InventoryPage() {
  const { activeCosmetic, setActiveCosmetic } = useStore();

  const categories = ['All', 'Aura', 'Voice', 'Theme', 'Sound'];

  return (
    <div className="space-y-12 pb-20">
      <header className="flex justify-between items-end">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
             <LayoutGrid size={24} className="text-indigo-400" />
             <h1 className="text-4xl font-black tracking-tight uppercase">Inventory</h1>
          </div>
          <p className="text-zinc-400 text-sm max-w-xl">
             Customize your forge experience. Unlocked through XP milestones, boss battles, and specific quest completions.
          </p>
        </div>
        <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
           {categories.map(cat => (
             <button key={cat} className="px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-colors">
               {cat}
             </button>
           ))}
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {COSMETICS.map(item => (
          <motion.div
            key={item.id}
            whileHover={{ y: -5 }}
            className={cn(
              "glass p-6 rounded-[2.5rem] flex flex-col gap-6 relative group overflow-hidden border-white/10",
              item.unlocked ? "cursor-pointer" : "opacity-40 grayscale pointer-events-none"
            )}
            onClick={() => item.unlocked && setActiveCosmetic(item.id)}
          >
            {/* Rarity Glow */}
            <div className={cn(
              "absolute top-0 right-0 w-24 h-24 blur-[40px] opacity-10 group-hover:opacity-30 transition-opacity -z-10",
              item.rarity === 'Mythic' ? "bg-red-500" : 
              item.rarity === 'Legendary' ? "bg-amber-400" : 
              item.rarity === 'Rare' ? "bg-indigo-500" : "bg-zinc-500"
            )}></div>

            <div className="flex justify-between items-start">
               <div className={cn(
                 "w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg",
                 item.rarity === 'Mythic' ? "bg-linear-to-br from-red-500 to-fuchsia-600 shadow-red-500/20" : 
                 item.rarity === 'Legendary' ? "bg-linear-to-br from-amber-400 to-orange-600 shadow-amber-500/20" : 
                 item.rarity === 'Rare' ? "bg-linear-to-br from-indigo-500 to-blue-600 shadow-indigo-500/20" : "bg-zinc-800 shadow-zinc-500/20"
               )}>
                 <item.icon size={20} />
               </div>
               <div className={cn(
                 "px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border",
                 item.rarity === 'Mythic' ? "text-red-400 border-red-500/20 bg-red-500/10" : 
                 item.rarity === 'Legendary' ? "text-amber-400 border-amber-500/20 bg-amber-500/10" : 
                 item.rarity === 'Rare' ? "text-indigo-400 border-indigo-500/20 bg-indigo-500/10" : "text-zinc-500 border-white/10 bg-white/5"
               )}>
                 {item.rarity}
               </div>
            </div>

            <div className="space-y-1">
               <div className="flex items-center gap-2">
                 <h3 className="font-bold text-sm tracking-tight">{item.name}</h3>
                 {activeCosmetic === item.id && <CheckCircle2 size={14} className="text-emerald-400" />}
               </div>
               <p className="text-[10px] text-zinc-500 leading-snug">{item.description}</p>
            </div>

            <div className="mt-auto pt-4 border-t border-white/5 flex justify-between items-center text-[9px] font-black uppercase tracking-[0.2em]">
               <span className="text-zinc-500">{item.category}</span>
               {item.unlocked ? (
                 <span className={cn(activeCosmetic === item.id ? "text-indigo-400" : "text-zinc-400")}>
                   {activeCosmetic === item.id ? "Equipped" : "Tap to Equip"}
                 </span>
               ) : (
                 <span className="flex items-center gap-1 text-zinc-600"><Lock size={10} /> Locked</span>
               )}
            </div>
          </motion.div>
        ))}

        {/* Empty Slot Demo */}
        <div className="glass p-6 rounded-[2.5rem] flex flex-col items-center justify-center border-dashed border-white/10 opacity-30">
           <Wand2 size={24} className="text-zinc-500 mb-2" />
           <p className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Locked Slot</p>
        </div>
      </div>
    </div>
  );
}
