import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Layers, Calendar } from 'lucide-react';
import { deepDivesList, systemsSpotlight } from '../data/deepDives';
import { Badge } from './ui/Badge';
import { SpotlightCard } from './ui/SpotlightCard';
import { sound } from '../utils/audioEngine';

export function DeepDivesSection({ onNavigateRoute }) {
  return (
    <section id="deep-dives" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto relative">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Badge variant="blue" size="md" dot={true} className="mb-4">
          ARCHITECTURAL CASE STUDIES
        </Badge>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">
          Technical Deep Dives
        </h2>
        <p className="text-base sm:text-lg text-zinc-300 font-light">
          Sanitized systems architecture breakdowns spanning TPU v6e pre-training, scaled BF16 inference, GKE multimodal GPU serving, and multi-LoRA SLMs.
        </p>
      </div>

      {/* 3 Core Case Study Cards */}
      <div className="grid gap-6 mb-10">
        {deepDivesList.map((dive, index) => (
          <motion.div
            key={dive.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <SpotlightCard
              onClick={() => {
                sound.playWhoosh();
                onNavigateRoute(dive.route);
              }}
              className="p-6 sm:p-8 cursor-pointer border-white/10 hover:border-blue-500/35 transition-all group"
              spotlightColor="rgba(59, 130, 246, 0.14)"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-blue-500/10 text-blue-300 border border-blue-500/25">
                    {dive.category}
                  </span>
                  <span className="text-zinc-400 font-mono text-xs flex items-center gap-1">
                    <Calendar size={12} /> {dive.metadata.employer} • {dive.metadata.period}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-zinc-400">
                  CASE STUDY 0{index + 1}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5 group-hover:text-blue-300 transition-colors">
                {dive.title}
              </h3>

              <p className="text-zinc-300 text-sm leading-relaxed mb-5 font-light max-w-4xl">
                {dive.oneLiner}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-wrap gap-1.5">
                  {dive.stack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 text-[11px] font-mono rounded bg-white/[0.04] text-zinc-300 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center text-xs font-mono font-semibold text-blue-400 group-hover:text-blue-300 shrink-0">
                  <span>READ CASE STUDY</span>
                  <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Systems Engineering / Edge CV Spotlight Strip */}
      <SpotlightCard
        onClick={() => {
          sound.playClick();
          onNavigateRoute('/deep-dives');
        }}
        className="p-6 sm:p-8 cursor-pointer border-white/10 hover:border-emerald-500/30 transition-all group"
        spotlightColor="rgba(16, 185, 129, 0.12)"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider">
              <Cpu size={14} /> Systems Engineering &amp; Edge CV Spotlight
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
              {systemsSpotlight.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
              AMD ROCm RPP &amp; MIVisionX kernels (C++/HIP/OpenCL), model porting (TensorRT, OpenVINO, SNPE, ARMNN), Jetson Nano driver-awareness vision, 150+ concurrent DeepStream camera feeds, CLIP/BLIP/Moondream re-ID, and rail sensor fusion.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 group-hover:bg-white text-zinc-200 group-hover:text-black border border-white/15 font-mono text-xs font-semibold transition-all">
              <Layers size={14} />
              <span>Open Deep Dives Index &amp; TCO Model</span>
              <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
