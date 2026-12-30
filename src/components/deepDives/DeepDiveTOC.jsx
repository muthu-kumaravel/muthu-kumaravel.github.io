import React, { useState } from 'react';
import { List, ChevronDown } from 'lucide-react';

export function DeepDiveTOC({ items = [], activeId }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToAnchor = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileOpen(false);
    }
  };

  return (
    <>
      {/* Mobile / Tablet Collapsible TOC */}
      <div className="lg:hidden mb-6 rounded-2xl bg-zinc-950/80 border border-white/10 overflow-hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="w-full flex items-center justify-between px-4 py-3 text-xs font-mono text-zinc-200"
          aria-expanded={mobileOpen}
        >
          <span className="flex items-center gap-2 font-semibold">
            <List size={14} className="text-blue-400" />
            Contents
          </span>
          <ChevronDown
            size={15}
            className={`text-zinc-400 transition-transform ${mobileOpen ? 'rotate-180' : ''}`}
          />
        </button>
        {mobileOpen && (
          <nav className="px-3 pb-3 pt-1 border-t border-white/5 space-y-1" aria-label="Case study contents">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToAnchor(item.id)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono transition-colors ${
                  activeId === item.id
                    ? 'bg-blue-500/15 text-blue-300 font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {String(idx + 1).padStart(2, '0')}. {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>

      {/* Desktop Sticky TOC */}
      <aside className="hidden lg:block sticky top-28 self-start">
        <div className="p-4 rounded-2xl bg-zinc-950/75 backdrop-blur-xl border border-white/10 space-y-2">
          <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-semibold px-2 pb-2 border-b border-white/5 flex items-center gap-1.5">
            <List size={12} className="text-blue-400" /> Table of Contents
          </div>
          <nav className="space-y-1" aria-label="Case study sections">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToAnchor(item.id)}
                className={`w-full text-left px-2.5 py-2 rounded-xl text-xs transition-colors flex items-start gap-2 ${
                  activeId === item.id
                    ? 'bg-blue-500/15 text-blue-300 border border-blue-500/25 font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <span className="font-mono text-[10px] text-zinc-500 mt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="leading-snug">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
