import React from 'react';
import { motion } from 'motion/react';
import { Network, Brain, Activity } from 'lucide-react';

interface NeuralLayerProps {
  label: string;
  load: number;
  color: string;
}

const NeuralLayer: React.FC<NeuralLayerProps> = ({ label, load, color }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between items-center text-[7px] font-black tracking-widest uppercase">
      <span className="flex items-center gap-1">
        <Activity size={8} /> {label}
      </span>
      <span style={{ color }}>{load.toFixed(2)}%</span>
    </div>
    <div className="h-1.5 bg-black border border-[#FF6B00]/20 rounded-full overflow-hidden">
      <motion.div 
        className="h-full"
        style={{ backgroundColor: color }}
        initial={{ width: 0 }}
        animate={{ width: `${load}%` }}
        transition={{ type: "spring", stiffness: 40 }}
      />
    </div>
  </div>
);

export const NeuralNetwork: React.FC = () => {
  const [synapticData, setSynapticData] = React.useState(
    Array.from({ length: 5 }, () => Array.from({ length: 6 }, () => Math.random()))
  );

  React.useEffect(() => {
    const interval = setInterval(() => {
      setSynapticData(prev => prev.map(layer => layer.map(n => Math.max(0.1, Math.min(0.9, n + (Math.random() - 0.5) * 0.2)))));
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="border border-[#FF6B00]/30 bg-black/60 backdrop-blur-md p-4 space-y-6">
      <div className="flex items-center justify-between border-b border-[#FF6B00]/20 pb-2">
        <h3 className="text-[10px] font-black tracking-[0.2em] flex items-center gap-2">
          <Network size={14} className="text-[#FF6B00]" />
          NEURO_ARCH_V1.4
        </h3>
        <span className="text-[8px] opacity-40">U_ID: MK_405</span>
      </div>

      {/* Layer Visualization */}
      <div className="space-y-4">
        <NeuralLayer label="Temporal Memory" load={84.2} color="#FF6B00" />
        <NeuralLayer label="Linguistic Processor" load={42.8} color="#FF6B00" />
        <NeuralLayer label="Emotional Logic" load={91.5} color="#FF6B00" />
      </div>

      {/* Synaptic Grid */}
      <div className="space-y-2">
        <div className="text-[7px] font-bold opacity-60 uppercase mb-2">Real-time Synaptic Firing</div>
        <div className="grid grid-cols-6 gap-1">
          {synapticData.flat().map((val, i) => (
            <motion.div 
              key={i}
              className="aspect-square border border-[#FF6B00]/10 rounded-sm"
              animate={{ 
                backgroundColor: `rgba(255, 107, 0, ${val * 0.6})`,
                boxShadow: val > 0.7 ? `0 0 8px rgba(255, 107, 0, 0.4)` : 'none'
              }}
              transition={{ duration: 0.2 }}
            />
          ))}
        </div>
      </div>

      {/* Logic Gates */}
      <div className="pt-2">
         <button className="w-full border border-[#FF6B00]/40 text-[8px] font-bold py-2 bg-[#FF6B00]/5 hover:bg-[#FF6B00]/20 transition-colors uppercase tracking-widest">
            Calibrate Synaptic Load
         </button>
      </div>
    </div>
  );
};
