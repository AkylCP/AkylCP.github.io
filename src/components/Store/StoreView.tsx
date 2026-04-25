import { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Zap, Star, Shield, Gift, Sparkles, LayoutDashboard } from 'lucide-react';
import { UserProfile, cn } from '../../types';

interface ShopItem {
  id: string;
  name: { KG: string; RU: string; EN: string };
  desc: { KG: string; RU: string; EN: string };
  price: number;
  icon: any;
  type: 'buff' | 'cosmetic' | 'gacha';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export default function StoreView({ language, profile }: { language: 'KG' | 'RU' | 'EN'; profile: UserProfile | null }) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'buff' | 'cosmetic' | 'gacha'>('all');

  const items: ShopItem[] = [
    {
      id: '50-50',
      name: { KG: '50/50', RU: '50/50', EN: '50/50' },
      desc: { KG: 'Эки туура эмес вариантты өчүрүү', RU: 'Убрать два неверных варианта', EN: 'Remove two wrong options' },
      price: 50,
      icon: Zap,
      type: 'buff',
      rarity: 'common'
    },
    {
        id: 'golden-horse',
        name: { KG: 'Алтын ат', RU: 'Золотой конь', EN: 'Golden Horse' },
        desc: { KG: 'Атыңызга алтын тери', RU: 'Золотой скин для коня', EN: 'Golden skin for your horse' },
        price: 500,
        icon: Sparkles,
        type: 'cosmetic',
        rarity: 'legendary'
    },
    {
        id: 'lucky-box',
        name: { KG: 'Ийгилик кутусу', RU: 'Коробка удачи', EN: 'Lucky Box' },
        desc: { KG: 'Имба буюмду утуп алуу мүмкүнчүлүгү', RU: 'Шанс выбить топовый предмет', EN: 'Chance to win legendary items' },
        price: 200,
        icon: Gift,
        type: 'gacha',
        rarity: 'rare'
    }
  ];

  const filteredItems = activeCategory === 'all' ? items : items.filter(i => i.type === activeCategory);

  return (
    <div className="max-w-6xl mx-auto">
       <header className="mb-12 text-center lg:text-left flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-5xl font-bold text-[#D4AF37] mb-4">
                {language === 'KG' ? 'Дүкөн' : language === 'RU' ? 'Магазин' : 'Store'}
            </h2>
            <p className="text-gray-400 max-w-xl">
                Use your earned SOMs to purchase power-ups and customize your profile. Gain the edge in At Chabysh competitions!
            </p>
          </div>
          <div className="flex gap-2 p-2 glass rounded-3xl self-center">
            {(['all', 'buff', 'cosmetic', 'gacha'] as const).map((cat) => (
                <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                        "px-6 py-2 rounded-2xl text-xs font-black uppercase tracking-widest transition-all",
                        activeCategory === cat ? "glass-gold text-white" : "text-gray-500 hover:text-white"
                    )}
                >
                    {cat}
                </button>
            ))}
          </div>
       </header>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
                <motion.div
                    key={item.id}
                    whileHover={{ y: -10 }}
                    className="glass rounded-[2.5rem] p-8 flex flex-col items-center text-center relative group"
                >
                    <div className={cn(
                        "absolute top-6 right-6 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                        item.rarity === 'legendary' ? "bg-yellow-500/20 text-yellow-500" :
                        item.rarity === 'epic' ? "bg-purple-500/20 text-purple-500" :
                        item.rarity === 'rare' ? "bg-blue-500/20 text-blue-500" : "bg-gray-500/20 text-gray-500"
                    )}>
                        {item.rarity}
                    </div>

                    <div className="w-24 h-24 bg-white/5 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                        <item.icon className="w-12 h-12 text-[#D4AF37]" />
                    </div>

                    <h4 className="text-2xl font-bold mb-2">{item.name[language]}</h4>
                    <p className="text-gray-500 text-sm mb-8">{item.desc[language]}</p>

                    <button className="w-full py-4 glass-gold rounded-2xl flex items-center justify-center gap-3 font-bold group-hover:scale-[1.02] transition-all">
                        <ShoppingCart className="w-5 h-5" />
                        {item.price} SOM
                    </button>
                    
                    {/* Decorative aura */}
                    <div className="absolute inset-0 bg-[#D4AF37]/5 rounded-[2.5rem] scale-0 group-hover:scale-100 transition-transform duration-700 -z-10 blur-2xl" />
                </motion.div>
            ))}
       </div>

       {/* Casino Section teaser */}
       <footer className="mt-20 glass-gold p-12 rounded-[3.5rem] relative overflow-hidden flex flex-col lg:flex-row items-center gap-12">
            <div className="relative z-10 lg:flex-1">
                <div className="flex items-center gap-2 mb-4">
                    <Star className="text-white fill-white w-4 h-4" />
                    <span className="text-xs font-black uppercase tracking-widest text-white/70">Hot Area</span>
                </div>
                <h3 className="text-4xl font-serif font-bold text-white mb-4 leading-tight">
                    {language === 'KG' ? 'Казино: Ийгилик сынамы' : language === 'RU' ? 'Казино: Испытай удачу' : 'Grand Casino: Test Your Luck'}
                </h3>
                <p className="text-white/70 mb-8 text-lg font-light">
                    Risk 500 SOM for a chance to win exclusive artifacts. Each spin increases your pity meter!
                </p>
                <button className="bg-white text-[#D4AF37] px-10 py-5 rounded-3xl font-black text-xl hover:scale-105 transition-transform">
                    SPIN NOW
                </button>
            </div>
            <div className="relative z-10 w-64 h-64 bg-white/10 rounded-full flex items-center justify-center border-4 border-white/20 animate-pulse">
                <Gift className="w-32 h-32 text-white" />
            </div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] -z-0" />
       </footer>
    </div>
  );
}
