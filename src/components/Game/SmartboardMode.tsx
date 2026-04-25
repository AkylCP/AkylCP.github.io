import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Flag, Users, ShieldAlert, CheckCircle2, Lock } from 'lucide-react';
import { cn, Subject, Question } from '../../types';
import { QUESTIONS } from '../../questions';

interface SmartboardModeProps {
  language: 'KG' | 'RU' | 'EN';
  subject: Subject;
  onBack: () => void;
}

interface PlayerState {
  id: number;
  score: number;
  currentIndex: number;
  isLocked: boolean;
  lockTime: number;
  isFinished: boolean;
}

export default function SmartboardMode({ language, subject, onBack }: SmartboardModeProps) {
  const [numPlayers, setNumPlayers] = useState<2 | 3 | 4>(2);
  const [isStarted, setIsStarted] = useState(false);
  const [winner, setWinner] = useState<number | null>(null);
  
  const activeQuestions = QUESTIONS.filter(q => q.subject === subject);
  const totalQ = activeQuestions.length;

  const [players, setPlayers] = useState<PlayerState[]>([]);

  useEffect(() => {
    if (isStarted) {
      setPlayers(
        Array.from({ length: numPlayers }).map((_, i) => ({
          id: i + 1,
          score: 0,
          currentIndex: 0,
          isLocked: false,
          lockTime: 0,
          isFinished: false
        }))
      );
    }
  }, [isStarted, numPlayers]);

  const handleAnswer = (playerId: number, optionIdx: number) => {
    setPlayers(prev => prev.map(p => {
      if (p.id !== playerId || p.isLocked || p.isFinished) return p;

      const isCorrect = optionIdx === activeQuestions[p.currentIndex].correctAnswer;
      
      if (isCorrect) {
        const nextIndex = p.currentIndex + 1;
        const finished = nextIndex >= totalQ;
        if (finished && winner === null) setWinner(p.id);
        
        return {
          ...p,
          score: p.score + 100,
          currentIndex: nextIndex,
          isFinished: finished
        };
      } else {
        // Lock player for 2 seconds
        return {
          ...p,
          isLocked: true,
          lockTime: 2
        };
      }
    }));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setPlayers(prev => prev.map(p => {
        if (p.isLocked) {
          const nextTime = Math.max(0, p.lockTime - 1);
          return { ...p, lockTime: nextTime, isLocked: nextTime > 0 };
        }
        return p;
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!isStarted) {
    return (
      <div className="h-full flex items-center justify-center">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="glass p-12 rounded-[3.5rem] text-center max-w-2xl w-full"
        >
          <Users className="w-20 h-20 text-[#D4AF37] mx-auto mb-8" />
          <h2 className="text-4xl font-serif font-bold mb-4">Smartboard Mode</h2>
          <p className="text-gray-400 mb-10">Select the number of participants for the split-screen competition.</p>
          
          <div className="grid grid-cols-3 gap-6 mb-12">
            {[2, 3, 4].map((n) => (
              <button
                key={n}
                onClick={() => setNumPlayers(n as any)}
                className={cn(
                  "p-8 rounded-3xl glass transition-all border-none text-3xl font-black",
                  numPlayers === n ? "glass-gold text-white" : "text-gray-500 hover:text-white"
                )}
              >
                {n}
              </button>
            ))}
          </div>

          <button 
            onClick={() => setIsStarted(true)}
            className="w-full py-5 bg-[#D4AF37] text-white rounded-3xl font-bold text-xl hover:bg-[#B8962D]"
          >
            START COMPETITION
          </button>
          <button onClick={onBack} className="mt-4 text-gray-500 hover:text-white transition-colors">Go Back</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
       <header className="flex justify-between items-center mb-6 px-4">
          <button onClick={() => setIsStarted(false)} className="text-gray-400 flex items-center gap-2">
            <ChevronLeft /> Exit
          </button>
          <div className="glass px-4 py-1 rounded-full uppercase tracking-tighter text-xs font-black text-[#D4AF37]">
            Participants Racing: {numPlayers}
          </div>
          <div className="w-10 h-10" />
       </header>

       <div className={cn(
         "flex-1 grid gap-4 overflow-hidden",
         numPlayers === 2 ? "grid-cols-2" : numPlayers === 3 ? "grid-cols-3" : "grid-cols-2 grid-rows-2"
       )}>
          {players.map((p) => (
            <div key={p.id} className={cn(
              "glass rounded-3xl p-6 flex flex-col relative overflow-hidden transition-all duration-500",
              p.isFinished && "ring-4 ring-green-500 bg-green-500/10",
              p.isLocked && "opacity-80"
            )}>
               <div className="flex justify-between items-center mb-6">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-bold">P{p.id}</div>
                    <div className="h-2 w-32 bg-white/5 rounded-full overflow-hidden">
                       <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(p.currentIndex / totalQ) * 100}%` }}
                          className="h-full bg-[#D4AF37]" 
                       />
                    </div>
                 </div>
                 <div className="font-mono text-[#D4AF37] font-bold">{p.score} pts</div>
               </div>

               {p.isFinished ? (
                 <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <CheckCircle2 className="w-20 h-20 text-green-500 mb-4" />
                    <h3 className="text-3xl font-serif font-bold">Finished!</h3>
                    {winner === p.id && <p className="text-[#D4AF37] font-black uppercase mt-2 tracking-widest text-sm">Winner</p>}
                 </div>
               ) : (
                 <div className="flex-1 flex flex-col gap-4">
                   <div className="glass p-5 rounded-2xl flex-1 flex items-center justify-center text-center">
                      <p className="text-xl font-medium leading-relaxed">{activeQuestions[p.currentIndex]?.question}</p>
                   </div>
                   <div className="grid grid-cols-2 gap-3">
                      {activeQuestions[p.currentIndex]?.options.map((opt, idx) => (
                        <button
                          key={idx}
                          disabled={p.isLocked}
                          onClick={() => handleAnswer(p.id, idx)}
                          className="glass p-4 rounded-xl text-left text-sm font-semibold transition-all hover:bg-white/10 active:scale-95 disabled:opacity-50"
                        >
                           <span className="text-[#D4AF37] mr-2">{String.fromCharCode(65 + idx)})</span> {opt}
                        </button>
                      ))}
                   </div>
                 </div>
               )}

               <AnimatePresence>
                 {p.isLocked && (
                   <motion.div 
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     exit={{ opacity: 0 }}
                     className="absolute inset-0 bg-red-600/40 backdrop-blur-sm flex flex-col items-center justify-center z-20"
                   >
                      <Lock className="w-16 h-16 text-white mb-4 animate-bounce" />
                      <span className="text-3xl font-bold text-white tracking-widest">LOCKED {p.lockTime}s</span>
                   </motion.div>
                 )}
               </AnimatePresence>
            </div>
          ))}
       </div>
    </div>
  );
}
