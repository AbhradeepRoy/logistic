import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  BrainCircuit, 
  CheckCircle2, 
  Clock, 
  Navigation,
  ArrowRight,
  RefreshCcw,
  Sparkles,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Resource, Request, AllocationSuggestion } from '../../types';
import { getPredictiveAllocation } from '../../services/aiService';
import { cn } from '../../utils/cn';

interface Props {
  resources: Resource[];
  requests: Request[];
  isEmergency?: boolean;
}

export default function AllocationEngine({ resources, requests, isEmergency }: Props) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [suggestions, setSuggestions] = useState<AllocationSuggestion[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const runEngine = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    const results = await getPredictiveAllocation(resources, requests.filter(r => r.status === 'Pending'));
    setSuggestions(results);
    setIsProcessing(false);
  };

  useEffect(() => {
    runEngine();
  }, [resources, requests, isEmergency]);

  return (
    <div className="flex flex-col h-full gap-12 animate-in fade-in slide-in-from-right-4 duration-700 font-sans">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h3 className="header-serif text-7xl italic">Engine.</h3>
          <p className="mono-label mt-4">Autonomous Matrix // Predictive Deployment</p>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="relative">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-editorial-dim" />
             <input 
               type="text" 
               placeholder="IDENTIFY_REQUEST" 
               className="bg-editorial-bg border border-editorial-border pl-12 pr-6 py-3 font-mono text-[10px] text-editorial-ink focus:border-editorial-accent outline-none w-72 uppercase"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
          </div>
          <button 
            onClick={runEngine}
            disabled={isProcessing}
            className="px-8 py-3 bg-editorial-ink text-black font-black text-xs transition-all flex items-center gap-3 active:scale-95 disabled:opacity-50"
          >
            <RefreshCcw className={cn("w-4 h-4", isProcessing && "animate-spin")} />
            RE-PROCESS GRID
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 xl:grid-cols-3 gap-16 border-t border-editorial-border pt-12">
        {/* Recommended Actions List */}
        <div className="xl:col-span-2 space-y-12">
          <div className="flex items-center justify-between">
             <h4 className="mono-label">
               {isProcessing ? "SYNCHRONIZING..." : `${suggestions.length} Optimal Vectors Identified`}
             </h4>
          </div>

          <AnimatePresence mode="popLayout">
            {isProcessing ? (
              <div className="space-y-8">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-40 border border-editorial-border animate-pulse bg-zinc-900/10" />
                ))}
              </div>
            ) : (
              <div className="space-y-8">
                {suggestions.map((suggestion, idx) => {
                  const request = requests.find(r => r.id === suggestion.requestId);
                  const resource = resources.find(r => r.id === suggestion.resourceId);

                  return (
                    <motion.div
                      key={suggestion.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1, duration: 0.5 }}
                      className="group border border-editorial-border p-10 hover:bg-zinc-900/40 hover:border-editorial-accent transition-all relative overflow-hidden"
                    >
                      {/* Efficiency Badge */}
                      <div className="absolute top-10 right-10 flex flex-col items-end">
                         <span className="font-serif italic text-4xl text-editorial-accent">{suggestion.efficiencyScore}%</span>
                         <span className="mono-label text-[8px] mt-1">AI_MATCH_SCORE</span>
                      </div>

                      <div className="flex gap-10 items-start">
                        <div className="flex flex-col items-center gap-2 pt-2">
                          <div className={cn(
                             "w-12 h-12 flex items-center justify-center border border-editorial-border",
                             isEmergency ? "text-editorial-accent border-editorial-accent" : "text-zinc-500"
                          )}>
                             <Zap className="w-6 h-6" />
                          </div>
                        </div>

                        <div className="flex-1">
                          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
                             <div>
                               <h5 className="font-serif italic text-3xl mb-1">{request?.requesterName}</h5>
                               <span className="mono-label opacity-40">SIGNAL_REF: {request?.id}</span>
                             </div>
                             <div className="flex items-center gap-6 mt-4 md:mt-0 font-mono text-[10px] tracking-widest text-editorial-dim">
                                <span className="flex items-center gap-2 underline decoration-editorial-accent/30 underline-offset-4">ETA // {suggestion.eta}</span>
                                <span>DIST // 4.2 KM</span>
                             </div>
                          </div>

                          <div className="flex items-center gap-4 mb-4 border-l-2 border-editorial-accent pl-6 py-2">
                            <span className="text-lg font-light text-editorial-dim">{resource?.name}</span>
                            <ArrowRight className="w-4 h-4 text-editorial-accent" />
                            <span className="text-lg font-bold text-editorial-ink">{suggestion.quantity} {resource?.unit}</span>
                          </div>

                          <p className="font-serif italic text-sm text-editorial-dim leading-relaxed max-w-2xl mt-6 opacity-60">
                            "{suggestion.reasoning}"
                          </p>
                        </div>
                      </div>

                      <div className="mt-12 flex items-center justify-between border-t border-editorial-border/30 pt-10">
                         <button className="mono-label hover:text-white transition-colors">
                            DOWNLOAD_METRICS
                         </button>
                         <button className="px-10 py-3 bg-editorial-bg border border-editorial-ink text-editorial-ink hover:bg-editorial-ink hover:text-black font-black text-xs transition-all uppercase tracking-widest shadow-none">
                            Execute Deployment
                         </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Engine Dashboard Sidebar */}
        <div className="space-y-16">
           <div className="border border-editorial-border p-10">
              <h4 className="mono-label mb-10 flex items-center justify-between">
                GRID_HEALTH
                <span className="text-green-500 font-black">99.8%</span>
              </h4>
              <div className="space-y-10">
                 <HealthBar label="Processing Power" value={92} />
                 <HealthBar label="Inference Grid" value={88} />
                 <HealthBar label="Network Latency" value={14} isInverse />
              </div>
           </div>

           <div className="border border-editorial-border p-10 bg-[#111] relative overflow-hidden">
              <h4 className="mono-label mb-6">Algorithm Spectrum</h4>
              <p className="font-serif italic text-4xl mb-2">VULCAN-X7</p>
              <p className="mono-label text-[8px] opacity-40 mb-8 underline decoration-editorial-accent">Self-Correction Protocol Enabled</p>
              
              <div className="space-y-4">
                 {[
                   "Multi-vector demand forecasting",
                   "Priority matrix weighting",
                   "Autonomous redistribution"
                 ].map((text, i) => (
                   <div key={i} className="flex items-center gap-4 font-mono text-[9px] uppercase text-editorial-dim">
                      <div className="w-1.5 h-1.5 bg-editorial-accent" />
                      {text}
                   </div>
                 ))}
              </div>
           </div>

           <div className="p-10 border border-editorial-border italic font-serif text-lg leading-relaxed text-editorial-dim text-center">
              "The system has improved accuracy by 4.2% since yesterday based on outcome audits."
              <div className="mono-label mt-6 text-[8px] text-editorial-accent">SYSTEM_LOG // AUDIT_COMPLETE</div>
           </div>
        </div>
      </div>
    </div>
  );
}

function HealthBar({ label, value, isInverse }: { label: string; value: number; isInverse?: boolean }) {
  const percentage = isInverse ? (100 - value) : value;
  return (
    <div className="space-y-3">
       <div className="flex justify-between mono-label text-[8px]">
          <span>{label}</span>
          <span>{value}%</span>
       </div>
       <div className="h-[2px] bg-editorial-border">
          <div 
            className="h-full bg-editorial-accent transition-all duration-1000" 
            style={{ width: `${percentage}%` }}
          />
       </div>
    </div>
  );
}
