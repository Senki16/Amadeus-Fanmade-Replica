import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, User, ArrowRight, ShieldCheck, Terminal } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('SALIERI');
  const [password, setPassword] = useState('************');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    
    // Simulate system verification
    setTimeout(() => {
      onLogin();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-[#0a0a0a] flex items-center justify-center overflow-hidden font-mono selection:bg-[#FF6000] selection:text-white">
      {/* Background Layer: Tunnel/Grunge Effect */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
         <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-gray-500/20 to-transparent mix-blend-overlay" />
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-50" />
      </div>

      {/* Grid Layer */}
      <div 
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{ 
          backgroundImage: `linear-gradient(#FF6B00 1px, transparent 1px), linear-gradient(90deg, #FF6B00 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Binary Rain Decor */}
      <div className="absolute top-0 right-0 p-8 text-[10px] text-[#FF6B00]/20 flex gap-8 pointer-events-none overflow-hidden select-none">
        <div className="flex flex-col">
          {Array.from({length: 20}).map((_, i) => (
            <span key={i}>{Math.random() > 0.5 ? '110010101' : '011100010'}</span>
          ))}
        </div>
        <div className="flex flex-col mt-12">
          {Array.from({length: 25}).map((_, i) => (
            <span key={i}>{Math.random() > 0.5 ? '/8000/1000/' : '/1111/0000/'}</span>
          ))}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-md p-8"
      >
        {/* Amadeus Logo Concept */}
        <div className="flex flex-col items-center mb-16 relative scale-110">
          <motion.div 
            className="text-[130px] font-black leading-none italic relative select-none"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [1, 0.8, 1, 0.9, 1],
              textShadow: [
                "0 0 20px rgba(255,107,0,0.5)",
                "2px 0 0px rgba(255,0,0,0.3), -2px 0 0px rgba(0,0,255,0.3)",
                "0 0 20px rgba(255,107,0,0.5)"
              ]
            }}
            transition={{ duration: 0.1, repeat: Infinity, repeatType: "mirror", repeatDelay: 3 }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#FFB800] via-[#FF6000] to-[#4B0000] drop-shadow-[0_4px_10px_rgba(255,96,0,0.3)]">
              A
            </span>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[25%] bg-black/60 backdrop-blur-md border-y-2 border-[#FFB800]/70 -rotate-2 flex items-center justify-center shadow-[0_0_30px_rgba(255,184,0,0.2)]">
               <span className="text-[22px] tracking-[0.9em] font-black italic text-[#FFB800] glow-text uppercase">amadeus</span>
            </div>
          </motion.div>
          <motion.div 
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 0.05, repeat: Infinity }}
            className="mt-6 text-[9px] tracking-[0.6em] text-[#FFB800]/60 font-black uppercase italic"
          >
            System_Access_Portal // Neural_Sync_v3.0.1
          </motion.div>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2 group">
            <label className="text-[#FFB800] text-sm font-black uppercase italic tracking-widest pl-2 border-l-2 border-[#FFB800]">Username:</label>
            <div className="relative">
              <input 
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-black/80 border-2 border-[#FFB800]/30 hover:border-[#FFB800]/60 focus:border-[#FFB800] text-[#FFB800] px-4 py-3 outline-none transition-all rounded-sm font-black italic text-lg"
              />
              <User className="absolute right-4 top-1/2 -translate-y-1/2 text-[#FFB800]/40" size={18} />
            </div>
          </div>

          <div className="space-y-2 group">
            <label className="text-[#FFB800] text-sm font-black uppercase italic tracking-widest pl-2 border-l-2 border-[#FFB800]">Password:</label>
            <div className="relative flex gap-3">
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex-1 bg-black/80 border-2 border-[#FFB800]/30 hover:border-[#FFB800]/60 focus:border-[#FFB800] text-[#FFB800] px-4 py-3 outline-none transition-all rounded-sm font-black italic text-lg"
              />
              <button 
                type="submit"
                disabled={isAuthenticating}
                className="bg-[#FFB800] text-black px-6 flex items-center justify-center hover:bg-[#FFD700] transition-colors rounded-sm group active:scale-95 disabled:opacity-50"
              >
                {isAuthenticating ? (
                  <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Footer info */}
        <div className="mt-12 pt-8 border-t border-[#FF6B00]/10 flex justify-between items-center opacity-50 text-[10px] font-bold italic tracking-tighter uppercase text-[#FF6B00]">
          <div className="flex items-center gap-2">
            <Terminal size={12} />
            <span>Connection_Secure.enc</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={12} />
            <span>Victor_Chondria_Protocol</span>
          </div>
        </div>
      </motion.div>

      {/* Decorative corners */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-[#FF6B00]/20" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-[#FF6B00]/20" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-[#FF6B00]/20" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-[#FF6B00]/20" />

      {/* Authenticating Overlay */}
      <AnimatePresence>
        {isAuthenticating && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center"
          >
             <div className="text-[#FF6B00] mb-4 font-black italic tracking-[0.5em] animate-pulse">CONNECTING_TO_AMADEUS...</div>
             <div className="w-64 h-1 bg-[#1a1a1a] relative overflow-hidden">
                <motion.div 
                  className="absolute inset-y-0 left-0 bg-[#FF6B00]"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.8, ease: "easeInOut" }}
                />
             </div>
             <div className="mt-8 grid grid-cols-2 gap-x-12 gap-y-2 text-[10px] text-[#FF6B00]/40 font-mono uppercase">
                <span>Memory_Init [OK]</span>
                <span>Neural_Sync [OK]</span>
                <span>Temporal_Anchor [READY]</span>
                <span>User_Auth [VERIFIED]</span>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
