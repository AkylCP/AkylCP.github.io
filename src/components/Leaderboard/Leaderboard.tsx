import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, TrendingUp, User as UserIcon, Award, Medal } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { cn } from '../../types';

export default function Leaderboard({ language }: { language: 'KG' | 'RU' | 'EN' }) {
  const [leaders, setLeaders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaders = async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('elo->total', { ascending: false }) // Simplified for now
        .limit(10);
      
      if (!error && data) {
        setLeaders(data);
      }
      setLoading(false);
    };

    fetchLeaders();
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <header className="mb-12 text-center">
        <h2 className="font-serif text-5xl font-bold text-[#D4AF37] mb-4">
            {language === 'KG' ? 'Рейтинг' : language === 'RU' ? 'Рейтинг' : 'Leaderboard'}
        </h2>
        <p className="text-gray-400">Top students of Akylman Presidential School by ELO rating.</p>
      </header>

      <div className="glass rounded-[3rem] p-8 overflow-hidden relative">
         <div className="grid grid-cols-1 gap-4">
            {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="h-20 glass animate-pulse rounded-2xl" />
                ))
            ) : leaders.length > 0 ? (
                leaders.map((leader, index) => (
                    <motion.div
                        key={leader.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={cn(
                            "glass p-4 rounded-2xl flex items-center justify-between group transition-all duration-500 hover:bg-white/15 hover:-translate-y-1",
                            index === 0 && "glass-gold border-2 border-[#D4AF37]/50"
                        )}
                    >
                        <div className="flex items-center gap-6">
                            <div className="w-12 h-12 flex items-center justify-center">
                                {index === 0 ? <TrendingUp className="text-[#D4AF37] w-8 h-8" /> : 
                                 index === 1 ? <Medal className="text-gray-300 w-8 h-8" /> :
                                 index === 2 ? <Medal className="text-amber-600 w-8 h-8" /> :
                                 <span className="text-2xl font-black text-gray-700">{index + 1}</span>}
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 overflow-hidden border border-white/10">
                                    <img src={leader.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${leader.username}`} alt="" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">{leader.username}</h4>
                                    <p className="text-xs text-gray-500 uppercase tracking-widest">{leader.organization} • Grade {leader.grade}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-12 mr-4">
                            <div className="text-center">
                                <span className="text-[10px] text-gray-500 uppercase block mb-1">Win Rate</span>
                                <span className="font-black text-emerald-400">74%</span>
                            </div>
                            <div className="text-right">
                                <span className="text-xs text-gray-500 uppercase block mb-1">ELO</span>
                                <span className="text-2xl font-black text-[#D4AF37]">{leader.elo?.total || 1000}</span>
                            </div>
                        </div>
                    </motion.div>
                ))
            ) : (
                <div className="text-center py-20 text-gray-500">
                    No data available in the leaderboard yet.
                </div>
            )}
         </div>
      </div>
    </div>
  );
}
