import { useState } from 'react';
import { motion } from 'motion/react';
import { supabase } from '../../lib/supabase';
import { Mail, Lock, User as UserIcon, Building2, School, GraduationCap, ArrowRight, ShieldCheck } from 'lucide-react';
import { cn } from '../../types';

export default function AuthScreen({ onAuthSuccess }: { onAuthSuccess: () => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');
  const [organization, setOrganization] = useState('');
  const [grade, setGrade] = useState('7');

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (pass: string) => 
    pass.length >= 8 && /[A-Z]/.test(pass) && /[!@#$%^&*(),.?":{}|<>]/.test(pass);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!validateEmail(email)) {
      setError('Invalid email format');
      setLoading(false);
      return;
    }

    if (!isLogin) {
      if (!validatePassword(password)) {
        setError('Password must be 8+ chars, 1 uppercase, 1 symbol');
        setLoading(false);
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match');
        setLoading(false);
        return;
      }
      if (!username || !organization) {
        setError('All fields are required');
        setLoading(false);
        return;
      }
    }

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { data: { user }, error: signUpError } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            data: {
              username,
              organization,
              grade: parseInt(grade)
            }
          }
        });
        if (signUpError) throw signUpError;
        
        if (user) {
          // Create profile in DB
          const { error: profileError } = await supabase.from('profiles').insert({
            id: user.id,
            username,
            organization,
            grade: parseInt(grade),
            coins: 100, // Initial coins
            elo: { total: 1000 }
          });
          if (profileError) {
             if (profileError.message.includes('row-level security')) {
                 throw new Error("Supabase RLS Error: Вам нужно отключить RLS или добавить политики для таблицы profiles в Supabase SQL Editor: `alter table profiles disable row level security;`");
             }
             throw profileError;
          }
        }
      }
      onAuthSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-[#050B18]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card w-full max-w-md p-8 relative overflow-hidden"
      >
        {/* Branding */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--gold)', boxShadow: '0 0 30px rgba(212,175,55,0.4)' }}>
            <ShieldCheck className="text-[#050B18] w-10 h-10" />
          </div>
          <h2 className="logo text-3xl">Akyl<span>Competition</span></h2>
          <p className="text-slate-400 text-xs mt-1 uppercase tracking-widest font-medium">Presidential School Portal</p>
        </div>

        <div className="flex gap-2 mb-8 bg-white/5 p-1 rounded-full">
          <button 
            onClick={() => setIsLogin(true)}
            className={cn(
              "flex-1 py-2 px-4 rounded-full text-sm font-bold transition-all",
              isLogin ? "bg-[#D4AF37] text-[#050B18]" : "text-gray-400 hover:text-white hover:bg-white/5"
            )}
          >
            LOGIN
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={cn(
              "flex-1 py-2 px-4 rounded-full text-sm font-bold transition-all",
              !isLogin ? "bg-[#D4AF37] text-[#050B18]" : "text-gray-400 hover:text-white hover:bg-white/5"
            )}
          >
            REGISTER
          </button>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {!isLogin && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="grid grid-cols-1 gap-4 overflow-hidden"
            >
              <div className="relative">
                <UserIcon className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Username" 
                  className="w-full bg-black/20 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-[#D4AF37] outline-none transition-all placeholder:text-slate-600"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="relative">
                <Building2 className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Organization (e.g. Akylman)" 
                  className="w-full bg-black/20 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-[#D4AF37] outline-none transition-all placeholder:text-slate-600"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  required
                />
              </div>
              <div className="relative">
                <GraduationCap className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
                <select 
                  className="w-full bg-black/20 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-[#D4AF37] outline-none appearance-none transition-all text-slate-300"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  required
                >
                  <option value="7">Grade 7</option>
                  <option value="8">Grade 8</option>
                  <option value="9">Grade 9</option>
                  <option value="10">Grade 10</option>
                </select>
              </div>
            </motion.div>
          )}

          <div className="relative">
            <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
            <input 
              type="email" 
              placeholder="Email" 
              className="w-full bg-black/20 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-[#D4AF37] outline-none transition-all placeholder:text-slate-600"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full bg-black/20 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-[#D4AF37] outline-none transition-all placeholder:text-slate-600"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {!isLogin && (
            <div className="relative overflow-hidden">
              <ShieldCheck className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
              <input 
                type="password" 
                placeholder="Repeat Password" 
                className="w-full bg-black/20 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-[#D4AF37] outline-none transition-all placeholder:text-slate-600"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          )}

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }}
              className="text-red-400 text-xs py-3 px-4 bg-red-400/10 rounded-xl border border-red-400/20"
            >
              {error}
            </motion.div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#D4AF37] hover:bg-[#B8962D] text-[#050B18] font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-[0_10px_20px_rgba(212,175,55,0.2)] disabled:opacity-50 mt-2"
          >
            {loading ? 'Processing...' : (isLogin ? 'LOG IN' : 'CREATE ACCOUNT')}
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <p className="text-center mt-6 text-slate-500 text-xs px-4">
          By continuing, you agree to the Akylman Presidential School terms of use and privacy policy.
        </p>
      </motion.div>
    </div>
  );
}

