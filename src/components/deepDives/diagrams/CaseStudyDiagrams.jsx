import React from 'react';
import { ArrowRight, Cpu, Layers, Database, Zap, Activity } from 'lucide-react';

function DiagramNode({ title, sub, icon, accent, border }) {
  const Icon = icon;
  return (
    <div className={`p-3.5 rounded-2xl bg-zinc-900/90 border ${border} text-center flex flex-col items-center justify-center space-y-1.5 shadow-md`}>
      <div className={`p-2 rounded-xl bg-white/5 ${accent}`}>
        <Icon size={17} />
      </div>
      <div className="text-xs font-bold text-white leading-tight">{title}</div>
      <div className="text-[10px] font-mono text-zinc-400 leading-snug">{sub}</div>
    </div>
  );
}

export function QwenDeltaNetDiagram() {
  const nodes = [
    { title: 'Token Sequence', sub: '3:1 Hybrid Layer Stack', icon: Database, accent: 'text-blue-400', border: 'border-blue-500/30' },
    { title: 'Causal Conv1D + Norm', sub: 'Flax L2-Norm Q/K Proj', icon: Layers, accent: 'text-cyan-400', border: 'border-cyan-500/30' },
    { title: 'Pallas Chunk Kernel', sub: '2-Level VMEM Tiling + VJP', icon: Cpu, accent: 'text-purple-400', border: 'border-purple-500/30' },
    { title: 'Dropless Megablox', sub: '256 Routed (8 + 1 Shared)', icon: Zap, accent: 'text-emerald-400', border: 'border-emerald-500/30' },
  ];

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950/80 border border-white/10 my-6 shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5 font-semibold">
          <Activity size={14} /> Conceptual Chunked Gated DeltaNet &amp; Megablox Flow
        </span>
        <span className="text-[10px] font-mono text-zinc-400">Illustrative architecture</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-stretch">
        {nodes.map((node, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex-1 h-full">
              <DiagramNode {...node} />
            </div>
            {i < nodes.length - 1 && (
              <ArrowRight size={14} className="hidden sm:block text-zinc-600 shrink-0" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function KimiShardingDiagram() {
  const nodes = [
    { title: 'HF-to-Orbax Weights', sub: 'Text-Only Backbone', icon: Database, accent: 'text-blue-400', border: 'border-blue-500/30' },
    { title: 'MLA + Splash Attn', sub: '61-Layer Latent Attn', icon: Layers, accent: 'text-purple-400', border: 'border-purple-500/30' },
    { title: 'Multi-Slice Mesh', sub: 'Expert + FSDP Distribution', icon: Cpu, accent: 'text-cyan-400', border: 'border-cyan-500/30' },
    { title: 'MuonClip + Megablox', sub: '384 Experts (8 + 1 Active)', icon: Zap, accent: 'text-emerald-400', border: 'border-emerald-500/30' },
  ];

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950/80 border border-white/10 my-6 shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-mono uppercase tracking-wider text-purple-400 flex items-center gap-1.5 font-semibold">
          <Activity size={14} /> Conceptual Kimi K2.5 Text-Backbone Sharding
        </span>
        <span className="text-[10px] font-mono text-zinc-400">Representative sharding concept</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-stretch">
        {nodes.map((node, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex-1 h-full">
              <DiagramNode {...node} />
            </div>
            {i < nodes.length - 1 && (
              <ArrowRight size={14} className="hidden sm:block text-zinc-600 shrink-0" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TpuStorageDiagram() {
  const nodes = [
    { title: 'GKE + XPK Control Plane', sub: 'Kueue / JobSet & Coordinator', icon: Layers, accent: 'text-blue-400', border: 'border-blue-500/30' },
    { title: 'TPU v6e Workers', sub: 'MaxText + Goodput + XProf', icon: Cpu, accent: 'text-cyan-400', border: 'border-cyan-500/30' },
    { title: 'Managed Lustre (Hot)', sub: 'Orbax Async Checkpoints', icon: Zap, accent: 'text-emerald-400', border: 'border-emerald-500/30' },
    { title: 'GCS Archive (Cold)', sub: 'Auto Offload & Lustre TTL', icon: Database, accent: 'text-amber-400', border: 'border-amber-500/30' },
  ];

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950/80 border border-white/10 my-6 shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 font-semibold">
          <Activity size={14} /> Orchestration, Telemetry &amp; Tiered Checkpoint Flow
        </span>
        <span className="text-[10px] font-mono text-zinc-400">Representative architecture</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-stretch">
        {nodes.map((node, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex-1 h-full">
              <DiagramNode {...node} />
            </div>
            {i < nodes.length - 1 && (
              <ArrowRight size={14} className="hidden sm:block text-zinc-600 shrink-0" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function GkeServingDiagram() {
  const nodes = [
    { title: 'Multimodal Requests', sub: 'Text, Image, Video, Diffusion', icon: Database, accent: 'text-blue-400', border: 'border-blue-500/30' },
    { title: 'GKE Kueue + CCC', sub: 'Priority Queues & Fallback', icon: Layers, accent: 'text-purple-400', border: 'border-purple-500/30' },
    { title: 'DWS / CUD / Spot Pool', sub: 'RTX PRO 6000 Blackwell & L4', icon: Cpu, accent: 'text-cyan-400', border: 'border-cyan-500/30' },
    { title: 'Serving Runtimes', sub: 'vLLM, SGLang, Triton, Ray Serve', icon: Zap, accent: 'text-emerald-400', border: 'border-emerald-500/30' },
  ];

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950/80 border border-white/10 my-6 shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-mono uppercase tracking-wider text-blue-400 flex items-center gap-1.5 font-semibold">
          <Activity size={14} /> GKE Multimodal GPU Queueing &amp; Burst Capacity
        </span>
        <span className="text-[10px] font-mono text-zinc-400">Representative architecture</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-stretch">
        {nodes.map((node, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex-1 h-full">
              <DiagramNode {...node} />
            </div>
            {i < nodes.length - 1 && (
              <ArrowRight size={14} className="hidden sm:block text-zinc-600 shrink-0" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
