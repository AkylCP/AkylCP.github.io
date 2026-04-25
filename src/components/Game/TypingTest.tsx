import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Keyboard, Timer, Zap, Trophy, RefreshCcw } from 'lucide-react';
import { cn } from '../../types';

const SAMPLE_TEXT = "Akylman Presidential School is a premier educational institution in the Kyrgyz Republic, focusing on innovation, technology, and leadership. Our students are the future of the nation.";

export default function TypingTest({ language, onBack }: { language: string; onBack: () => void }) {
  const [text, setText] = useState(SAMPLE_TEXT);
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [isFinished, setIsFinished] = useState(false);
  const [errorIndex, setErrorIndex] = useState<number | null>(null);

  const calculateStats = () => {
    if (!startTime) return;
    const timeElapsed = (Date.now() - startTime) / 1000 / 60; // in minutes
    const wordsTyped = userInput.trim().split(/\s+/).length;
    const newWpm = Math.round(wordsTyped / timeElapsed) || 0;
    setWpm(newWpm);

    let errors = 0;
    const inputChars = userInput.split('');
    inputChars.forEach((char, i) => {
      if (char !== text[i]) errors++;
    });
    const newAcc = Math.round(((userInput.length - errors) / userInput.length) * 100) || 100;
    setAccuracy(newAcc);
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (!startTime) setStartTime(Date.now());
    
    if (value.length <= text.length) {
      setUserInput(value);
      
      const lastChar = value[value.length - 1];
      if (lastChar !== text[value.length - 1]) {
        setErrorIndex(value.length - 1);
      } else {
        setErrorIndex(null);
      }

      if (value === text) {
        setIsFinished(true);
      }
    }
  };

  useEffect(() => {
    if (userInput.length > 0 && !isFinished) {
      calculateStats();
    }
  }, [userInput]);

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col gap-8">
       <header className="flex items-center justify-between">
          <button onClick={onBack} className="p-3 glass rounded-2xl hover:bg-white/10 text-[#D4AF37]">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="glass-gold px-6 py-2 rounded-2xl text-xl font-serif font-bold text-white">
            Typing Master
          </div>
          <div className="w-12 h-12" />
       </header>

       <div className="grid grid-cols-3 gap-6">
          <div className="glass p-6 rounded-3xl text-center">
            <Timer className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
            <span className="text-2xl font-black">{wpm} WPM</span>
          </div>
          <div className="glass p-6 rounded-3xl text-center">
            <Zap className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
            <span className="text-2xl font-black">{accuracy}%</span>
          </div>
          <div className="glass p-6 rounded-3xl text-center">
            <Trophy className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
            <span className="text-2xl font-black">1000 SOM</span>
          </div>
       </div>

       <div className="flex-1 glass p-10 rounded-[3rem] relative overflow-hidden flex flex-col gap-8">
          <div className="text-2xl font-mono leading-relaxed select-none relative z-10">
             {text.split('').map((char, i) => (
                <span 
                    key={i}
                    className={cn(
                        "transition-all duration-300",
                        i < userInput.length 
                            ? (userInput[i] === char ? "text-emerald-400" : "text-red-500 bg-red-500/20")
                            : "text-gray-600"
                    )}
                >
                    {char}
                </span>
             ))}
          </div>

          {!isFinished && (
            <textarea
                autoFocus
                value={userInput}
                onChange={handleInput}
                className="absolute inset-0 w-full h-full opacity-0 cursor-default resize-none"
            />
          )}

          {isFinished && (
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 z-20 glass-gold flex flex-col items-center justify-center text-center p-8 backdrop-blur-3xl"
            >
                <Trophy className="w-24 h-24 text-white mb-6" />
                <h3 className="text-4xl font-serif font-bold mb-2">Excellent Work!</h3>
                <p className="text-white/70 mb-8 max-w-sm">You've completed the challenge with {wpm} words per minute. Claim your reward!</p>
                <div className="flex gap-4">
                    <button 
                        onClick={() => {
                            setStartTime(null);
                            setUserInput('');
                            setIsFinished(false);
                            setWpm(0);
                            setAccuracy(100);
                        }}
                        className="glass px-8 py-4 rounded-2xl font-bold flex items-center gap-2"
                    >
                        <RefreshCcw className="w-5 h-5" /> TRY AGAIN
                    </button>
                    <button onClick={onBack} className="bg-white text-[#D4AF37] px-8 py-4 rounded-2xl font-bold">FINISH</button>
                </div>
            </motion.div>
          )}

          <div className="mt-auto flex justify-between items-center pt-8 border-t border-white/10">
             <div className="flex items-center gap-2 text-gray-500">
                <Keyboard className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-widest leading-none">Press any key to start</span>
             </div>
             <div className="flex gap-2">
                <div className={cn("w-3 h-3 rounded-full", startTime ? "bg-emerald-500" : "bg-red-500")} />
                <span className="text-xs font-bold text-gray-500">{startTime ? 'Recording...' : 'Idle'}</span>
             </div>
          </div>
       </div>
    </div>
  );
}
