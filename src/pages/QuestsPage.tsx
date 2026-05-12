import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, Sparkles, Terminal, HelpCircle, ShieldCheck, Trophy, Code, Search
} from 'lucide-react';
import { useStore } from '../store/useStore';
import lessonsData from '../data/lessons.json';
import { Quest } from '../types';
import CodeAssistant from '../components/CodeAssistant';

const LANGUAGES = ['All', 'Python', 'JavaScript', 'TypeScript', 'HTML/CSS', 'SQL', 'React', 'Node.js', 'Rust', 'Go'];

export default function QuestsPage() {
  const { 
    selectedLanguage, setSelectedLanguage, 
    selectedQuest, setSelectedQuest, 
    hintLevel, incrementHintLevel,
    attempts, failAttempt, completeQuest,
    coachMessage, setCoachMessage
  } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [isCelebrating, setIsCelebrating] = useState(false);

  const handleComplete = () => {
    setIsCelebrating(true);
    completeQuest();
    setCoachMessage("QUEST COMPLETE! Your forge grows stronger.");
    setTimeout(() => setIsCelebrating(false), 2000);
  };

  const quests = lessonsData as Quest[];
  const filteredQuests = quests.filter(q => {
    const matchesLanguage = selectedLanguage === 'All' || q.language === selectedLanguage;
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          q.prompt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLanguage && matchesSearch;
  });

  return (
    <div className="grid grid-cols-12 gap-6 h-full min-h-0">
      {/* Left Column: Quest Board */}
      <section className="col-span-12 lg:col-span-3 flex flex-col gap-4 min-h-0">
        <div className="flex justify-between items-center shrink-0">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Quest Board</h2>
          <div className="relative">
            <select 
              value={selectedLanguage} 
              onChange={e => setSelectedLanguage(e.target.value)}
              className="text-[10px] bg-zinc-800 px-2 py-1 rounded border border-zinc-700 outline-none appearance-none pr-6"
            >
              {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
            <ChevronRight className="absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-500 rotate-90 pointer-events-none" />
          </div>
        </div>
        
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-500" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search quests..."
            className="w-full text-[10px] bg-zinc-800 pl-8 pr-3 py-1.5 rounded border border-zinc-700 outline-none text-zinc-100 placeholder:text-zinc-600"
          />
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-hide">
          <AnimatePresence mode="popLayout">
            {filteredQuests.map(quest => (
              <motion.div
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={quest.id}
                onClick={() => setSelectedQuest(quest)}
                className={`quest-card-item ${selectedQuest.id === quest.id ? 'border-l-indigo-500 bg-indigo-500/5' : 'border-l-transparent opacity-60 hover:opacity-100'}`}
              >
                <div className="flex gap-2 mb-2">
                  <span className="text-[9px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded font-bold uppercase">{quest.type}</span>
                  <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-bold uppercase">{quest.difficulty}</span>
                </div>
                <h3 className="text-sm font-bold mb-1">{quest.title}</h3>
                <p className="text-[11px] text-zinc-400 leading-relaxed mb-3 line-clamp-2">{quest.prompt}</p>
                <div className="flex justify-between items-center">
                  <div className="text-xs font-black text-indigo-400">+{quest.xp} XP</div>
                  {selectedQuest.id === quest.id && <Sparkles size={12} className="text-indigo-400 animate-pulse" />}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Center Column: Sandbox & Coach */}
      <section className="col-span-12 lg:col-span-6 flex flex-col gap-6 min-h-0">
        <div className="flex-1 terminal-bg glass rounded-3xl p-5 relative flex flex-col overflow-hidden glow-border">
          <div className="flex items-center gap-2 mb-4 shrink-0 border-b border-white/5 pb-3">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50"></div>
            <span className="ml-4 text-[10px] text-zinc-500 tracking-widest uppercase font-mono">{selectedQuest.language.toLowerCase()}.forge</span>
          </div>
          <div className="flex-1 font-mono text-sm leading-relaxed text-indigo-300 overflow-y-auto">
            <div className="space-y-1">
              <p className="text-fuchsia-400"># TODO: {selectedQuest.title}</p>
              <div className="relative">
                <pre className="whitespace-pre-wrap">{selectedQuest.starterCode}</pre>
              </div>
            </div>
            
            <AnimatePresence>
              {hintLevel > selectedQuest.hints.length && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6 pt-6 border-t border-indigo-500/20"
                >
                  <p className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-2">Solution Unlocked</p>
                  <pre className="p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-xl text-indigo-100 whitespace-pre-wrap">{selectedQuest.solution}</pre>
                </motion.div>
              )}
            </AnimatePresence>

            <CodeAssistant code={selectedQuest.starterCode} context={selectedQuest.prompt} language={selectedQuest.language} difficulty={selectedQuest.difficulty} />
          </div>
          
          <div className="absolute bottom-5 right-5">
            <button 
              onClick={failAttempt}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-500/40 transition-all active:scale-95 flex items-center gap-2"
            >
              <Terminal className="w-4 h-4" />
              Execute Script
            </button>
          </div>
        </div>

        <div className="h-44 glass rounded-3xl p-5 flex gap-5 items-start shrink-0 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl -z-10"></div>
          <div className="w-16 h-16 shrink-0 rounded-2xl bg-linear-to-br from-indigo-500 to-fuchsia-600 flex items-center justify-center text-3xl shadow-xl shadow-indigo-500/20">
            🧙🏽‍♂️
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black uppercase text-indigo-400 tracking-tighter">HaChazal Coach</h3>
              <div className="flex gap-2">
                <button 
                  onClick={() => setCoachMessage('One move only: read the error, name the problem, change one line. That is how builders escape paralysis.')}
                  className="text-[9px] font-bold uppercase px-3 py-1 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
                >
                  I'm Stuck
                </button>
                <button 
                  onClick={incrementHintLevel}
                  disabled={attempts === 0 && hintLevel === 0}
                  className="text-[9px] font-bold uppercase px-3 py-1 bg-indigo-500 text-white rounded-lg border border-indigo-400 shadow-lg shadow-indigo-500/20 hover:bg-indigo-400 disabled:opacity-30 transition-all"
                >
                  Unlock Hint
                </button>
                <motion.div
                  animate={isCelebrating ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <button 
                    onClick={handleComplete}
                    className="text-[9px] font-bold uppercase px-3 py-1 bg-fuchsia-600 text-white rounded-lg border border-fuchsia-500 shadow-lg shadow-fuchsia-500/20 hover:bg-fuchsia-500 transition-all"
                  >
                    Complete
                  </button>
                </motion.div>
              </div>
            </div>
            <p className="text-sm italic text-zinc-300 leading-snug font-medium line-clamp-3">“{coachMessage}”</p>
          </div>
        </div>
      </section>

      {/* Right Column: Mini Info */}
      <section className="col-span-12 lg:col-span-3 flex flex-col gap-6 min-h-0">
        <div className="glass rounded-3xl p-6 space-y-4">
          <h2 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Quest Info</h2>
          <div className="space-y-4">
            <div>
              <p className="text-[10px] uppercase font-bold text-zinc-500 mb-1">Language</p>
              <p className="text-sm font-bold text-indigo-400">{selectedQuest.language}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-zinc-500 mb-1">XP Potential</p>
              <p className="text-sm font-bold text-indigo-400">{selectedQuest.xp} XP base</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-zinc-500 mb-1">Attempts</p>
              <p className="text-sm font-bold text-zinc-100">{attempts}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-zinc-500 mb-1">Hints Used</p>
              <p className="text-sm font-bold text-zinc-100">{hintLevel} / {selectedQuest.hints.length + 1}</p>
            </div>
          </div>
        </div>

        <div className="flex-1 glass rounded-3xl p-5 flex flex-col gap-3">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 underline decoration-indigo-500/50 underline-offset-4">Forge Rules</h3>
          <ul className="space-y-2 text-[10px] text-zinc-400 list-disc pl-4">
            <li>Try before you hint. Effort is the fuel of change.</li>
            <li>Failure is data. Debugging is the highest form of learning.</li>
            <li>Combos reward flow. Consecutive wins multuply XP.</li>
            <li>HaChazal sees your struggle and respects it.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
