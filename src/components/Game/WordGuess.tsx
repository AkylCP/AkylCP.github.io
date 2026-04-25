import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, HelpCircle, Send, RefreshCcw, Star, AlertTriangle } from 'lucide-react';
import { cn } from '../../types';

const WORDS = [
  { word: "AKYLMAN", hint: "Our school's name" },
  { word: "KYRGYZSTAN", hint: "Our beautiful homeland" },
  { word: "TECHNOLOGY", hint: "Modern study subject" },
  { word: "PRESIDENTIAL", hint: "Type of our school" },
  { word: "BISHKEK", hint: "Capital city" }
];

export default function WordGuess({ language, onBack }: { language: string; onBack: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [guess, setGuess] = useState('');
  const [attempts, setAttempts] = useState<string[]>([]);
  const [isWon, setIsWon] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentWord = WORDS[currentIndex].word;
  const maxAttempts = 6;

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (guess.length === 0 || isWon || isGameOver) return;

    const normalizedGuess = guess.toUpperCase();
    const newAttempts = [...attempts, normalizedGuess];
    setAttempts(newAttempts);
    setGuess('');

    if (normalizedGuess === currentWord) {
      setIsWon(true);
    } else if (newAttempts.length >= maxAttempts) {
      setIsGameOver(true);
    }
  };

  const nextWord = () => {
    if (currentIndex < WORDS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setAttempts([]);
      setIsWon(false);
      setIsGameOver(false);
    } else {
      onBack();
    }
  };

  return (
    <div className="max-w-2xl mx-auto h-full flex flex-col gap-8">
       <header className="flex items-center justify-between">
          <button onClick={onBack} className="p-3 glass rounded-2xl hover:bg-white/10 text-[#D4AF37]">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="glass-gold px-6 py-2 rounded-2xl text-xl font-serif font-bold text-white">
            Сөздү Тап
          </div>
          <div className="w-12 h-12" />
       </header>

       <div className="glass p-10 rounded-[3rem] text-center relative overflow-hidden">
          <div className="flex items-center justify-center gap-2 mb-6 text-[#D4AF37]">
             <HelpCircle className="w-6 h-6" />
             <span className="font-bold tracking-widest uppercase text-sm">Hint: {WORDS[currentIndex].hint}</span>
          </div>

          <div className="flex justify-center gap-3 mb-10">
             {currentWord.split('').map((char, i) => (
                <div key={i} className="w-12 h-16 glass rounded-xl border-2 border-white/10 flex items-center justify-center text-3xl font-black">
                   {isWon || isGameOver ? char : (attempts.some(a => a.includes(char)) ? char : '')}
                </div>
             ))}
          </div>

          <div className="space-y-3 mb-10">
             {attempts.map((a, i) => (
                <div key={i} className={cn(
                    "py-2 px-4 rounded-xl text-lg font-bold tracking-[0.5em] border",
                    a === currentWord ? "bg-green-500/10 border-green-500/30 text-green-400" : "bg-white/5 border-white/10 text-gray-400"
                )}>
                   {a}
                </div>
             ))}
          </div>

          <form onSubmit={handleGuess} className="relative">
             <input 
                type="text" 
                maxLength={currentWord.length}
                value={guess}
                onChange={(e) => setGuess(e.target.value.toUpperCase())}
                placeholder="Type your guess..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-8 text-2xl font-black text-center outline-none focus:ring-2 focus:ring-[#D4AF37] tracking-widest"
             />
             <button 
                type="submit"
                className="absolute right-4 top-4 p-3 bg-[#D4AF37] text-white rounded-xl shadow-lg hover:scale-105 transition-transform"
             >
                <Send className="w-6 h-6" />
             </button>
          </form>

          <AnimatePresence>
             {(isWon || isGameOver) && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={cn(
                        "absolute inset-0 z-20 flex flex-col items-center justify-center p-8 backdrop-blur-xl",
                        isWon ? "bg-green-600/30" : "bg-red-600/30"
                    )}
                >
                    {isWon ? <Star className="w-20 h-20 text-yellow-400 mb-4 fill-yellow-400" /> : <AlertTriangle className="w-20 h-20 text-red-500 mb-4" />}
                    <h3 className="text-4xl font-serif font-bold mb-2">{isWon ? 'Correct!' : 'Game Over'}</h3>
                    <p className="mb-8 font-bold">{isWon ? 'You earned 200 SOM' : `The word was ${currentWord}`}</p>
                    <button 
                        onClick={nextWord}
                        className="bg-white text-black px-10 py-4 rounded-2xl font-black tracking-widest flex items-center gap-3"
                    >
                        {currentIndex < WORDS.length - 1 ? 'NEXT WORD' : 'FINISH CHALLENGE'}
                    </button>
                </motion.div>
             )}
          </AnimatePresence>
       </div>
    </div>
  );
}
