
import React, { useState } from 'react';
import { UserRole } from '../types';

interface LoginPageProps {
  onLogin: (role: UserRole) => void;
  onBack: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBack }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.CUSTOMER);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate authentication
    setTimeout(() => {
      onLogin(selectedRole);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="max-w-5xl w-full bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-emerald-50">
        
        {/* Left Side: Image/Branding */}
        <div className="md:w-1/2 relative hidden md:block">
          <img 
            src="https://images.unsplash.com/photo-1560613247-497d5a570c94?auto=format&fit=crop&q=80&w=1000" 
            className="w-full h-full object-cover brightness-[0.85]" 
            alt="Henna Art" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent flex flex-col justify-end p-12">
            <h2 className="text-4xl font-bold text-white font-serif mb-4 italic">Adorn Your Stories.</h2>
            <p className="text-emerald-100/90 text-lg leading-relaxed font-light">
              Join the most exclusive community of henna artists and enthusiasts. Discover, book, and celebrate artistry.
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center bg-white">
          <div className="mb-10 text-center md:text-left">
            <button 
              onClick={onBack}
              className="mb-6 text-emerald-800 text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:text-emerald-600 transition-colors"
            >
              <i className="fa-solid fa-arrow-left"></i>
              Back to Home
            </button>
            <h1 className="text-4xl font-bold text-emerald-950 font-serif mb-2">
              {isSignUp ? 'Create Account' : 'Secure Entrance'}
            </h1>
            <p className="text-emerald-700/60 font-medium">
              {isSignUp ? 'Start your journey with Henza today.' : 'Sign in to access your dashboard.'}
            </p>
          </div>

          {/* Refined Role Selector - Fixed scrolling and artifacts */}
          <div className="inline-flex w-full bg-emerald-50/80 p-1.5 rounded-2xl mb-10 border border-emerald-100/50">
            <button 
              type="button"
              onClick={() => setSelectedRole(UserRole.CUSTOMER)}
              className={`flex-1 py-3 px-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                selectedRole === UserRole.CUSTOMER 
                  ? 'bg-white text-emerald-900 shadow-[0_4px_12px_rgba(0,0,0,0.05)] translate-y-[-1px]' 
                  : 'text-emerald-800/40 hover:text-emerald-800/60'
              }`}
            >
              Customer
            </button>
            <button 
              type="button"
              onClick={() => setSelectedRole(UserRole.ARTIST)}
              className={`flex-1 py-3 px-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                selectedRole === UserRole.ARTIST 
                  ? 'bg-white text-emerald-900 shadow-[0_4px_12px_rgba(0,0,0,0.05)] translate-y-[-1px]' 
                  : 'text-emerald-800/40 hover:text-emerald-800/60'
              }`}
            >
              Artist
            </button>
            <button 
              type="button"
              onClick={() => setSelectedRole(UserRole.ADMIN)}
              className={`flex-1 py-3 px-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                selectedRole === UserRole.ADMIN 
                  ? 'bg-amber-500 text-white shadow-[0_4px_15px_rgba(245,158,11,0.3)] translate-y-[-1px]' 
                  : 'text-amber-800/40 hover:text-amber-800/60'
              }`}
            >
              <i className="fa-solid fa-crown mr-1.5"></i> Boss
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {isSignUp && (
              <div className="animate-in slide-in-from-top-2 duration-300">
                <label className="block text-[10px] font-bold text-emerald-800 uppercase tracking-widest mb-2 px-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Enter your name"
                  className="w-full bg-emerald-50/50 border border-emerald-100 rounded-2xl px-5 py-4 outline-none focus:bg-white focus:border-emerald-500 transition-all text-emerald-900 placeholder:text-emerald-200"
                />
              </div>
            )}

            <div>
              <label className="block text-[10px] font-bold text-emerald-800 uppercase tracking-widest mb-2 px-1">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-emerald-50/50 border border-emerald-100 rounded-2xl px-5 py-4 outline-none focus:bg-white focus:border-emerald-500 transition-all text-emerald-900 placeholder:text-emerald-200"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2 px-1">
                <label className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest">Password</label>
                {!isSignUp && (
                  <button type="button" className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest hover:text-emerald-600">Forgot?</button>
                )}
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-emerald-50/50 border border-emerald-100 rounded-2xl px-5 py-4 outline-none focus:bg-white focus:border-emerald-500 transition-all text-emerald-900 placeholder:text-emerald-200"
              />
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className={`w-full text-white font-black text-sm uppercase tracking-[0.2em] py-5 rounded-2xl shadow-xl transition-all active:scale-[0.98] disabled:opacity-70 mt-4 ${
                selectedRole === UserRole.ADMIN 
                  ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/20' 
                  : 'bg-emerald-800 hover:bg-emerald-950 shadow-emerald-900/20'
              }`}
            >
              {isLoading ? (
                <i className="fa-solid fa-circle-notch fa-spin text-xl"></i>
              ) : (
                isSignUp ? `Join as ${selectedRole}` : `Sign In as ${selectedRole === UserRole.ADMIN ? 'Boss' : selectedRole}`
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-xs text-emerald-800/40 font-bold uppercase tracking-widest">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}
              <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="ml-2 text-emerald-600 hover:text-emerald-800 transition-colors"
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
