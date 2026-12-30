import React, { useState, useMemo } from 'react';
import { Award, BookOpen, Cpu, Presentation, ArrowUpRight, Brain, Server, Layers, Terminal, Network, FileText, CheckCircle2, Search, Globe, Code2, Shield } from 'lucide-react';
import { profile } from '../data/profile';
import { skills, education, certifications, workshops } from '../data/skillsEducationCerts';
import { Badge } from './ui/Badge';
import { SpotlightCard } from './ui/SpotlightCard';

export function AboutSection({ onOpenConnect, onOpenResume, onNavigateRoute }) {
  const { about, personal } = profile;
  const [skillQuery, setSkillQuery] = useState('');
  const [activeSkillCategory, setActiveSkillCategory] = useState('All');

  const categoryIconMap = {
    'Coding Languages': Code2,
    'AI Models & Architectures': Brain,
    'Cloud Platforms': Globe,
    'Infrastructure, Storage & Orchestration': Server,
    'AI Frameworks & SDKs': Cpu,
    'Inference & Serving': Layers,
    'GenAI & Agentic Stack': Network,
    'Computer Vision': Shield,
    'Core Competencies': Terminal,
    Domains: BookOpen,
  };

  const skillCategories = Object.keys(skills);
  const filteredSkills = useMemo(() => {
    const q = skillQuery.trim().toLowerCase();
    return Object.entries(skills).filter(([category, items]) => {
      if (activeSkillCategory !== 'All' && category !== activeSkillCategory) return false;
      if (!q) return true;
      return (
        category.toLowerCase().includes(q) ||
        items.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [skillQuery, activeSkillCategory]);

  return (
    <section id="about" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto relative">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Badge variant="blue" size="md" dot={true} className="mb-4">
          PERSONA &amp; FOUNDATIONS
        </Badge>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">
          Behind the Architect
        </h2>
        <p className="text-base sm:text-lg text-zinc-300 font-light">
          Combining low-level systems engineering, distributed TPU/GPU architecture, and customer-facing technical leadership.
        </p>
      </div>

      {/* Profile Card & Story */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-stretch">
        <SpotlightCard className="lg:col-span-8 p-8 sm:p-12 flex flex-col justify-between border-white/10" spotlightColor="rgba(59, 130, 246, 0.12)">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-xs font-mono uppercase tracking-widest text-blue-400 font-semibold">
                Philosophy &amp; Background
              </span>
              <span className="text-zinc-600">•</span>
              <span className="text-xs font-mono text-zinc-400">{personal.environmentScope}</span>
            </div>

            <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed font-light whitespace-pre-line">
              {about.bio}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 mt-8 border-t border-white/5">
            {about.stats.map((stat, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-zinc-950/60 border border-white/5 text-center">
                <div className="text-xl sm:text-2xl font-bold text-white mb-0.5 font-sans">
                  {stat.value}
                </div>
                <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>

        {/* Profile Avatar & Contact Card */}
        <SpotlightCard className="lg:col-span-4 p-8 flex flex-col items-center justify-between border-white/10 text-center" spotlightColor="rgba(168, 85, 247, 0.15)">
          <div className="w-full flex flex-col items-center">
            <div className="w-36 h-36 rounded-3xl overflow-hidden border-2 border-white/15 shadow-2xl mb-6 relative group bg-zinc-900">
              <img
                src={personal.avatar}
                alt={personal.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
            </div>

            <h3 className="text-xl font-bold text-white mb-1 tracking-tight">
              {personal.name}
            </h3>
            <p className="text-xs font-mono text-blue-400 mb-3">
              {personal.role}
            </p>
            <p className="text-zinc-400 text-[11px] font-mono mb-6">
              {personal.tagline}
            </p>
          </div>

          <div className="w-full space-y-3">
            <div className="w-full p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 text-left space-y-1 font-mono text-[11px] text-zinc-400">
              <div className="truncate"><span className="text-zinc-500">MAIL:</span> {personal.email}</div>
              <div><span className="text-zinc-500">SCOPE:</span> Cloud, On-Prem &amp; Hybrid</div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onNavigateRoute ? () => onNavigateRoute('/resume') : onOpenResume}
                className="py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium text-xs border border-white/10 flex items-center justify-center gap-1.5 transition-all"
              >
                <FileText size={13} />
                <span>Full Resume</span>
              </button>

              <button
                type="button"
                onClick={onOpenConnect}
                className="py-3 rounded-xl bg-blue-500 hover:bg-blue-400 text-black font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <span>Connect</span>
                <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </SpotlightCard>
      </div>

      {/* Enterprise Workshops & Masterclasses (Retained & Updated per Owner Directive) */}
      {workshops && workshops.length > 0 && (
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <Presentation className="text-purple-400" /> Enterprise Architecture Workshops &amp; Masterclasses
            </h3>
            <span className="hidden sm:inline-block text-xs font-mono text-purple-300 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
              15+ Enterprise Workshops
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {workshops.map((ws, idx) => (
              <SpotlightCard
                key={idx}
                className="p-6 border-white/10 flex flex-col justify-between"
                spotlightColor="rgba(168, 85, 247, 0.12)"
              >
                <div>
                  <div className="text-[11px] font-mono text-purple-400 uppercase tracking-wider mb-1.5 font-semibold">
                    {ws.subtitle}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 leading-snug">
                    {ws.title}
                  </h4>
                  <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mb-4 font-light">
                    {ws.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                  {ws.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 text-[10px] font-mono rounded bg-white/[0.04] text-zinc-300 border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      )}

      {/* Canonical 10-Category Technical Skills (Compact Searchable/Filterable Grid) */}
      <div id="skills-section" className="mb-16 scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h3 className="text-2xl font-bold text-white flex items-center gap-3">
            <Cpu className="text-emerald-400" /> Technical Skills Taxonomy
          </h3>

          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={skillQuery}
              onChange={(e) => setSkillQuery(e.target.value)}
              placeholder="Search skills or frameworks..."
              aria-label="Search skills taxonomy"
              className="pl-8 pr-4 py-2 rounded-full bg-zinc-950/80 border border-white/15 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500/40 w-full sm:w-64"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {['All', ...skillCategories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveSkillCategory(cat)}
              className={`px-3 py-1 rounded-full text-[11px] font-mono transition-colors ${
                activeSkillCategory === cat
                  ? 'bg-white text-black font-semibold'
                  : 'bg-white/5 text-zinc-400 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map(([category, items], idx) => {
            const Icon = categoryIconMap[category] || Terminal;
            return (
              <SpotlightCard
                key={category || idx}
                className="p-5 border-white/10 flex flex-col justify-between"
                spotlightColor="rgba(16, 185, 129, 0.1)"
              >
                <div>
                  <div className="flex items-center gap-2 mb-3.5 pb-2 border-b border-white/5">
                    <Icon size={15} className="text-emerald-400 shrink-0" />
                    <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-200 font-semibold">
                      {category}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 text-[11px] font-mono rounded-lg bg-white/[0.04] text-zinc-300 border border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Education & Certifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <SpotlightCard className="p-8 border-white/10" spotlightColor="rgba(168, 85, 247, 0.12)">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <Award className="text-purple-400" /> Certifications &amp; Technical Training
          </h3>
          <ul className="space-y-4">
            {certifications.map((cert, i) => (
              <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300">
                <CheckCircle2 size={16} className="text-purple-400 mt-0.5 shrink-0" />
                <div>
                  <div className="font-medium text-white">{cert.name}</div>
                  <div className="text-[11px] font-mono text-zinc-400">
                    {cert.issuer} • {cert.type}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </SpotlightCard>

        <SpotlightCard className="p-8 border-white/10" spotlightColor="rgba(59, 130, 246, 0.12)">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <BookOpen className="text-blue-400" /> Education
          </h3>
          <div className="space-y-6">
            {education.map((edu, i) => (
              <div key={i}>
                <div className="text-base font-bold text-white">
                  {edu.institution}, {edu.location}
                </div>
                <div className="text-sm text-blue-400 font-medium">{edu.degree}</div>
                <div className="text-xs font-mono text-zinc-400 mt-1">{edu.period}</div>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
