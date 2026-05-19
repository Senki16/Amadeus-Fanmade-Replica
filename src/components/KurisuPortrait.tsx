import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Zap, Activity } from 'lucide-react';

interface KurisuPortraitProps {
  isTalking: boolean;
  expression?: string;
}

const EXPRESSION_MAP: Record<string, { basePrefix: string, breathSpeed: number, breathIntensity: number }> = {
  idle: { basePrefix: 'JSD_400007', breathSpeed: 0.001, breathIntensity: 0.003 },
  serious: { basePrefix: 'JSD_400008', breathSpeed: 0.0012, breathIntensity: 0.002 },
  thinking: { basePrefix: 'JSD_400009', breathSpeed: 0.0008, breathIntensity: 0.0025 },
  determined: { basePrefix: 'JSD_40000a', breathSpeed: 0.0015, breathIntensity: 0.002 },
  sad: { basePrefix: 'JSD_40000b', breathSpeed: 0.0007, breathIntensity: 0.004 },
  hurt: { basePrefix: 'JSD_40000c', breathSpeed: 0.002, breathIntensity: 0.005 },
  happy: { basePrefix: 'JSE_400001', breathSpeed: 0.0015, breathIntensity: 0.003 },
  smiling: { basePrefix: 'JSE_400002', breathSpeed: 0.0012, breathIntensity: 0.003 },
  playful: { basePrefix: 'JSE_400003', breathSpeed: 0.0018, breathIntensity: 0.004 },
  blush: { basePrefix: 'JSD_40000c', breathSpeed: 0.0025, breathIntensity: 0.006 },
  confident: { basePrefix: 'JSE_400005', breathSpeed: 0.0012, breathIntensity: 0.002 },
  surprised: { basePrefix: 'JSE_400006', breathSpeed: 0.003, breathIntensity: 0.007 },
  wink: { basePrefix: 'JSE_400007', breathSpeed: 0.0015, breathIntensity: 0.003 },
  // Aliases for compatibility
  shy: { basePrefix: 'JSD_40000c', breathSpeed: 0.0025, breathIntensity: 0.006 },
  embarrassed: { basePrefix: 'JSD_40000c', breathSpeed: 0.0025, breathIntensity: 0.006 },
  anger: { basePrefix: 'JSD_40000c', breathSpeed: 0.002, breathIntensity: 0.005 }, // Hurt/Angry
};

export const KurisuPortrait: React.FC<KurisuPortraitProps> = ({ isTalking, expression = 'idle' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const imagesRef = useRef<Record<string, HTMLImageElement>>({});
  const [filterIntensity, setFilterIntensity] = useState(0);

  const config = EXPRESSION_MAP[expression] || EXPRESSION_MAP.idle;
  const { basePrefix, breathSpeed, breathIntensity } = config;

  const [prevBasePrefix, setPrevBasePrefix] = useState(basePrefix);
  const [blend, setBlend] = useState(1);

  // Smooth attribute handling
  useEffect(() => {
    let anim: number;
    const update = () => {
      // Blend factor
      setBlend(prev => {
        if (basePrefix === prevBasePrefix) return 1;
        const next = prev + 0.1;
        if (next >= 1) {
          setPrevBasePrefix(basePrefix);
          return 1;
        }
        return next;
      });

      // Filter intensity
      setFilterIntensity(prev => {
        const target = isTalking ? 1 : 0;
        const diff = target - prev;
        return prev + diff * 0.1;
      });

      anim = requestAnimationFrame(update);
    };
    anim = requestAnimationFrame(update);
    return () => cancelAnimationFrame(anim);
  }, [basePrefix, prevBasePrefix, isTalking]);

  useEffect(() => {
    if (basePrefix !== prevBasePrefix) {
      setBlend(0);
    }
  }, [basePrefix, prevBasePrefix]);

  // Preload frames for current expression
  useEffect(() => {
    const frames = ['00', '01', '02'];
    frames.forEach(frameSuffix => {
      const img = new Image();
      const path = `/assets v2/CRS_${basePrefix}${frameSuffix}.png`;
      img.src = path;
      img.onload = () => {
        imagesRef.current[`${basePrefix}_${frameSuffix}`] = img;
      };
    });
  }, [basePrefix]);

  // Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !canvas) return;

    let talkFrame = 0;
    let lastTalkSwitch = 0;

    const render = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Determine which frame to show
      let currentFrameSuffix = '00';
      if (isTalking) {
        // Toggle between base (00) and mouth open (02)
        if (time - lastTalkSwitch > 120) {
          talkFrame = talkFrame === 0 ? 2 : 0;
          lastTalkSwitch = time;
        }
        currentFrameSuffix = talkFrame === 2 ? '02' : '00';
      } else if (isBlinking) {
        currentFrameSuffix = '01';
      }

      const drawFrame = (prefix: string, alpha: number) => {
        const img = imagesRef.current[`${prefix}_${currentFrameSuffix}`] || imagesRef.current[`${prefix}_00`];
        
        if (img && img.complete) {
          // Ambient animations
          const configCurrent = EXPRESSION_MAP[expression] || EXPRESSION_MAP.idle;
          const { breathSpeed: bS, breathIntensity: bI } = configCurrent;
          
          const breathCycle = Math.sin(time * bS);
          const presenceSway = Math.cos(time * 0.0005) * 2;
          const microExpressionJitter = isTalking ? (Math.random() - 0.5) * 0.5 : 0;

          const zoom = 0.8; 
          const blinkScale = isBlinking && !isTalking ? 0.998 : 1;
          const breathScale = 1 + breathCycle * bI;

          const imgAspect = img.naturalWidth / img.naturalHeight;
          const height = canvas.height * zoom * blinkScale * breathScale;
          const width = height * imgAspect;
          
          const x = (canvas.width - width) / 2 + presenceSway + microExpressionJitter;
          const y = (canvas.height - height) - (breathCycle * 5);

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.filter = `brightness(${1 + filterIntensity * 0.08}) contrast(${1 + filterIntensity * 0.05})`;
          ctx.drawImage(img, x, y, width, height);
          ctx.restore();
        }
      };

      if (blend < 1 && prevBasePrefix !== basePrefix) {
        drawFrame(prevBasePrefix, 1 - blend);
        drawFrame(basePrefix, blend);
      } else {
        drawFrame(basePrefix, 1);
      }

      requestAnimationFrame(render);
    };

    const animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [isTalking, isBlinking, filterIntensity, basePrefix]);

  // Handle blinking
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      if (!isTalking) {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 120);
      }
    }, 4500 + Math.random() * 3000);
    return () => clearInterval(blinkInterval);
  }, [isTalking]);

  return (
    <motion.div 
      className="z-10 relative group"
      initial={{ scale: 0.98, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.5 }}
      id="kurisu-portrait-container"
    >
      <div className="w-[480px] h-[600px] border border-[#FF6B00] bg-black/95 relative overflow-hidden group shadow-[0_0_100px_rgba(255,107,0,0.15)] ring-1 ring-[#FF6B00]/40 ring-inset">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-[0.15] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #FF6B00 1px, transparent 0)', backgroundSize: '24px 24px' }} />

        {/* Scanlines */}
        <div className="absolute inset-0 pointer-events-none z-20 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-30" />
        
        {/* Visualizer */}
        <div className="absolute bottom-6 left-8 right-8 h-12 flex items-end gap-[2px] p-1.5 z-30 bg-[#FF6B00]/5 border border-[#FF6B00]/20 rounded-sm">
          {Array.from({length: 44}).map((_, i) => (
            <motion.div 
              key={i} 
              className="flex-1 bg-[#FF6B00]/80 shadow-[0_0_8px_#FF6B00]"
              animate={isTalking ? { height: ["10%", `${Math.random() * 95 + 5}%`, "10%"] } : { height: "10%" }}
              transition={{ duration: 0.15 + Math.random() * 0.25, repeat: Infinity }}
            />
          ))}
        </div>

        {/* Badges */}
        <div className="absolute top-6 left-6 z-30 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-[9px] border border-[#FF6B00] px-4 py-1.5 bg-black text-[#FF6B00] font-black tracking-[0.2em] shadow-[3px_3px_0_#FF6B00]">
            <Zap size={10} className="fill-[#FF6B00]" />
            <span>BRAIN_SYNC: {isTalking ? '99.2%' : '94.8%'}</span>
          </div>
          <div className="flex items-center gap-2 text-[9px] border border-[#FF6B00]/40 px-4 py-1 bg-black/90 text-[#FF6B00]/80 font-bold uppercase">
            <Activity size={10} />
            <span>EXPR_MODE: {expression}</span>
          </div>
        </div>

        {/* Canvas Portrait */}
        <div className="relative w-full h-full flex items-end justify-center pb-16">
          {/* Background Square Decoration */}
          <div className="absolute inset-x-12 top-24 bottom-32 border border-[#FF6B00]/20 bg-[#FF6B00]/5 z-0" />
          <div className="absolute inset-x-16 top-28 bottom-36 border border-[#FF6B00]/10 bg-[#FF6B00]/2 z-0" />

          <canvas 
            ref={canvasRef}
            width={960} 
            height={1200}
            className="w-full h-full object-contain relative z-10"
          />
          
          {/* Ambient Glow */}
          <div className="absolute inset-x-0 bottom-24 h-[65%] flex justify-center pointer-events-none opacity-[0.12]">
             <div className="w-[80%] h-full bg-[#FF6B00] blur-[100px] rounded-full animate-pulse" />
          </div>

          {/* Glitch Overlay */}
          {isTalking && (
            <motion.div 
               className="absolute inset-0 bg-[#FF6B00]/15 mix-blend-color-dodge z-15 pointer-events-none"
               animate={{ opacity: [0, 0.2, 0, 0.1, 0], x: [-1, 1, 0] }}
               transition={{ duration: 0.12, repeat: Infinity }}
            />
          )}
        </div>

        {/* Brackets */}
        <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-[#FF6B00] mt-3 ml-3 opacity-90 shadow-[0_0_10px_#FF6B00]" />
        <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-[#FF6B00] mt-3 mr-3 opacity-90 shadow-[0_0_10px_#FF6B00]" />
        <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-[#FF6B00] mb-3 ml-3 opacity-90 shadow-[0_0_10px_#FF6B00]" />
        <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-[#FF6B00] mb-3 mr-3 opacity-90 shadow-[0_0_10px_#FF6B00]" />
      </div>
      
      <div className="absolute -bottom-16 left-0 right-0 flex flex-col items-center gap-2">
        <div className="flex gap-2">
          {Array.from({length: 5}).map((_, i) => (
            <motion.div key={i} className="w-1.5 h-1.5 bg-[#FF6B00]" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ delay: i * 0.2, repeat: Infinity }} />
          ))}
        </div>
        <span className="text-[14px] tracking-[0.8em] text-[#FF6B00] font-black italic uppercase glow-text">
          {isTalking ? 'Synaptic_Emission' : 'Cognitive_Sync_Active'}
        </span>
      </div>
    </motion.div>
  );
};
