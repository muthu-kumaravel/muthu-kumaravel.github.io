import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Copy, Check, MessageSquare, FileText } from 'lucide-react';
import { profile } from '../data/profile';
import { Badge } from './ui/Badge';
import { NumberTicker } from './ui/NumberTicker';
import { SpotlightCard } from './ui/SpotlightCard';
import { sound } from '../utils/audioEngine';

export function Hero({ onNavigateRoute, onOpenConnect, onOpenResume, onOpenExhibition, onCopySuccess }) {
  const { hero, personal } = profile;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    sound.playChime();
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    if (onCopySuccess) onCopySuccess('Email copied to clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="overview"
      className="relative min-h-[92vh] flex flex-col justify-center items-center pt-32 pb-16 px-4 overflow-hidden select-none"
    >
      {/* Subtle Restrained Horizon Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 flex items-center justify-center">
        <div className="w-[680px] h-[360px] bg-gradient-to-tr from-blue-500/[0.04] via-violet-500/[0.03] to-transparent rounded-full blur-[160px]" />
      </div>

      <div className="max-w-4xl mx-auto text-center z-10 flex flex-col items-center pointer-events-none">
        {/* Canonical Tagline & Conceptual 3D Trigger */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex flex-wrap items-center justify-center gap-2.5 pointer-events-auto"
        >
          <Badge variant="blue" size="md" dot={true}>
            {hero.badge}
          </Badge>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-zinc-300 backdrop-blur-md">
            <span>{personal.environmentScope}</span>
          </div>
          {onOpenExhibition && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onOpenExhibition();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 font-mono text-[11px] transition-all hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-md"
            >
              <span>Interactive 3D Exhibition</span>
            </button>
          )}
        </motion.div>

        {/* Canonical Role Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-white mb-4 leading-[1.08] px-2"
        >
          {personal.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-xl sm:text-3xl font-bold tracking-tight mb-6 px-2"
        >
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
            {hero.headline} {hero.headlineGradient}
          </span>
        </motion.div>

        {/* Canonical Profile Summary */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-sm sm:text-lg text-zinc-300 max-w-3xl font-light leading-relaxed mb-8 px-2"
        >
          {personal.summary}
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3.5 mb-6 pointer-events-auto"
        >
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onNavigateRoute('/deep-dives');
            }}
            className="group relative px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-100 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 shadow-[0_0_30px_rgba(255,255,255,0.22)] focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <span>{hero.primaryCta}</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playWhoosh();
              onOpenResume();
            }}
            className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-sm border border-white/15 hover:border-white/30 transition-all duration-300 flex items-center gap-2 backdrop-blur-xl hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <FileText size={16} className="text-zinc-300" />
            <span>Quick Resume</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onNavigateRoute('/resume');
            }}
            className="px-6 py-3.5 rounded-full bg-blue-500/15 hover:bg-blue-500/25 text-blue-300 font-medium text-sm border border-blue-500/30 transition-all duration-300 flex items-center gap-2 backdrop-blur-xl hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <span>Full Resume</span>
            <ArrowRight size={15} />
          </button>
        </motion.div>

        {/* Secondary Quick Contact Strip */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-400 mb-12 pointer-events-auto bg-zinc-950/70 p-1.5 px-3 rounded-full border border-white/10 backdrop-blur-xl shadow-lg"
        >
          <button
            type="button"
            onClick={() => {
              sound.playWhoosh();
              onOpenConnect();
            }}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <MessageSquare size={13} className="text-blue-400" />
            <span>Let&apos;s Connect</span>
          </button>
          <span className="text-zinc-700">|</span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
            title="Click to copy email"
          >
            {copied ? (
              <>
                <Check size={12} className="text-emerald-400" />
                <span className="text-emerald-400 font-semibold">Email Copied!</span>
              </>
            ) : (
              <>
                <Copy size={12} className="text-zinc-400" />
                <span>{personal.email}</span>
              </>
            )}
          </button>
        </motion.div>
      </div>

      {/* Separated Impact Highlights Ribbon */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="w-full max-w-5xl mx-auto px-4 z-10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {hero.metrics.map((metric, idx) => (
            <SpotlightCard
              key={idx}
              className="p-5 text-left relative group border-white/10 hover:border-white/25 transition-all bg-zinc-950/65 backdrop-blur-xl"
              spotlightColor="rgba(41, 151, 255, 0.14)"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1 font-sans">
                <NumberTicker value={metric.value} />
              </div>
              <div className="text-xs font-semibold text-zinc-200 mb-1">
                {metric.label}
              </div>
              <div className="text-[11px] text-zinc-400 font-mono leading-snug">
                {metric.suffix}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
