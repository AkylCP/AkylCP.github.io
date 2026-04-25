import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Gamepad2, 
  Tv, 
  Keyboard, 
  Search, 
  BookOpen, 
  ArrowRight,
  Sparkles,
  Info,
  Globe
} from 'lucide-react';
import { cn, Subject, UserProfile } from '../../types';

// Game Components
import AtChabysh from './AtChabysh';
import SmartboardMode from './SmartboardMode';
import TypingTest from './TypingTest';
import WordGuess from './WordGuess';

interface GameBoardProps {
  language: 'KG' | 'RU' | 'EN';
  profile: UserProfile | null;
}

export default function GameBoard({ language, profile }: GameBoardProps) {
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);

  const modes = [
    { 
      id: 'at-chabysh', 
      title: 'Ат Чабыш', 
      desc: { KG: 'Ат жарыш оюну', RU: 'Конные скачки', EN: 'Horse Racing' },
      icon: Zap,
      color: 'from-orange-500 to-red-600',
      tag: 'Solo'
    },
    { 
      id: 'smartboard', 
      title: 'Smartboard', 
      desc: { KG: 'Интерактивдүү такта', RU: 'Интерактивная доска', EN: 'Smartboard Duel' },
      icon: Tv,
      color: 'from-blue-500 to-indigo-600',
      tag: 'Multiplayer'
    },
    { 
      id: 'typing', 
      title: 'Typing Test', 
      desc: { KG: 'Терүү ылдамдыгы', RU: 'Скорость печати', EN: 'Type Master' },
      icon: Keyboard,
      color: 'from-green-500 to-emerald-600',
      tag: 'Skill'
    },
    { 
      id: 'word-guess', 
      title: 'Сөздү Тап', 
      desc: { KG: 'Сөздү тап', RU: 'Угадай слово', EN: 'Word Guess' },
      icon: Search,
      color: 'from-purple-500 to-pink-600',
      tag: 'Brain'
    },
  ];

  const subjects: { id: Subject; icon: any; color: string }[] = [
    { id: 'Math', icon: BookOpen, color: 'text-blue-400' },
    { id: 'Physics', icon: Zap, color: 'text-yellow-400' },
    { id: 'English', icon: Globe, color: 'text-emerald-400' },
    { id: 'Computer Science', icon: Keyboard, color: 'text-purple-400' },
    { id: 'Biology', icon: Sparkles, color: 'text-green-400' },
    { id: 'History', icon: BookOpen, color: 'text-orange-400' },
    { id: 'Geography', icon: Globe, color: 'text-cyan-400' },
  ];

  if (selectedMode === 'at-chabysh') return <AtChabysh language={language} subject={selectedSubject!} onBack={() => setSelectedMode(null)} />;
  if (selectedMode === 'smartboard') return <SmartboardMode language={language} subject={selectedSubject!} onBack={() => setSelectedMode(null)} />;
  if (selectedMode === 'typing') return <TypingTest language={language} onBack={() => setSelectedMode(null)} />;
  if (selectedMode === 'word-guess') return <WordGuess language={language} onBack={() => setSelectedMode(null)} />;

  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-12 text-center">
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="font-serif text-5xl font-bold mb-4 bg-gradient-to-r from-white via-[#D4AF37] to-white bg-clip-text text-transparent">
            {language === 'KG' ? 'Оюнду тандаңыз' : language === 'RU' ? 'Выберите игру' : 'Choose Your Arena'}
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            {language === 'KG' ? 'Билимиңизди сынап, алдыга озуңуз. Ар бир туура жооп сизди жеңишке жакындатат.' : 
             language === 'RU' ? 'Проверьте свои знания и станьте лучшим. Каждое достижение приближает к цели.' : 
             'Challenge your intellect and conquer the leaderboards. Every answer counts towards your reputation.'}
          </p>
        </motion.div>
      </header>

      {/* Subject Selector */}
      <section className="mb-16">
        <div className="flex items-center gap-2 mb-6 ml-2">
            <div className="w-2 h-8 bg-[#D4AF37] rounded-full" />
            <h3 className="text-xl font-bold uppercase tracking-widest text-[#D4AF37]">
                {language === 'KG' ? 'Предметтер' : language === 'RU' ? 'Предметы' : 'Subjects'}
            </h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {subjects.map((sub) => (
            <button
              key={sub.id}
              onClick={() => setSelectedSubject(sub.id)}
              className={cn(
                "glass p-6 rounded-3xl flex flex-col items-center gap-3 transition-all duration-500 group relative overflow-hidden",
                selectedSubject === sub.id ? "glass-gold scale-105" : "hover:bg-white/5"
              )}
            >
               <div className={cn("p-4 rounded-2xl bg-white/5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6", sub.color)}>
                 <sub.icon className="w-8 h-8" />
               </div>
               <span className="text-sm font-bold tracking-tight text-center">{sub.id}</span>
               {selectedSubject === sub.id && (
                 <motion.div layoutId="sub-active" className="absolute bottom-0 left-0 right-0 h-1 bg-[#D4AF37]" />
               )}
            </button>
          ))}
        </div>
      </section>

      {/* Mode Selector */}
      <section>
        <div className="flex items-center gap-2 mb-6 ml-2">
            <div className="w-2 h-8 bg-[#D4AF37] rounded-full" />
            <h3 className="text-xl font-bold uppercase tracking-widest text-[#D4AF37]">
                {language === 'KG' ? 'Оюн режимдери' : language === 'RU' ? 'Режимы игры' : 'Battle Modes'}
            </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {modes.map((mode, index) => (
            <motion.button
              key={mode.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onClick={() => {
                if (selectedSubject || mode.id === 'typing' || mode.id === 'word-guess') {
                  setSelectedMode(mode.id);
                } else {
                  alert(language === 'KG' ? 'Алгач предмет тандаңыз!' : language === 'RU' ? 'Сначала выберите предмет!' : 'Select a subject first!');
                }
              }}
              className="glass p-8 rounded-[2.5rem] group relative flex items-center justify-between text-left overflow-hidden transition-all duration-700 hover:shadow-[0_0_50px_rgba(212,175,55,0.15)]"
            >
              <div className="flex items-center gap-6 relative z-10">
                <div className={cn(
                  "w-20 h-20 rounded-3xl flex items-center justify-center bg-gradient-to-br shadow-2xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3",
                  mode.color
                )}>
                  <mode.icon className="w-10 h-10 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-black tracking-widest uppercase py-0.5 px-2 bg-white/10 rounded-full text-[#D4AF37]">
                        {mode.tag}
                    </span>
                  </div>
                  <h4 className="text-3xl font-serif font-bold text-white mb-2">{mode.title}</h4>
                  <p className="text-gray-400 font-light">{mode.desc[language]}</p>
                </div>
              </div>
              <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                <div className="w-12 h-12 rounded-full border border-[#D4AF37] flex items-center justify-center">
                  <ArrowRight className="text-[#D4AF37]" />
                </div>
              </div>
              
              {/* Animated BG decoration */}
              <div className={cn("absolute -right-10 -bottom-10 w-40 h-40 opacity-10 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:opacity-20 bg-gradient-to-br", mode.color)} />
            </motion.button>
          ))}
        </div>
      </section>

      {/* Info Banner */}
      <footer className="mt-20 glass p-8 rounded-3xl flex flex-col md:flex-row items-center gap-8 justify-between">
           <div className="flex items-center gap-6">
               <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                   <Info className="text-[#D4AF37] w-8 h-8" />
               </div>
               <div>
                   <h5 className="text-xl font-bold mb-2">
                       {language === 'KG' ? 'Матчмейкинг системасы' : language === 'RU' ? 'Система матчмейкинга' : 'Matchmaking System'}
                   </h5>
                   <p className="text-sm text-gray-500 max-w-md">
                       {language === 'KG' ? 'Өзүңүздүн деңгээлиңиздеги атаандаштар менен жарышып, ELO рейтингиңизди көтөрүңүз.' : 
                        language === 'RU' ? 'Соревнуйтесь с соперниками своего уровня и повышайте свой ELO рейтинг.' : 
                        'Compete against rivals of your skill level and climb the ELO ladder. Win coins and unlock badges.'}
                   </p>
               </div>
           </div>
           <motion.button 
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             className="glass-gold px-8 py-4 rounded-2xl font-bold flex items-center gap-3"
           >
               {language === 'KG' ? 'Жардам борбору' : language === 'RU' ? 'Центр помощи' : 'Help Center'}
               <ArrowRight className="w-5 h-5" />
           </motion.button>
      </footer>
    </div>
  );
}
