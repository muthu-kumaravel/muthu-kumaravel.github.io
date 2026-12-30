import React from 'react';
import { ArrowRight, Server, Cpu, Database, Network, ShieldCheck, Zap, Activity, Video } from 'lucide-react';

export function ArchitectureDiagram({ type }) {
  if (type === 'multi-lora' || type === 'billing-slm') {
    const nodes = [
      { id: '1', title: 'Paired Statements', sub: 'Un-chunked 128k Context', icon: Database, color: 'text-blue-400', border: 'border-blue-500/30' },
      { id: '2', title: 'LangGraph Pipeline', sub: 'Stateful Multi-Step Flow', icon: Network, color: 'text-purple-400', border: 'border-purple-500/30' },
      { id: '3', title: 'Dynamic Multi-LoRA', sub: 'Intent • Entity • Compare', icon: Cpu, color: 'text-cyan-400', border: 'border-cyan-500/30' },
      { id: '4', title: 'Phi-3-medium + NIM', sub: 'TRT-LLM FP8 & KV Reuse', icon: Server, color: 'text-emerald-400', border: 'border-emerald-500/30' },
      { id: '5', title: '<1h Batch Compute', sub: '>95% Prod Accuracy', icon: ShieldCheck, color: 'text-amber-400', border: 'border-amber-500/30' }
    ];

    return (
      <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950/80 border border-white/10 my-6 shadow-inner">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-[11px] font-mono uppercase tracking-wider text-purple-400 flex items-center gap-1.5 font-semibold">
            <Activity size={14} /> Representative Multi-LoRA Agentic Serving Architecture
          </span>
          <span className="text-[10px] font-mono text-zinc-400">4-Node 32× H100 Cluster (Offline Batch)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-center">
          {nodes.map((node, i) => {
            const Icon = node.icon;
            return (
              <React.Fragment key={node.id}>
                <div className={`p-4 rounded-2xl bg-zinc-900/90 border ${node.border} text-center flex flex-col items-center justify-center space-y-1.5 shadow-md`}>
                  <div className={`p-2 rounded-xl bg-white/5 ${node.color}`}>
                    <Icon size={18} />
                  </div>
                  <div className="text-xs font-bold text-white font-sans leading-tight">
                    {node.title}
                  </div>
                  <div className="text-[10px] font-mono text-zinc-400">
                    {node.sub}
                  </div>
                </div>
                {i < nodes.length - 1 && (
                  <div className="hidden sm:flex justify-center text-zinc-600">
                    <ArrowRight size={14} className="text-zinc-600" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  }

  if (type === 'vision-stream') {
    const nodes = [
      { id: '1', title: '150+ Camera Feeds', sub: 'Concurrent Streams', icon: Video, color: 'text-emerald-400', border: 'border-emerald-500/30' },
      { id: '2', title: 'NVIDIA DeepStream', sub: 'TensorRT Inference', icon: Server, color: 'text-cyan-400', border: 'border-cyan-500/30' },
      { id: '3', title: 'Multi-Cam Re-ID', sub: 'CLIP, BLIP & Moondream', icon: Cpu, color: 'text-purple-400', border: 'border-purple-500/30' },
      { id: '4', title: 'Hybrid Pipelines', sub: 'QSR & Rail Sensor Fusion', icon: Database, color: 'text-blue-400', border: 'border-blue-500/30' },
      { id: '5', title: 'Edge & Cloud CV', sub: 'Traffic & Industrial AI', icon: Zap, color: 'text-amber-400', border: 'border-amber-500/30' }
    ];

    return (
      <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950/80 border border-white/10 my-6 shadow-inner">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 font-semibold">
            <Activity size={14} /> Representative Multi-Stream Video &amp; Edge Vision Pipeline
          </span>
          <span className="text-[10px] font-mono text-zinc-400">NVIDIA DeepStream + TensorRT</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-center">
          {nodes.map((node, i) => {
            const Icon = node.icon;
            return (
              <React.Fragment key={node.id}>
                <div className={`p-4 rounded-2xl bg-zinc-900/90 border ${node.border} text-center flex flex-col items-center justify-center space-y-1.5 shadow-md`}>
                  <div className={`p-2 rounded-xl bg-white/5 ${node.color}`}>
                    <Icon size={18} />
                  </div>
                  <div className="text-xs font-bold text-white font-sans leading-tight">
                    {node.title}
                  </div>
                  <div className="text-[10px] font-mono text-zinc-400">
                    {node.sub}
                  </div>
                </div>
                {i < nodes.length - 1 && (
                  <div className="hidden sm:flex justify-center text-zinc-600">
                    <ArrowRight size={14} className="text-zinc-600" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}
