import React from 'react';
import { ArrowLeft, ArrowRight, Cpu, Layers, CheckCircle2, ShieldAlert, ExternalLink } from 'lucide-react';
import { deepDivesList, systemsSpotlight } from '../data/deepDives';
import { Badge } from '../components/ui/Badge';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { SyntheticTcoCalculator } from '../components/deepDives/SyntheticTcoCalculator';
import { sound } from '../utils/audioEngine';

export function DeepDivesIndexPage({ onNavigateRoute }) {
  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onNavigateRoute('/');
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-all"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </button>
      </div>

      <header className="text-center max-w-3xl mx-auto mb-16">
        <Badge variant="blue" size="md" dot={true} className="mb-4">
          ARCHITECTURAL CASE STUDIES
        </Badge>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">
          Technical Deep Dives
        </h1>
        <p className="text-base sm:text-lg text-zinc-300 font-light">
          Sanitized systems architecture breakdowns spanning TPU v6e pre-training, scaled BF16 inference, GKE GPU serving, multi-LoRA SLMs, and ROCm/edge vision foundations.
        </p>
      </header>

      {/* 3 Primary Deep Dive Cards */}
      <div className="grid gap-6 mb-20">
        {deepDivesList.map((dive, idx) => (
          <SpotlightCard
            key={dive.slug}
            onClick={() => {
              sound.playWhoosh();
              onNavigateRoute(dive.route);
            }}
            className="p-6 sm:p-8 cursor-pointer border-white/10 hover:border-blue-500/35 transition-all group"
            spotlightColor="rgba(59, 130, 246, 0.14)"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-[11px] font-mono text-blue-300">
                  CASE STUDY 0{idx + 1}
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  {dive.metadata.employer} • {dive.metadata.period}
                </span>
              </div>
              <span className="text-xs font-mono text-zinc-400">{dive.category}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-blue-300 transition-colors mb-3">
              {dive.title}
            </h2>
            <p className="text-sm text-zinc-300 font-light leading-relaxed mb-5 max-w-4xl">
              {dive.oneLiner}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {dive.stack.slice(0, 7).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[11px] font-mono text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center text-xs font-mono font-semibold text-blue-400 group-hover:text-blue-300">
              <span>OPEN FULL TECHNICAL DEEP DIVE</span>
              <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Systems Engineering & Edge CV Spotlight */}
      <section className="mb-20">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-widest mb-2">
            <Cpu size={14} /> Systems Engineering Foundations
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            {systemsSpotlight.title}
          </h2>
          <p className="text-sm text-zinc-300 font-light max-w-3xl">
            {systemsSpotlight.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {systemsSpotlight.foundations.map((f) => (
            <SpotlightCard
              key={f.id}
              className="p-6 sm:p-7 border-white/10 flex flex-col justify-between"
              spotlightColor="rgba(16, 185, 129, 0.12)"
            >
              <div>
                <div className="text-[11px] font-mono text-emerald-400 mb-1.5 flex items-center gap-1.5">
                  <Layers size={13} /> {f.employer}
                </div>
                <h3 className="text-xl font-bold text-white mb-2.5">{f.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4 font-light">
                  {f.description}
                </p>
                <ul className="space-y-2 mb-5">
                  {f.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-zinc-300 leading-relaxed">
                      <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {f.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[10px] font-mono text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {f.reference && (
                  <a
                    href={f.reference.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-400 hover:underline"
                  >
                    <span>{f.reference.label}</span>
                    <ExternalLink size={12} />
                  </a>
                )}
                {f.disclosureNote && (
                  <div className="text-[11px] font-mono text-amber-300/90 flex items-start gap-1.5">
                    <ShieldAlert size={13} className="shrink-0 mt-0.5" />
                    <span>{f.disclosureNote}</span>
                  </div>
                )}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Synthetic Scenario TCO Calculator */}
      <SyntheticTcoCalculator />
    </div>
  );
}
