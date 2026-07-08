import React, { useState } from 'react';
import { Mail, Lock, User, ArrowLeft, Award, Sparkles, Eye, EyeOff } from 'lucide-react';

interface AuthPageProps {
  initialRole: 'client' | 'vendor';
  onBack: () => void;
  onSuccess: (userData: { name: string; email: string; role: 'client' | 'vendor' }) => void;
}

export default function AuthPage({ initialRole, onBack, onSuccess }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [role, setRole] = useState<'client' | 'vendor'>(initialRole);
  
  // Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signup' && !name.trim()) {
      alert('Please fill in your name.');
      return;
    }
    if (!email.trim() || !password.trim()) {
      alert('Email and password are required.');
      return;
    }

    // Success response trigger
    onSuccess({
      name: name.trim() || (role === 'client' ? 'Ananya Rao' : 'Royal Saffron'),
      email: email.trim(),
      role: role
    });
  };

  return (
    <div className="bg-[#fcf9f8] min-h-screen pb-20 animate-fade-in relative flex flex-col justify-between">
      {/* Background Subtle Sparkle Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffd9dd_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />

      {/* Top Header Row */}
      <header className="sticky top-0 z-50 bg-[#fcf9f8] border-b border-[#d9c1c2] flex justify-between items-center px-5 py-4 w-full h-16">
        <button 
          onClick={onBack}
          className="p-1 rounded-full hover:bg-[#f0eded] text-[#2e000a] transition-all cursor-pointer flex items-center gap-1.5"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="font-serif text-2xl font-bold text-[#2e000a] italic">ManaVeduka</span>
        <div className="w-6 h-6" /> {/* Spacer */}
      </header>

      {/* Main card */}
      <main className="relative z-10 max-w-md w-full mx-auto px-5 mt-10">
        <div className="bg-white rounded-2xl border border-[#d9c1c2] p-6 md:p-8 shadow-md space-y-6">
          
          {/* Header branding info */}
          <div className="text-center space-y-2">
            <h2 className="font-serif text-3xl font-bold text-[#2e000a]">
              {mode === 'login' ? 'Namaste, Welcome Back' : 'Create Your Account'}
            </h2>
            <p className="text-xs text-[#534344] font-medium leading-relaxed">
              {mode === 'login' 
                ? 'Sign in to access your premium wedding planning dashboard.' 
                : 'Join the most curated premium wedding circle in India.'}
            </p>
          </div>

          {/* Role selector tab */}
          <div className="flex bg-[#f6f3f2] p-1.5 rounded-lg border border-[#d9c1c2]/40">
            <button
              onClick={() => setRole('client')}
              className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded-md transition-all cursor-pointer ${
                role === 'client' 
                  ? 'bg-white text-[#2e000a] shadow-2xs font-extrabold' 
                  : 'text-[#534344]/80 hover:text-[#2e000a]'
              }`}
            >
              Client Circle
            </button>
            <button
              onClick={() => setRole('vendor')}
              className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded-md transition-all cursor-pointer ${
                role === 'vendor' 
                  ? 'bg-white text-[#2e000a] shadow-2xs font-extrabold' 
                  : 'text-[#534344]/80 hover:text-[#2e000a]'
              }`}
            >
              Vendor Partner
            </button>
          </div>

          {/* Auth form */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            
            {/* Name - only on signup */}
            {mode === 'signup' && (
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Your Name / Brand</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#867274]" />
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya Rao"
                    className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 pl-10 text-xs focus:border-[#2e000a] focus:ring-1 focus:ring-[#2e000a] outline-none"
                    required
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#867274]" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@manaveduka.com"
                  className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 pl-10 text-xs focus:border-[#2e000a] focus:ring-1 focus:ring-[#2e000a] outline-none"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest flex justify-between">
                <span>Password</span>
                {mode === 'login' && (
                  <span 
                    onClick={() => alert('OTP reset link dispatched.')}
                    className="text-[9px] font-semibold text-[#7a580f] lowercase hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </span>
                )}
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#867274]" />
                <input 
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 pl-10 pr-10 text-xs focus:border-[#2e000a] focus:ring-1 focus:ring-[#2e000a] outline-none"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#867274] hover:text-[#2e000a]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-[#2e000a] hover:bg-[#2e000a]/90 text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-lg shadow-sm active:scale-98 transition-all cursor-pointer mt-4"
            >
              {mode === 'login' ? 'Sign In Securely' : 'Create My Account'}
            </button>
          </form>

          <div className="h-px bg-[#d9c1c2]/30 my-2" />

          {/* Toggle mode links */}
          <div className="text-center">
            <p className="text-xs font-semibold text-[#534344]">
              {mode === 'login' ? "New to ManaVeduka? " : "Already have an account? "}
              <button
                onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                className="text-[#2e000a] underline font-extrabold cursor-pointer"
              >
                {mode === 'login' ? 'Sign Up' : 'Log In'}
              </button>
            </p>
          </div>
        </div>
      </main>

      {/* Decorative Brand Accent Footer */}
      <footer className="relative py-8 flex flex-col items-center justify-center text-center px-5 mt-auto">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-[1px] w-8 bg-[#d9c1c2]"></div>
          <Sparkles className="w-4 h-4 text-[#7a580f]" />
          <div className="h-[1px] w-8 bg-[#d9c1c2]"></div>
        </div>
        <p className="text-[10px] text-[#534344]/80 font-bold uppercase tracking-widest">
          Secured by ManaVeduka Identity Shield
        </p>
      </footer>
    </div>
  );
}
