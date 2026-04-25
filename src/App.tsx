import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Gamepad2, 
  User as UserIcon, 
  ShoppingBag, 
  LogOut, 
  Settings,
  Flame,
  Star,
  CheckCircle2,
  XCircle,
  Menu,
  X,
  Globe
} from 'lucide-react';
import { useAuth } from './hooks/useAuth';
import { supabase } from './lib/supabase';
import { cn } from './types';
import { AppTab } from './types';

// Components
import AuthScreen from './components/Auth/AuthScreen';
import GameBoard from './components/Game/GameBoard';
import Leaderboard from './components/Leaderboard/Leaderboard';
import ProfileView from './components/Profile/ProfileView';
import StoreView from './components/Store/StoreView';

export default function App() {
  const { user, profile, loading, setProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<AppTab>('game');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<'KG' | 'RU' | 'EN'>('KG');

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#050B18]">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-16 h-16 border-4 border-[#D4AF37] border-t-transparent rounded-full shadow-[0_0_15px_rgba(212,175,55,0.5)]"
        />
      </div>
    );
  }

  if (!user) {
    return <AuthScreen onAuthSuccess={() => {}} />;
  }

  const tabs: { id: AppTab; label: string; icon: any }[] = [
    { id: 'game', label: language === 'KG' ? 'Оюн' : language === 'RU' ? 'Игра' : 'Game', icon: Gamepad2 },
    { id: 'rating', label: language === 'KG' ? 'Рейтинг' : language === 'RU' ? 'Рейтинг' : 'Rating', icon: Trophy },
    { id: 'store', label: language === 'KG' ? 'Дүкөн' : language === 'RU' ? 'Магазин' : 'Store', icon: ShoppingBag },
    { id: 'profile', label: language === 'KG' ? 'Профиль' : language === 'RU' ? 'Профиль' : 'Profile', icon: UserIcon },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#050B18]">
      {/* Header */}
      <header className="header">
        <div className="logo">
          Akyl<span>Competition</span>
          <div className="h-4 w-[1px] bg-white/20 mx-2 hidden sm:block"></div>
          <span className="text-[10px] sm:text-sm font-normal text-slate-400 italic hidden sm:block">Akylman Presidential School</span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden md:flex gap-2">
            <div className="stat-badge">🪙 {profile?.coins || 0} Сом</div>
            <div className="stat-badge">💎 Lvl {Math.floor((profile?.elo?.total || 0) / 100) + 1}</div>
          </div>
          <div className="hidden sm:flex gap-1">
            {(['KG', 'RU', 'EN'] as const).map((lang) => (
              <div
                key={lang}
                onClick={() => setLanguage(lang)}
                className={cn("nav-pill", language === lang ? "active" : "")}
              >
                {lang}
              </div>
            ))}
          </div>

          <button 
            className="md:hidden text-gray-400"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="bento-container">
        {/* Sidebar Nav */}
        <div className="glass-card col-span-12 md:col-span-2 md:row-span-8 flex-col gap-4 hidden md:flex">
          <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Main Menu</div>
          <div className="flex flex-col gap-2">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn("nav-pill w-full flex items-center gap-3", activeTab === tab.id ? "active" : "opacity-60 hover:opacity-100")}
              >
                <tab.icon className="w-4 h-4" /> {tab.label}
              </div>
            ))}
          </div>
          
          <div className="mt-auto border-t border-white/10 pt-4 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full border-2 border-[#D4AF37] p-1 mb-2">
               <img src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.username}`} className="w-full h-full rounded-full object-cover" alt="Avatar" />
            </div>
            <div className="text-sm font-bold truncate w-full text-center">{profile?.username}</div>
            <button 
              onClick={() => supabase.auth.signOut()}
              className="mt-2 text-xs text-red-400 hover:underline flex items-center gap-1 justify-center w-full"
            >
              <LogOut className="w-3 h-3" /> Log Out
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="glass-card col-span-12 md:col-span-10 md:row-span-8 overflow-y-auto w-full h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {activeTab === 'game' && <GameBoard language={language} profile={profile} />}
              {activeTab === 'rating' && <Leaderboard language={language} />}
              {activeTab === 'store' && <StoreView language={language} profile={profile} />}
              {activeTab === 'profile' && <ProfileView language={language} profile={profile} onUpdate={setProfile} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-[#050B18]/95 backdrop-blur-xl flex flex-col p-8 md:hidden"
          >
             <div className="flex justify-between items-center mb-12">
               <span className="font-serif text-2xl text-[#D4AF37] logo">Akyl<span>Competition</span></span>
               <button onClick={() => setIsMobileMenuOpen(false)}><X className="text-[#D4AF37]" /></button>
             </div>
             
             <div className="flex gap-2 mb-8 bg-white/5 p-2 rounded-xl">
              {(['KG', 'RU', 'EN'] as const).map((lang) => (
                <div
                  key={lang}
                  onClick={() => { setLanguage(lang); setIsMobileMenuOpen(false); }}
                  className={cn("nav-pill flex-1 text-center", language === lang ? "active" : "")}
                >
                  {lang}
                </div>
              ))}
             </div>

             <div className="flex flex-col gap-4">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={cn(
                      "flex items-center justify-start gap-4 text-xl font-medium p-4 rounded-2xl",
                      activeTab === tab.id ? "bg-[#D4AF37] text-[#050B18]" : "text-gray-400 bg-white/5"
                    )}
                  >
                    <tab.icon className="w-6 h-6" />
                    {tab.label}
                  </button>
                ))}
             </div>

             <button 
                onClick={() => {supabase.auth.signOut(); setIsMobileMenuOpen(false);}}
                className="mt-auto text-red-400 p-4 bg-red-400/10 rounded-2xl flex justify-center gap-2 font-bold"
             >
                <LogOut className="w-6 h-6" /> Log Out
             </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
