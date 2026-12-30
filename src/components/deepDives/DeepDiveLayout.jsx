import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Download, ShieldAlert, CheckCircle2, Calendar, Briefcase } from 'lucide-react';
import { DeepDiveTOC } from './DeepDiveTOC';
import { Badge } from '../ui/Badge';
import { deepDivesList } from '../../data/deepDives';
import { sound } from '../../utils/audioEngine';

export function DeepDiveLayout({ dive, onNavigateRoute, children }) {
  const [activeTocId, setActiveTocId] = useState(dive.toc?.[0]?.id || '');

  useEffect(() => {
    const ids = (dive.toc || []).map((t) => t.id);
    if (!ids.length) return;

    const handleScroll = () => {
      const y = window.scrollY + 180;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= y) {
          setActiveTocId(ids[i]);
          return;
        }
      }
      setActiveTocId(ids[0]);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dive]);

  const relatedDives = deepDivesList.filter((d) => d.slug !== dive.slug);

  return (
    <article className="pt-28 pb-24 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Return Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onNavigateRoute('/deep-dives');
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-all"
        >
          <ArrowLeft size={14} />
          <span>All Technical Deep Dives</span>
        </button>

        {dive.artifactPath && (
          <a
            href={dive.artifactPath}
            download
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/25 text-xs font-mono text-blue-300 transition-all"
          >
            <Download size={14} />
            <span>Download Markdown Case Study</span>
          </a>
        )}
      </div>

      {/* Header */}
      <header className="mb-10 pb-8 border-b border-white/10">
        <Badge variant="blue" size="md" dot={true} className="mb-4">
          {dive.category}
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
          {dive.title}
        </h1>
        <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed max-w-3xl mb-6">
          {dive.oneLiner}
        </p>

        {/* Metadata Row */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-200">
            <Briefcase size={12} className="text-blue-400" />
            {dive.metadata.employer} — {dive.metadata.role}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
            <Calendar size={12} className="text-cyan-400" />
            {dive.metadata.period}
          </span>
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
            {dive.metadata.scope}
          </span>
        </div>

        {/* Disclosure Gate Notice */}
        {dive.disclosureNote && (
          <div className="mt-6 p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-xs text-amber-200/90 flex items-start gap-3">
            <ShieldAlert size={16} className="text-amber-400 shrink-0 mt-0.5" />
            <span>{dive.disclosureNote}</span>
          </div>
        )}
      </header>

      {/* Main Layout: Sticky TOC + Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-3">
          <DeepDiveTOC items={dive.toc} activeId={activeTocId} />
        </div>

        <div className="lg:col-span-9 space-y-10 min-w-0">
          {/* Executive Summary Card */}
          <section className="p-6 sm:p-8 rounded-3xl bg-zinc-950/80 border border-white/10 space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Executive Summary
            </h2>
            <ul className="space-y-3">
              {dive.executiveSummary.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed">
                  <CheckCircle2 size={16} className="text-blue-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Case-Study Specific Sections */}
          {children}

          {/* Technology Stack */}
          <section className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10">
            <h2 className="text-lg font-bold text-white mb-4">Technology Stack</h2>
            <div className="flex flex-wrap gap-2">
              {dive.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Public Reference Links */}
          <section id="references" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 scroll-mt-28">
            <h2 className="text-lg font-bold text-white mb-2">
              Official Public References
            </h2>
            <p className="text-xs text-zinc-400 mb-4 font-light">
              Authoritative public documentation substantiating hardware, model architecture, and framework specifications (owner-reported project results are scoped separately).
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {dive.references.map((ref) => (
                <li key={ref.url}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 text-xs text-zinc-200 hover:text-blue-300 transition-colors"
                  >
                    <span className="truncate">{ref.label}</span>
                    <ExternalLink size={13} className="shrink-0 text-zinc-400" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Related Case Studies */}
          <section className="pt-6 border-t border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white">Related Technical Deep Dives</h2>
              <button
                type="button"
                onClick={() => onNavigateRoute('/deep-dives')}
                className="text-xs font-mono text-blue-400 hover:text-blue-300 flex items-center gap-1"
              >
                <span>Index</span>
                <ArrowRight size={13} />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedDives.map((rel) => (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onNavigateRoute(rel.route);
                  }}
                  className="text-left p-5 rounded-2xl bg-zinc-950/75 hover:bg-zinc-900/90 border border-white/10 hover:border-blue-500/30 transition-all group"
                >
                  <div className="text-[10px] font-mono text-blue-400 uppercase tracking-wider mb-1">
                    {rel.category}
                  </div>
                  <div className="text-base font-bold text-white group-hover:text-blue-300 transition-colors mb-1.5">
                    {rel.shortTitle}
                  </div>
                  <div className="text-xs text-zinc-400 line-clamp-2">{rel.oneLiner}</div>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
