import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, FolderGit2, BookOpen, User, Briefcase, Camera, X, FileText, MessageSquare, Cpu } from 'lucide-react';
import { experience } from '../data/experience';
import { deepDivesList, systemsCatalog } from '../data/deepDives';
import { skills } from '../data/skillsEducationCerts';

export function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onNavigateRoute,
  onSelectJob,
  onOpenResume,
  onOpenConnect,
  onOpenExhibition,
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleClose = useCallback(() => {
    setQuery('');
    setSelectedIndex(0);
    onClose();
  }, [onClose]);

  const searchIndex = useMemo(() => {
    const items = [
      { type: 'route', id: 'home', title: 'Overview (Home)', subtitle: 'AI Systems Architect & Customer-Facing Engineer', icon: User, action: () => onNavigateRoute('/') },
      { type: 'route', id: 'resume-page', title: 'Complete Resume (/resume)', subtitle: 'Experience, 10-Category Skills, Education & Certifications', icon: FileText, action: () => onNavigateRoute('/resume') },
      { type: 'route', id: 'deep-dives-index', title: 'Technical Deep Dives (/deep-dives)', subtitle: 'TPU v6e Pre-Training, Scaled Inference, Billing SLM & TCO Model', icon: BookOpen, action: () => onNavigateRoute('/deep-dives') },
      { type: 'section', id: 'experience', title: 'Experience Timeline', subtitle: 'Google (GCP), Quantiphi, MulticoreWare, ValueLabs', icon: Briefcase, action: () => onNavigate('experience') },
      { type: 'section', id: 'projects', title: 'Selected Systems & Workloads', subtitle: 'TPU Pre-Training, Serving, Computer Vision & ROCm Kernels', icon: FolderGit2, action: () => onNavigate('projects') },
      { type: 'route', id: 'photography', title: 'Photography Archive (/photography)', subtitle: 'Visual Gallery & Lightbox', icon: Camera, action: () => onNavigateRoute('/photography') },
      { type: 'route', id: 'about', title: 'About & Foundations (/about)', subtitle: 'Philosophy, Workshops (15+ Led) & Skills Taxonomy', icon: User, action: () => onNavigateRoute('/about') },
      { type: 'action', id: 'quick-resume', title: 'Quick Resume Modal', subtitle: 'Concise Executive Resume & Print / Save PDF View', icon: FileText, action: () => onOpenResume() },
      { type: 'action', id: '3d-exhibition', title: 'Interactive 3D Technical Exhibition (Press B)', subtitle: 'Explore Neural Networks, Silicon Hierarchy, Multi-Agent & Distributed Topologies', icon: Cpu, action: () => onOpenExhibition?.() },
      { type: 'action', id: 'connect', title: 'Connect & Contact', subtitle: '1-Click Email Copy, LinkedIn & GitHub', icon: MessageSquare, action: () => onOpenConnect() },
    ];

    deepDivesList.forEach((dive) => {
      items.push({
        type: 'deep-dive',
        id: dive.slug,
        title: dive.title,
        subtitle: `${dive.category} • ${dive.metadata.employer}`,
        icon: BookOpen,
        action: () => onNavigateRoute(dive.route),
      });
    });

    experience.forEach((job) => {
      items.push({
        type: 'experience',
        id: job.id,
        title: `${job.role} @ ${job.company}`,
        subtitle: `${job.period} • ${job.location}`,
        icon: Briefcase,
        action: () => onSelectJob(job),
      });
    });

    systemsCatalog.forEach((group) => {
      group.items.forEach((sys) => {
        items.push({
          type: 'system',
          id: sys.name,
          title: sys.name,
          subtitle: `${group.category} • ${sys.tags.join(', ')}`,
          icon: FolderGit2,
          action: () =>
            sys.deepDiveRoute ? onNavigateRoute(sys.deepDiveRoute) : onNavigate('projects'),
        });
      });
    });

    Object.entries(skills).forEach(([cat, list]) => {
      items.push({
        type: 'skills',
        id: `skills-${cat}`,
        title: `Skills: ${cat}`,
        subtitle: list.join(', '),
        icon: Cpu,
        action: () => onNavigateRoute('/resume'),
      });
    });

    return items;
  }, [onNavigate, onNavigateRoute, onSelectJob, onOpenResume, onOpenConnect, onOpenExhibition]);

  const filteredItems = useMemo(() => {
    if (!query.trim()) return searchIndex.slice(0, 9);
    const q = query.toLowerCase();
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [query, searchIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filteredItems.length ? (prev + 1) % filteredItems.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
          handleClose();
        }
      } else if (e.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, handleClose]);

  useEffect(() => {
    if (listRef.current) {
      const selectedEl = listRef.current.children[selectedIndex];
      if (selectedEl) {
        selectedEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  const renderHighlighted = (text) => {
    if (!query.trim()) return text;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={i} className="text-blue-400 font-bold bg-blue-500/10 rounded px-0.5">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-start justify-center pt-20 px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-2xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: 'spring', damping: 30, stiffness: 350 }}
            className="relative w-full max-w-2xl bg-[#0e0e12] border border-white/15 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col"
          >
            <div className="flex items-center px-5 py-4 border-b border-white/10 bg-zinc-950/60">
              <Search className="text-zinc-400 mr-3 shrink-0" size={18} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Search deep dives, experience, skills, or routes..."
                className="w-full bg-transparent text-white placeholder-zinc-500 text-sm focus:outline-none font-sans"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="p-1 rounded-full text-zinc-500 hover:text-white"
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div ref={listRef} className="max-h-[60vh] overflow-y-auto p-2 space-y-1 custom-scrollbar">
              {filteredItems.length === 0 ? (
                <div className="p-8 text-center text-zinc-500 text-sm font-mono">
                  No matching deep dives, roles, or skills found for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filteredItems.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = idx === selectedIndex;

                  return (
                    <button
                      key={`${item.type}-${item.id}`}
                      type="button"
                      onClick={() => {
                        item.action();
                        handleClose();
                      }}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between p-3 rounded-2xl text-left transition-all duration-150 ${
                        isSelected
                          ? 'bg-blue-500/15 border border-blue-500/30 shadow-md'
                          : 'bg-transparent border border-transparent hover:bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0 pr-4">
                        <div className={`p-2 rounded-xl border ${isSelected ? 'bg-blue-500/20 border-blue-400/40 text-blue-400' : 'bg-white/5 border-white/10 text-zinc-400'}`}>
                          <Icon size={16} />
                        </div>
                        <div className="min-w-0">
                          <div className={`text-sm font-semibold truncate ${isSelected ? 'text-white' : 'text-zinc-200'}`}>
                            {renderHighlighted(item.title)}
                          </div>
                          <div className="text-[11px] font-mono text-zinc-400 truncate mt-0.5">
                            {renderHighlighted(item.subtitle)}
                          </div>
                        </div>
                      </div>

                      <ArrowRight size={14} className={`shrink-0 ${isSelected ? 'text-blue-400 translate-x-0.5' : 'text-zinc-600'}`} />
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between px-5 py-3 border-t border-white/10 bg-zinc-950/60 text-[10px] font-mono text-zinc-400">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-white/10 rounded">↑↓</kbd> Navigate</span>
                <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-white/10 rounded">↵</kbd> Open</span>
                <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-white/10 rounded">ESC</kbd> Close</span>
              </div>
              <span className="text-zinc-500">Command Spotlight</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
