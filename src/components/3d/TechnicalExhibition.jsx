import React, { useState, useEffect, useCallback } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Play,
  Pause,
  Layers,
  ExternalLink,
  Compass,
  Maximize2,
} from 'lucide-react';
import { exhibits } from '../../data/exhibitionData';
import { ExhibitionViewport } from './ExhibitionViewport';
import { sound } from '../../utils/audioEngine';

export function TechnicalExhibition({ isOpen, onClose }) {
  const [exhibitId, setExhibitId] = useState(exhibits[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [techExpanded, setTechExpanded] = useState(false);
  const [mobileSheetExpanded, setMobileSheetExpanded] = useState(false);
  const [guidedTour, setGuidedTour] = useState(false);

  const exhibit = exhibits.find((e) => e.id === exhibitId) || exhibits[0];
  const components = exhibit.components;
  const selectedIndex = selectedNodeId
    ? components.findIndex((c) => c.id === selectedNodeId)
    : -1;
  const activeComponent = selectedIndex >= 0 ? components[selectedIndex] : null;

  // Optional guided exploration (off by default)
  useEffect(() => {
    if (!isOpen || !guidedTour) return;
    const timer = setInterval(() => {
      setSelectedNodeId((prev) => {
        if (!prev) return components[0].id;
        const idx = components.findIndex((c) => c.id === prev);
        if (idx === components.length - 1) return null;
        return components[idx + 1].id;
      });
    }, 6000);
    return () => clearInterval(timer);
  }, [isOpen, guidedTour, components]);

  const handleSelectExhibit = (id) => {
    sound.playClick();
    setExhibitId(id);
    setSelectedNodeId(null);
    setTechExpanded(false);
    setGuidedTour(false);
  };

  const handleSelectNode = useCallback((nodeId) => {
    sound.playClick();
    setSelectedNodeId(nodeId);
    setGuidedTour(false);
  }, []);

  const handlePrev = useCallback(() => {
    sound.playClick();
    setGuidedTour(false);
    if (!selectedNodeId) {
      setSelectedNodeId(components[components.length - 1].id);
      return;
    }
    if (selectedIndex === 0) {
      setSelectedNodeId(null);
      return;
    }
    setSelectedNodeId(components[selectedIndex - 1].id);
  }, [components, selectedIndex, selectedNodeId]);

  const handleNext = useCallback(() => {
    sound.playClick();
    setGuidedTour(false);
    if (!selectedNodeId) {
      setSelectedNodeId(components[0].id);
      return;
    }
    if (selectedIndex === components.length - 1) {
      setSelectedNodeId(null);
      return;
    }
    setSelectedNodeId(components[selectedIndex + 1].id);
  }, [components, selectedIndex, selectedNodeId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, handleNext, handlePrev]);

  if (!isOpen) return null;

  const currentContent = activeComponent
    ? {
        badge: `${selectedIndex + 1} of ${components.length} · ${activeComponent.role}`,
        heading: activeComponent.label,
        whatYoureLookingAt: activeComponent.whatYoureLookingAt,
        connectsSummary: null,
        connectsStructured: activeComponent.howItConnects,
        technicalExplanation: activeComponent.technicalExplanation,
        whyItMatters: activeComponent.whyItMatters,
      }
    : {
        badge: 'System Overview',
        heading: exhibit.title,
        whatYoureLookingAt: exhibit.overview.whatYoureLookingAt,
        connectsSummary: exhibit.overview.howItConnects,
        connectsStructured: null,
        technicalExplanation: exhibit.overview.technicalExplanation,
        whyItMatters: exhibit.overview.whyItMatters,
      };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive 3D Technical Exhibition"
      className="fixed inset-0 z-[120] bg-[#02040b] text-zinc-100 flex flex-col overflow-hidden"
    >
      {/* Top Exhibition Switcher Bar */}
      <header className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-3 sm:px-5 py-2.5 bg-[#050916]/95 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
            <Compass size={15} />
          </div>
          <div>
            <div className="text-xs font-semibold text-white leading-none">
              Interactive 3D Technical Exhibition
            </div>
            <div className="text-[10px] font-mono text-zinc-400 mt-0.5">
              {exhibit.classification}
            </div>
          </div>
        </div>

        {/* Exhibit Tabs */}
        <nav
          className="flex items-center gap-1 overflow-x-auto max-w-full py-0.5"
          aria-label="Select 3D Technical Exhibit"
        >
          {exhibits.map((ex) => {
            const active = ex.id === exhibit.id;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => handleSelectExhibit(ex.id)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-mono whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-sky-500/20 text-sky-200 border border-sky-500/40 font-semibold'
                    : 'bg-white/5 text-zinc-400 hover:text-white border border-transparent'
                }`}
              >
                {ex.shortTitle}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono text-zinc-200 transition-colors"
        >
          <X size={14} />
          <span>Close</span>
        </button>
      </header>

      {/* Responsive Split Workspace: Mobile Stacked (Viewport Top + Bottom Sheet), Desktop Split (Left 36% + Right 64%) */}
      <div className="flex-1 min-h-0 flex flex-col-reverse lg:flex-row">
        {/* LEFT PANEL (Desktop ~36% width; Mobile Expandable Bottom Sheet) */}
        <aside
          className={`w-full lg:w-[36%] xl:w-[35%] shrink-0 bg-[#060a17]/95 border-t lg:border-t-0 lg:border-r border-white/10 flex flex-col min-h-0 transition-all duration-300 ${
            mobileSheetExpanded ? 'h-[62vh] lg:h-full' : 'h-[40vh] lg:h-full'
          }`}
        >
          {/* Mobile Expand/Collapse Sheet Handle */}
          <div className="lg:hidden flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/[0.02]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400 font-semibold">
              {currentContent.badge}
            </span>
            <button
              type="button"
              onClick={() => setMobileSheetExpanded((prev) => !prev)}
              className="text-[11px] font-mono text-zinc-300 flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10"
            >
              <span>{mobileSheetExpanded ? 'Compact View' : 'Expand Explanation'}</span>
              <ChevronDown
                size={13}
                className={`transition-transform ${mobileSheetExpanded ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {/* Scrollable Explanation Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 custom-scrollbar">
            {/* Exhibit Title & Short Overview Description */}
            <div className="space-y-1.5 pb-4 border-b border-white/10">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400 font-semibold">
                  {exhibit.shortTitle}
                </span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-400">
                  Conceptual
                </span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {exhibit.title}
              </h1>
              <p className="text-xs text-zinc-400 leading-relaxed">{exhibit.subtitle}</p>
            </div>

            {/* Synchronized Component Selector Pills */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                <span>Components ({components.length})</span>
                {selectedNodeId && (
                  <button
                    type="button"
                    onClick={() => handleSelectNode(null)}
                    className="text-sky-400 hover:underline flex items-center gap-1"
                  >
                    <Maximize2 size={10} /> All (Overview)
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => handleSelectNode(null)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors ${
                    !selectedNodeId
                      ? 'bg-white text-black font-semibold'
                      : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
                  }`}
                >
                  Overview
                </button>
                {components.map((comp) => {
                  const active = selectedNodeId === comp.id;
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => handleSelectNode(comp.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors ${
                        active
                          ? 'bg-sky-500/20 text-sky-200 border border-sky-400/50 font-semibold'
                          : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
                      }`}
                    >
                      {comp.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Selection Hierarchy */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-sky-400 mb-1 flex items-center gap-1.5">
                  <Layers size={11} /> {currentContent.badge}
                </div>
                <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {currentContent.heading}
                </h2>
              </div>

              {/* 1. What you're looking at */}
              <div className="space-y-1">
                <h3 className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  What you&apos;re looking at
                </h3>
                <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-light">
                  {currentContent.whatYoureLookingAt}
                </p>
              </div>

              {/* 2. How it connects */}
              <div className="space-y-1.5 pt-3 border-t border-white/10">
                <h3 className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  How it connects
                </h3>
                {currentContent.connectsSummary ? (
                  <p className="text-xs text-zinc-300 leading-relaxed font-light">
                    {currentContent.connectsSummary}
                  </p>
                ) : (
                  <div className="space-y-1.5 text-xs text-zinc-300">
                    <div>
                      <span className="font-mono text-[10px] text-sky-300 uppercase">Receives: </span>
                      {currentContent.connectsStructured.receives}
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-emerald-300 uppercase">Produces: </span>
                      {currentContent.connectsStructured.produces}
                    </div>
                  </div>
                )}
              </div>

              {/* 3 & 4. Expandable Technical Explanation & Why It Matters */}
              <div className="pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setTechExpanded((prev) => !prev)}
                  aria-expanded={techExpanded}
                  className="w-full flex items-center justify-between py-1.5 text-xs font-mono text-sky-300 hover:text-sky-200"
                >
                  <span>{techExpanded ? 'Hide Technical Depth' : 'Technical Explanation & Why It Matters'}</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${techExpanded ? 'rotate-180' : ''}`}
                  />
                </button>

                {techExpanded && (
                  <div className="mt-3 space-y-3 pt-2 border-t border-white/5">
                    <div className="space-y-1">
                      <h4 className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                        Technical Explanation
                      </h4>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {currentContent.technicalExplanation}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                        Why It Matters
                      </h4>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {currentContent.whyItMatters}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Optional Public Architecture Reference */}
            {exhibit.publicReference && (
              <a
                href={exhibit.publicReference.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 text-[11px] font-mono text-zinc-300 hover:text-sky-300 transition-colors"
              >
                <span className="truncate">Reference: {exhibit.publicReference.label}</span>
                <ExternalLink size={12} className="shrink-0" />
              </a>
            )}
          </div>

          {/* Left Footer Controls: Prev / Optional Guided Tour / Next */}
          <div className="shrink-0 p-3 sm:px-6 border-t border-white/10 bg-[#040813] flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-200 transition-colors"
            >
              <ChevronLeft size={14} />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setGuidedTour((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors ${
                guidedTour
                  ? 'bg-sky-500 text-black font-semibold'
                  : 'bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10'
              }`}
            >
              {guidedTour ? <Pause size={12} /> : <Play size={12} />}
              <span>{guidedTour ? 'Guided: On' : 'Guided Tour'}</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-xs font-mono text-sky-200 font-semibold transition-colors"
            >
              <span>Next</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </aside>

        {/* RIGHT SIDE — INTERACTIVE 3D VIEWPORT (~64% Desktop / Top ~50-60vh Mobile) */}
        <section
          aria-label="Interactive 3D Technical Viewport"
          className="flex-1 min-h-0 relative"
        >
          <ExhibitionViewport
            exhibit={exhibit}
            selectedNodeId={selectedNodeId}
            onSelectNode={handleSelectNode}
          />
        </section>
      </div>
    </div>
  );
}
export default TechnicalExhibition;
