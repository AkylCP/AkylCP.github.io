import { useState } from 'react';
import { motion } from 'motion/react';
import { supabase } from '../../lib/supabase';
import { UserProfile, cn } from '../../types';
import { Camera, Save, Lock, GraduationCap, Building2, User as UserIcon, LogOut } from 'lucide-react';

interface ProfileViewProps {
  language: 'KG' | 'RU' | 'EN';
  profile: UserProfile | null;
  onUpdate: (profile: UserProfile) => void;
}

export default function ProfileView({ language, profile, onUpdate }: ProfileViewProps) {
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState(profile?.username || '');
  const [organization, setOrganization] = useState(profile?.organization || '');
  const [grade, setGrade] = useState(profile?.grade?.toString() || '7');

  const handleUpdate = async () => {
    if (!profile) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('profiles')
      .update({ username, organization, grade: parseInt(grade) })
      .eq('id', profile.id)
      .select()
      .single();
    
    if (!error && data) {
      onUpdate(data);
      alert('Profile updated successfully');
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
       <header className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-5xl font-bold text-[#D4AF37]">
            {language === 'KG' ? 'Жеке кабинет' : language === 'RU' ? 'Профиль' : 'Profile'}
          </h2>
          <button 
            onClick={handleLogout}
            className="px-6 py-3 glass hover:bg-red-500/20 text-red-400 rounded-2xl flex items-center gap-3 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
       </header>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Avatar Section */}
          <div className="glass p-10 rounded-[3rem] flex flex-col items-center">
             <div className="relative group mb-6">
                <div className="w-40 h-40 rounded-full border-4 border-[#D4AF37] p-2 bg-gradient-to-br from-blue-600 to-indigo-900 shadow-2xl relative overflow-hidden">
                   <img 
                    src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.username}`} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    alt="Avatar" 
                   />
                </div>
                <button className="absolute bottom-2 right-2 w-10 h-10 bg-[#D4AF37] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                   <Camera className="w-5 h-5" />
                </button>
             </div>
             <h3 className="text-2xl font-bold mb-1">{profile?.username}</h3>
             <p className="text-gray-500 uppercase tracking-widest text-xs font-black">{profile?.organization}</p>
             
             <div className="mt-8 w-full space-y-4">
                <div className="glass-gold p-4 rounded-2xl text-center">
                   <span className="text-[10px] text-gray-300 uppercase block mb-1">Total ELO</span>
                   <span className="text-2xl font-black text-white">{profile?.elo?.total || 1000}</span>
                </div>
                <div className="glass p-4 rounded-2xl text-center">
                   <span className="text-[10px] text-gray-500 uppercase block mb-1">Som Balance</span>
                   <span className="text-2xl font-black text-[#D4AF37]">{profile?.coins || 0}</span>
                </div>
             </div>
          </div>

          {/* Form Section */}
          <div className="lg:col-span-2 glass p-10 rounded-[3rem] space-y-6">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                   <label className="text-xs uppercase tracking-widest font-bold text-gray-400 flex items-center gap-2">
                     <UserIcon className="w-3 h-3" /> Nickname
                   </label>
                   <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-[#D4AF37]" 
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-xs uppercase tracking-widest font-bold text-gray-400 flex items-center gap-2">
                     <Building2 className="w-3 h-3" /> Organization
                   </label>
                   <input 
                    type="text" 
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-[#D4AF37]" 
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-xs uppercase tracking-widest font-bold text-gray-400 flex items-center gap-2">
                     <GraduationCap className="w-3 h-3" /> Grade
                   </label>
                   <select 
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-[#D4AF37]"
                   >
                     <option value="7">Grade 7</option>
                     <option value="8">Grade 8</option>
                     <option value="9">Grade 9</option>
                     <option value="10">Grade 10</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-xs uppercase tracking-widest font-bold text-gray-400 flex items-center gap-2">
                     <Lock className="w-3 h-3" /> Account Status
                   </label>
                   <div className="w-full bg-green-500/10 border border-green-500/20 text-green-400 rounded-2xl py-4 px-6 font-bold flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      Verified Student
                   </div>
                </div>
             </div>

             <div className="pt-8">
                <button 
                  onClick={handleUpdate}
                  disabled={loading}
                  className="w-full sm:w-auto px-12 py-5 bg-[#D4AF37] text-white rounded-[2rem] font-black text-xl hover:bg-[#B8962D] transition-all shadow-[0_15px_30px_rgba(212,175,55,0.3)]"
                >
                  {loading ? 'Saving Changes...' : 'SAVE SETTINGS'}
                </button>
             </div>
          </div>
       </div>
    </div>
  );
}
