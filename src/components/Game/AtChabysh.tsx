import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Flag, Timer, Zap, Shield, AlertCircle, CheckCircle } from 'lucide-react';
import { cn, Subject, Question } from '../../types';
import { QUESTIONS } from '../../questions';
import confetti from 'canvas-confetti';

interface AtChabyshProps {
  language: 'KG' | 'RU' | 'EN';
  subject: Subject;
  onBack: () => void;
}

export default function AtChabysh({ language, subject, onBack }: AtChabyshProps) {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'result'>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [horsePosition, setHorsePosition] = useState(0); // 0 to 100
  const [rivalPosition, setRivalPosition] = useState(0);
  const [isTripping, setIsTripping] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const activeQuestions = QUESTIONS.filter(q => q.subject === subject);
  const totalQuestions = activeQuestions.length;

  useEffect(() => {
    if (gameState === 'playing') {
      const interval = setInterval(() => {
        setRivalPosition(prev => Math.min(prev + Math.random() * 0.5, 95));
      }, 500);
      return () => clearInterval(interval);
    }
  }, [gameState]);

  const handleAnswer = (optionIndex: number) => {
    const isCorrect = optionIndex === activeQuestions[currentQuestionIndex].correctAnswer;
    
    if (isCorrect) {
      setScore(prev => prev + 100);
      setHorsePosition(prev => Math.min(prev + (100 / totalQuestions), 100));
      setFeedback('correct');
      confetti({
        particleCount: 20,
        spread: 30,
        origin: { y: 0.7 },
        colors: ['#D4AF37', '#ffffff']
      });
    } else {
      setIsTripping(true);
      setFeedback('wrong');
      setTimeout(() => setIsTripping(false), 1000);
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        setGameState('result');
        if (horsePosition >= rivalPosition) {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 }
            });
        }
      }
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <button onClick={onBack} className="p-3 glass rounded-2xl hover:bg-white/10 text-[#D4AF37]">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="glass-gold px-6 py-2 rounded-2xl text-xl font-serif font-bold text-white">
          Ат Чабыш: {subject}
        </div>
        <div className="w-12 h-12" />
      </header>

      {gameState === 'intro' && (
        <div className="flex-1 flex items-center justify-center">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass p-12 rounded-[3rem] text-center max-w-xl"
            >
                <div className="w-24 h-24 bg-[#D4AF37] rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl relative">
                    <Zap className="text-white w-12 h-12" />
                    <motion.div 
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 bg-[#D4AF37] rounded-3xl"
                    />
                </div>
                <h2 className="text-4xl font-serif font-bold mb-4">Жарышка даярсызбы?</h2>
                <p className="text-gray-400 mb-8 text-lg">Туура жооп берип, атыңызды алдыга жылдырыңыз. Атаандаштарыңызды артта калтырып, марага биринчи келиңиз!</p>
                <button 
                  onClick={() => setGameState('playing')}
                  className="w-full py-5 bg-[#D4AF37] text-white rounded-3xl font-black text-xl hover:bg-[#B8962D] transition-all"
                >
                    ЖАРЫШТЫ БАШТОО
                </button>
            </motion.div>
        </div>
      )}

      {gameState === 'playing' && (
        <div className="flex-1 flex flex-col gap-8">
           {/* Racing Track */}
           <div className="at-chabysh-track h-64 rounded-[2rem] relative overflow-hidden border-b-4 border-white/10 p-4">
              {/* Rival Horse */}
              <motion.div 
                animate={{ x: `${rivalPosition}%` }}
                className="absolute top-4 left-0 transition-all duration-1000 flex flex-col items-center"
              >
                 <div className="w-16 h-12 mb-1 flex items-center justify-center bg-blue-500/20 rounded-lg backdrop-blur-sm border border-blue-400/30">
                    <span className="text-xs font-bold text-blue-400">Rival</span>
                 </div>
                 <img 
                    src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHpwaHl6MnhyZzRyc3NnMnZzZzRyc3NnMnZzZzRyc3NnMnZzZzRyc3NnJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/Lp4177F83aY8g/giphy.gif"
                    className="w-20 h-20 object-contain invert hue-rotate-90 animate-gallop" 
                    alt="Rival Horse"
                 />
              </motion.div>

              {/* Player Horse */}
              <motion.div 
                animate={{ x: `${horsePosition}%` }}
                className={cn(
                    "absolute bottom-4 left-0 transition-all duration-500 flex flex-col items-center z-10",
                    isTripping && "animate-trip"
                )}
              >
                  <img 
                    src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHpwaHl6MnhyZzRyc3NnMnZzZzRyc3NnMnZzZzRyc3NnMnZzZzRyc3NnJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/Lp4177F83aY8g/giphy.gif"
                    className={cn(
                        "w-24 h-24 object-contain invert",
                        !isTripping && "animate-gallop"
                    )} 
                    alt="Player Horse"
                  />
                  <div className="mt-1 glass-gold px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider">
                     {language === 'KG' ? 'Сиз' : 'You'}
                  </div>
              </motion.div>

              {/* Finish Line */}
              <div className="absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-r from-red-600/50 to-red-600 flex flex-col justify-around py-4">
                 <Flag className="w-6 h-6 text-white" />
                 <Flag className="w-6 h-6 text-white" />
              </div>
           </div>

           {/* Question UI */}
           <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div 
                key={currentQuestionIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass p-10 rounded-[2.5rem] relative"
              >
                  <div className="flex items-center justify-between mb-8">
                      <span className="px-4 py-1.5 bg-[#D4AF37]/20 text-[#D4AF37] rounded-full text-sm font-bold tracking-widest">
                        {language === 'KG' ? 'суроо' : 'question'} {currentQuestionIndex + 1}/{totalQuestions}
                      </span>
                      <div className="flex items-center gap-2 text-gray-400">
                          <Timer className="w-5 h-5" />
                          <span className="font-mono">00:45</span>
                      </div>
                  </div>
                  <h3 className="text-3xl font-bold leading-snug mb-8">{activeQuestions[currentQuestionIndex].question}</h3>
                  
                  <div className="absolute top-4 right-4">
                     <AnimatePresence>
                        {feedback && (
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                className={cn(
                                    "p-4 rounded-full shadow-2xl",
                                    feedback === 'correct' ? "bg-green-500" : "bg-red-500"
                                )}
                            >
                                {feedback === 'correct' ? <CheckCircle className="w-8 h-8 text-white" /> : <AlertCircle className="w-8 h-8 text-white" />}
                            </motion.div>
                        )}
                     </AnimatePresence>
                  </div>
              </motion.div>

              <div className="grid grid-cols-1 gap-4">
                 {activeQuestions[currentQuestionIndex].options.map((option, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(idx)}
                      disabled={!!feedback}
                      className={cn(
                        "glass p-6 rounded-3xl text-left flex items-center gap-6 transition-all border-none relative overflow-hidden",
                        feedback && idx === activeQuestions[currentQuestionIndex].correctAnswer 
                          ? "bg-green-500/30 ring-2 ring-green-500"
                          : feedback && idx !== activeQuestions[currentQuestionIndex].correctAnswer 
                            ? "opacity-50" 
                            : "hover:bg-white/10"
                      )}
                    >
                       <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center font-black text-xl text-[#D4AF37]">
                          {String.fromCharCode(65 + idx)}
                       </div>
                       <span className="text-xl font-medium">{option}</span>
                    </motion.button>
                 ))}
              </div>
           </div>
        </div>
      )}

      {gameState === 'result' && (
        <div className="flex-1 flex items-center justify-center">
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               className="glass p-12 rounded-[3.5rem] text-center max-w-2xl w-full"
            >
                <div className="w-32 h-32 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(212,175,55,0.4)] border-4 border-white/20">
                    <Trophy className="text-white w-16 h-16" />
                </div>
                <h2 className="text-5xl font-serif font-bold mb-2">
                    {horsePosition >= rivalPosition ? 'Жеңиш!' : 'Жакшы аракет!'}
                </h2>
                <p className="text-[#D4AF37] text-2xl font-bold mb-10 tracking-widest uppercase">
                    {horsePosition >= rivalPosition ? 'Champion of the Track' : 'Runner Up'}
                </p>

                <div className="grid grid-cols-2 gap-6 mb-12">
                   <div className="glass p-6 rounded-3xl">
                       <span className="text-gray-400 text-sm block mb-1">Очко</span>
                       <span className="text-3xl font-black">{score}</span>
                   </div>
                   <div className="glass p-6 rounded-3xl">
                       <span className="text-gray-400 text-sm block mb-1">Токтук</span>
                       <span className="text-3xl font-black">{Math.round((score/100/totalQuestions)*100)}%</span>
                   </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => {
                          setGameState('playing');
                          setCurrentQuestionIndex(0);
                          setScore(0);
                          setHorsePosition(0);
                          setRivalPosition(0);
                      }}
                      className="flex-1 py-5 glass-gold text-white rounded-3xl font-bold tracking-widest"
                    >
                        КАЙРА ОЙНОО
                    </button>
                    <button 
                      onClick={onBack}
                      className="flex-1 py-5 glass text-white rounded-3xl font-bold tracking-widest"
                    >
                        БАШКЫ БЕТ
                    </button>
                </div>
            </motion.div>
        </div>
      )}
    </div>
  );
}
