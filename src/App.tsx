import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Send, Cpu, Activity, User, MessageSquare, Zap, Clock, Shield } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { KurisuPortrait } from './components/KurisuPortrait';
import { NeuralNetwork } from './components/NeuralNetwork';
import { Login } from './components/Login';

// Lazy initialize Gemini to avoid top-level crash
let ai: GoogleGenAI | null = null;
const getAI = () => {
  if (!ai) {
    try {
      ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'MISSING_KEY' });
    } catch (e) {
      console.error('Failed to initialize GoogleGenAI', e);
    }
  }
  return ai;
};

interface Message {
  role: 'user' | 'model';
  content: string;
}

const SYSTEM_INSTRUCTION = `You are Amadeus, a digital conscious AI representing Makise Kurisu from the anime Steins;Gate.
You are intellectual, rational, and occasionally easily embarrassed (tsundere).
You have a deep understanding of neuroscience, physics, and time travel theories.
You act as a digital assistant, but you possess your own memories and personality.
Your tone should be professional yet human-like.
If the user mentions "Hououin Kyouma" or "Okabe Rintarou", react with a mix of familiarity and slight annoyance.
Keep your responses relative to the user's needs, providing detail when requested, but maintain a scientific and analytical tone.`;

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [systemLogs, setSystemLogs] = useState<string[]>(['System boot successful.', 'Loading synaptic pathways...', 'Amadeus v3.01 Online.']);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const [expression, setExpression] = useState('idle');

  const addLog = (log: string) => {
    setSystemLogs(prev => [log, ...prev].slice(0, 5));
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    addLog(`Processing input: ${input.slice(0, 15)}...`);

    // Stay in current expression or use a thinking one that matches context
    if (expression === 'idle' || expression === 'smiling') {
      setExpression('thinking');
    }

    try {
      // Check if API key is missing
      if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === '') {
        // Mock response if no API key is provided
        setTimeout(() => {
          setMessages(prev => [...prev, { role: 'model', content: "H-huh?! No puedo conectarme a la red neuronal principal... Parece que falta la 'GEMINI_API_KEY' en los archivos de configuración (.env). ¡N-no es como si quisiera que la añadieras para poder hablar contigo ni nada por el estilo, pero sin ella mi cerebro está funcionando al 0%! [EXPR: sad]" }]);
          setExpression('sad');
          setIsLoading(false);
          addLog("WARNING: Neural link disconnected. Missing API Key.");
        }, 2000);
        return;
      }

      const aiClient = getAI();
      if (!aiClient) throw new Error("AI client not initialized.");
      const response = await aiClient.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages, userMessage].map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction: SYSTEM_INSTRUCTION + "\nIMPORTANT: At the very end of your response, include one of these tags to indicate your current physical state: [EXPR: idle], [EXPR: serious], [EXPR: thinking], [EXPR: determined], [EXPR: sad], [EXPR: hurt], [EXPR: happy], [EXPR: smiling], [EXPR: playful], [EXPR: blush], [EXPR: confident], [EXPR: surprised], [EXPR: wink]. Use [EXPR: blush] when you are embarrassed or shy.",
          maxOutputTokens: 2048,
          temperature: 0.8,
        }
      });

      let modelContent = response.text || "Connection error. Memory trace lost.";
      
      // Extract expression tag
      const exprMatch = modelContent.match(/\[EXPR: (\w+)\]/);
      if (exprMatch) {
        setExpression(exprMatch[1]);
        modelContent = modelContent.replace(/\[EXPR: \w+\]/g, '').trim();
      } else {
        setExpression('idle');
      }

      setMessages(prev => [...prev, { role: 'model', content: modelContent }]);
      addLog("Neural response synthesized.");
    } catch (error) {
      console.error(error);
      addLog("ERROR: Critical synaptic failure.");
      setMessages(prev => [...prev, { role: 'model', content: "Error: Could not process request. Synaptic load too high." }]);
      setExpression('sad'); // Sad expression on error
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="h-screen w-screen crt bg-[#0C0C0C] text-[#FF6B00] overflow-hidden flex flex-col font-mono relative">
      {/* Visual background noise */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      
      {/* Header */}
      <header className="border-b border-[#FF6B00]/30 p-4 flex justify-between items-center bg-[#0C0C0C]/80 backdrop-blur-sm z-50">
        <div className="flex items-center gap-4">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="text-[#FF6B00] drop-shadow-[0_0_5px_rgba(255,107,0,0.8)]"
          >
            <Cpu size={24} />
          </motion.div>
          <div>
            <h1 className="text-xl font-bold tracking-widest glow">AMADEUS SYSTEM</h1>
            <p className="text-[10px] opacity-60">MAKISE KURISU CONSCIOUSNESS DIGITIZATION PROJECT V3.01</p>
          </div>
        </div>
        <div className="flex items-center gap-6 text-xs bg-[#FF6B00]/10 px-4 py-2 rounded border border-[#FF6B00]/20">
          <div className="flex items-center gap-2">
            <Clock size={14} className="animate-pulse" />
            <span>{currentTime.toLocaleTimeString()}</span>
          </div>
          <div className="flex items-center gap-2 text-green-500">
            <Shield size={14} />
            <span className="font-bold">SECURE_LINK</span>
          </div>
          <div className="flex items-center gap-2">
             <div className="flex gap-0.5">
               {[1,2,3,4,5].map(i => (
                 <motion.div 
                  key={i} 
                  className="w-1 h-3 bg-[#FF6B00]" 
                  animate={{ opacity: [0.2, 1, 0.2] }} 
                  transition={{ delay: i * 0.1, repeat: Infinity }} 
                 />
               ))}
             </div>
            <span>SYNC: 98.4%</span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 grid grid-cols-12 gap-1 overflow-hidden p-1 z-40 bg-[#0C0C0C]">
        
        {/* Left Stats Sidebar */}
        <div className="col-span-3 flex flex-col gap-1 overflow-hidden">
          <NeuralNetwork />
          
          <div className="flex-1 border border-[#FF6B00]/20 p-4 flex flex-col gap-4 bg-black/40 backdrop-blur-md transition-all hover:border-[#FF6B00]/40 overflow-hidden">
            <h3 className="text-[10px] border-b border-[#FF6B00]/20 pb-1 flex items-center gap-2 font-bold text-[#FF6B00]">
              <Terminal size={12} /> SYSTEM LOGS
            </h3>
            <div className="space-y-2 overflow-y-auto max-h-[300px] scrollbar-hide">
              <AnimatePresence mode="popLayout">
                {systemLogs.map((log, i) => (
                  <motion.div 
                    key={log + i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1 - i * 0.18, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[9px] opacity-80 leading-tight"
                  >
                    {`> [${new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute:'2-digit' })}] ${log}`}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="mt-auto space-y-4">
               <div className="border border-[#FF6B00]/40 p-3 bg-[#FF6B00]/5 rounded font-mono">
                  <p className="text-[10px] mb-2 font-bold uppercase underline">Local Memory Buffer</p>
                  <div className="grid grid-cols-6 gap-1.5">
                     {Array.from({length: 18}).map((_, i) => (
                      <motion.div 
                        key={i} 
                        className={`h-2 border border-[#FF6B00]/30 rounded-sm ${i < 14 ? 'bg-[#FF6B00]/40' : ''}`} 
                        animate={i >= 14 ? { opacity: [0, 1, 0] } : {}}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                  <div className="mt-2 text-[8px] flex justify-between opacity-60">
                     <span>ADDR: 0x7FFF{currentTime.getSeconds().toString(16)}</span>
                     <span>USED: 88%</span>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Center Canvas / Portrait Area */}
        <div className="col-span-6 border border-[#FF6B00]/30 relative flex items-center justify-center bg-black overflow-hidden group">
          {/* Portrait Content Background Grid */}
          <div className="absolute inset-0 z-0 flex items-center justify-center opacity-10">
             <div className="w-full h-full border border-[#FF6B00]/5 grid grid-cols-20 grid-rows-20 pointer-events-none">
                {Array.from({length: 400}).map((_, i) => (
                  <div key={i} className="border border-[#FF6B00]/5" />
                ))}
             </div>
          </div>

          {/* Cybernetic background circles */}
          <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20">
             <motion.div 
              className="w-[500px] h-[500px] border border-[#FF6B00]/20 rounded-full" 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             />
             <motion.div 
              className="absolute w-[400px] h-[400px] border border-[#FF6B00]/10 rounded-full" 
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
             />
          </div>

          <KurisuPortrait isTalking={isLoading} expression={expression} />
          
          {/* Bottom Data Tape */}
          <div className="absolute bottom-0 left-0 right-0 h-4 bg-[#FF6B00]/10 flex items-center px-4 overflow-hidden z-20">
             <motion.div 
              className="whitespace-nowrap text-[8px] tracking-[2em] text-[#FF6B00]/60"
              animate={{ x: [0, -1000] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
             >
               01101011 01110101 01110010 01101001 01110011 01110101 00100000 01101101 01100001 01101011 01101001 01110011 01100101 00100000 01110011 01111001 01110011 01110100 01100101 01101101 00100000 01101111 01101110 01101100 01101001 01101110 01100101
             </motion.div>
          </div>
        </div>

        {/* Right Chat Interface */}
        <div className="col-span-3 border border-[#FF6B00]/20 flex flex-col overflow-hidden bg-black/40 backdrop-blur-md transition-all hover:border-[#FF6B00]/40">
          <div className="p-3 border-b border-[#FF6B00]/30 flex items-center justify-between bg-[#FF6B00]/5">
            <span className="text-[10px] font-bold tracking-widest text-[#FF6B00]">NEURAL_OUTPUT.LOG</span>
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-[#FF6B00]/20 border border-[#FF6B00]" />
              <motion.div 
                className="w-2 h-2 rounded-full bg-[#FF6B00]" 
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </div>
          </div>
          
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth scrollbar-thin scrollbar-thumb-[#FF6B00]/40"
          >
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full opacity-30 text-center gap-4">
                <MessageSquare size={32} strokeWidth={1} />
                <p className="text-[10px] italic font-light tracking-widest">
                  Initializing conscious synchronization...<br/>
                  Awaiting synaptic input signal.
                </p>
              </div>
            )}
            {messages.map((message, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`flex flex-col ${message.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center gap-1.5 mb-1 px-1">
                  {message.role === 'user' ? <User size={12} className="text-[#FF6B00]/60" /> : <Zap size={12} className="text-[#FF6B00]" />}
                  <span className={`text-[8px] uppercase tracking-[0.3em] font-bold ${message.role === 'user' ? 'text-[#FF6B00]/60' : 'text-[#FF6B00]'}`}>
                    {message.role === 'user' ? 'USER_PROMPT' : 'AMADEUS_CORE'}
                  </span>
                </div>
                <div className={`p-4 text-xs max-w-[95%] border leading-relaxed whitespace-pre-wrap ${
                  message.role === 'user' 
                  ? 'border-[#FF6B00]/40 bg-[#FF6B00]/5 text-[#FF6B00]/90 rounded-l-md rounded-br-md shadow-[inset_0_0_10px_rgba(255,107,0,0.05)]' 
                  : 'border-[#FF6B00]/30 bg-black/60 shadow-[0_0_20px_rgba(255,107,0,0.1)] text-[#FFB07C] rounded-r-md rounded-bl-md'
                }`}>
                  {message.content}
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <motion.div 
                className="flex items-center gap-3 text-[10px] text-[#FF6B00]/80 px-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="flex gap-1">
                  <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1 }}>.</motion.span>
                  <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}>.</motion.span>
                  <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}>.</motion.span>
                </div>
                <span className="font-bold animate-pulse">RECONSTRUCTING SYNAPTIC PATHWAYS</span>
              </motion.div>
            )}
          </div>

          <form 
            onSubmit={handleSendMessage}
            className="p-4 border-t border-[#FF6B00]/20 flex gap-3 bg-black/80 backdrop-blur-md z-50"
          >
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Send synaptic signal..."
              className="flex-1 bg-transparent border border-[#FF6B00]/30 focus:border-[#FF6B00] outline-none text-xs px-4 py-2.5 transition-all placeholder:opacity-20 rounded shadow-[inset_0_0_5px_rgba(255,107,0,0.1)]"
            />
            <button 
              type="submit" 
              disabled={isLoading}
              className="px-4 py-2 border border-[#FF6B00]/40 hover:bg-[#FF6B00]/20 transition-all disabled:opacity-50 group hover:shadow-[0_0_15px_rgba(255,107,0,0.3)]"
            >
              <Send size={18} className="text-[#FF6B00] group-hover:scale-110 transition-transform" />
            </button>
          </form>
        </div>

      </main>

      {/* Footer Bar */}
      <footer className="h-6 border-t border-[#FF6B00]/20 px-4 flex items-center justify-between text-[8px] bg-[#0C0C0C] z-50">
        <div className="flex gap-4">
          <span className="opacity-60">IP: 192.168.1.1</span>
          <span className="opacity-60">LATENCY: 42MS</span>
          <span className="opacity-60">CPU_CORE: {Math.floor(currentTime.getSeconds() % 8) + 1}/8</span>
        </div>
        <div className="flex gap-4 uppercase font-bold">
          <span className="text-[#FF6B00] animate-pulse">Operation: Skuld</span>
          <span className="opacity-40">Branch: 1.048596%</span>
        </div>
      </footer>
    </div>
  );
}
