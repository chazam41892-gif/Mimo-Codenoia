import { motion, AnimatePresence } from 'motion/react';
import { Mic, Volume2, Headphones, Sparkles, Brain, Radio, MessageSquare, Play, Square } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useStore } from '../store/useStore';

// Define the Web Speech API types
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: (event: any) => void;
  onerror: (event: any) => void;
  onend: () => void;
}

declare global {
  interface Window {
    SpeechRecognition: { new (): SpeechRecognition };
    webkitSpeechRecognition: { new (): SpeechRecognition };
  }
}

export default function VoiceModePage() {
  const [isActive, setIsActive] = useState(false);
  const [transcript, setTranscript] = useState('');
  const navigate = useNavigate();
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const { setCoachMessage } = useStore();

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            currentTranscript += event.results[i][0].transcript;
          }
        }
        if (currentTranscript) {
          setTranscript(currentTranscript);
          handleCommand(currentTranscript);
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error', event);
        setIsActive(false);
      };

      recognitionRef.current.onend = () => {
        if (isActive) recognitionRef.current?.start();
      };
    }
  }, []);

  useEffect(() => {
    if (isActive && recognitionRef.current) {
      recognitionRef.current.start();
    } else if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }, [isActive]);

  const handleCommand = (text: string) => {
    const lowerText = text.toLowerCase().trim();
    if (lowerText.includes('go to quests')) {
      navigate('/quests');
      setCoachMessage("Navigating to the Quests forge.");
    } else if (lowerText.includes('go to dashboard')) {
      navigate('/');
      setCoachMessage("Returning to the dashboard.");
    } else if (lowerText.includes('skill tree')) {
      navigate('/skill-tree');
      setCoachMessage("Opening the Skill Tree.");
    }
    // Add more command logic here
  };

  return (
    <div className="h-full flex flex-col items-center justify-center max-w-4xl mx-auto space-y-12">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-black uppercase tracking-widest text-indigo-400">
           <Radio size={12} className={cn(isActive && "animate-pulse")} /> Neural Link Ready
        </div>
        <h1 className="text-5xl font-black tracking-tight leading-none uppercase italic">Voice Coach Mode</h1>
        <p className="text-zinc-400 text-sm max-w-lg mx-auto">
          HaChazal can now speak with you. Use voice guidance for body-doubling sessions, live debugging help, or deep focus meditation.
        </p>
      </header>

      <div className="relative">
         {/* Central Visualizer */}
         <div className="w-80 h-80 rounded-full flex items-center justify-center relative">
            <div className="absolute inset-0 bg-indigo-500/10 blur-[80px] rounded-full scale-110"></div>
            
            <AnimatePresence>
               {isActive && (
                 <>
                   <motion.div 
                     initial={{ scale: 0.8, opacity: 0 }}
                     animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                     transition={{ repeat: Infinity, duration: 2 }}
                     className="absolute inset-0 border-2 border-indigo-500/20 rounded-full"
                   />
                   <motion.div 
                     initial={{ scale: 0.8, opacity: 0 }}
                     animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] }}
                     transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
                     className="absolute inset-0 border border-fuchsia-500/20 rounded-full"
                   />
                 </>
               )}
            </AnimatePresence>

            <motion.div 
              animate={isActive ? { scale: [1, 1.05, 1] } : {}}
              transition={{ repeat: Infinity, duration: 1 }}
              className={cn(
                "w-48 h-48 rounded-[3rem] bg-linear-to-br from-indigo-500 to-fuchsia-600 flex items-center justify-center text-8xl shadow-2xl transition-all",
                isActive ? "shadow-indigo-500/40" : "grayscale opacity-50"
              )}
            >
              🧙🏽‍♂️
            </motion.div>
         </div>
      </div>

      <div className="flex flex-col items-center gap-8 w-full max-w-xl">
         <div className="flex gap-4">
            <button 
              onClick={() => setIsActive(!isActive)}
              className={cn(
                "px-12 py-5 rounded-3xl text-sm font-black uppercase tracking-[0.2em] flex items-center gap-3 transition-all active:scale-95",
                isActive 
                  ? "bg-red-500 hover:bg-red-400 text-white shadow-xl shadow-red-500/20" 
                  : "bg-white text-black hover:bg-zinc-200 shadow-xl"
              )}
            >
              {isActive ? <Square size={18} /> : <Play size={18} />}
              {isActive ? "Sever Link" : "Initialize Audio"}
            </button>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            <VoiceConfig icon={Brain} label="Focus Sync" active />
            <VoiceConfig icon={Headphones} label="Spatial Mode" />
            <VoiceConfig icon={MessageSquare} label="Live Chat" />
         </div>
         
         <AnimatePresence>
           {isActive && (
             <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-center italic text-zinc-400 text-sm font-medium"
             >
               “HaChazal: I am listening. Describe the logic error where it hurts most.”
             </motion.div>
           )}
         </AnimatePresence>
      </div>
    </div>
  );
}

function VoiceConfig({ icon: Icon, label, active }: any) {
  return (
    <button className={cn(
      "p-4 rounded-3xl flex flex-col items-center gap-2 border transition-all hover:bg-white/5",
      active ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400" : "bg-white/5 border-white/5 text-zinc-500"
    )}>
      <Icon size={20} />
      <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
    </button>
  );
}


