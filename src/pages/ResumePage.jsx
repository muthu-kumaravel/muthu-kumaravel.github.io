import React, { useState, useMemo } from 'react';
import { Printer, Mail, Github, Linkedin, ArrowLeft, ArrowRight, Briefcase, GraduationCap, Award, Search, Cpu, Presentation, CheckCircle2 } from 'lucide-react';
import { profile } from '../data/profile';
import { experience } from '../data/experience';
import { skills, education, certifications, workshops } from '../data/skillsEducationCerts';
import { deepDivesList } from '../data/deepDives';
import { CompanyLogo } from '../components/ui/CompanyLogo';
import { sound } from '../utils/audioEngine';

export function ResumePage({ onNavigateRoute }) {
  const { personal } = profile;
  const [skillQuery, setSkillQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const skillCategories = Object.keys(skills);

  const filteredSkills = useMemo(() => {
    const q = skillQuery.trim().toLowerCase();
    return Object.entries(skills).filter(([category, items]) => {
      if (selectedCategory !== 'All' && category !== selectedCategory) return false;
      if (!q) return true;
      return (
        category.toLowerCase().includes(q) ||
        items.some((item) => item.toLowerCase().includes(q))
      );
    });
  }, [skillQuery, selectedCategory]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8 print:hidden">
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onNavigateRoute('/');
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-all"
        >
          <ArrowLeft size={14} />
          <span>Back to Portfolio</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onNavigateRoute('/deep-dives');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 text-xs font-mono text-blue-300 transition-all"
          >
            <span>Explore Technical Deep Dives</span>
            <ArrowRight size={13} />
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white text-black font-semibold text-xs hover:bg-zinc-200 transition-all shadow-md"
          >
            <Printer size={14} />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Main Resume Sheet */}
      <div className="p-6 sm:p-10 rounded-3xl bg-zinc-950/85 border border-white/15 shadow-2xl space-y-10 print:bg-white print:text-black print:border-none print:shadow-none print:p-0">
        {/* Header */}
        <header className="pb-6 border-b border-white/10 print:border-zinc-300">
          <div className="text-xs font-mono uppercase tracking-widest text-blue-400 print:text-blue-700 mb-1.5">
            {personal.tagline}
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white print:text-black tracking-tight mb-2">
            {personal.name}
          </h1>
          <div className="text-base sm:text-lg font-medium text-zinc-200 print:text-zinc-800 mb-4">
            {personal.role}
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400 print:text-zinc-700">
            <a href={`mailto:${personal.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail size={13} /> {personal.email}
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
              <Linkedin size={13} /> in/muthukumaravel
            </a>
            <a href={personal.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
              <Github size={13} /> github.com/muthu-kumaravel
            </a>
          </div>
        </header>

        {/* Canonical Profile Summary */}
        <section>
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 print:text-zinc-700 mb-3 flex items-center gap-2">
            <Cpu size={14} className="text-blue-400 print:text-blue-700" /> Executive Summary
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 print:text-zinc-800 leading-relaxed font-light">
            {personal.summary}
          </p>
        </section>

        {/* Experience Section */}
        <section className="space-y-6">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 print:text-zinc-700 flex items-center gap-2">
            <Briefcase size={14} className="text-blue-400 print:text-blue-700" /> Experience
          </h2>

          <div className="space-y-6">
            {experience.map((job) => (
              <div
                key={job.id}
                className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 print:border-zinc-300 print:bg-transparent space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <CompanyLogo company={job.company} className="w-11 h-11 print:hidden" />
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white print:text-black">
                        {job.company} — {job.role}
                      </h3>
                      <div className="text-xs font-mono text-zinc-400 print:text-zinc-700 mt-0.5">
                        {job.location} • {job.period}
                      </div>
                    </div>
                  </div>
                  {job.badge && (
                    <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-300 print:text-zinc-800 print:border-zinc-300">
                      {job.badge}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 print:text-zinc-800 leading-relaxed">
                  {job.summary}
                </p>

                <div className="space-y-3 pt-1">
                  {job.modalSections.map((sec) => (
                    <div key={sec.title} className="space-y-1.5">
                      <div className="text-xs font-mono font-semibold text-blue-400 print:text-blue-800">
                        {sec.title}
                      </div>
                      <ul className="space-y-1.5">
                        {sec.items.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 print:text-zinc-800 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 print:bg-zinc-600 mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Deep Dives Summary Strip */}
        <section className="space-y-4 print:hidden">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
              Architectural Case Studies
            </h2>
            <button
              type="button"
              onClick={() => onNavigateRoute('/deep-dives')}
              className="text-xs font-mono text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              <span>View Deep Dives Index</span>
              <ArrowRight size={13} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {deepDivesList.map((dive) => (
              <button
                key={dive.slug}
                type="button"
                onClick={() => {
                  sound.playClick();
                  onNavigateRoute(dive.route);
                }}
                className="text-left p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-blue-500/30 transition-all group"
              >
                <div className="text-[10px] font-mono text-blue-400 uppercase mb-1">
                  {dive.metadata.employer}
                </div>
                <div className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors mb-1">
                  {dive.shortTitle}
                </div>
                <div className="text-xs text-zinc-400 line-clamp-2">{dive.oneLiner}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Interactive 10-Category Skills Matrix */}
        <section id="skills" className="space-y-4 scroll-mt-28">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 print:text-zinc-700">
              Technical Skills Taxonomy (10 Categories)
            </h2>
            <div className="relative print:hidden">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={skillQuery}
                onChange={(e) => setSkillQuery(e.target.value)}
                placeholder="Filter skills..."
                aria-label="Filter technical skills"
                className="pl-8 pr-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/40"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 print:hidden">
            {['All', ...skillCategories].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors ${
                  selectedCategory === cat
                    ? 'bg-white text-black font-semibold'
                    : 'bg-white/5 text-zinc-400 hover:text-white border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSkills.map(([category, items]) => (
              <div
                key={category}
                className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 print:border-zinc-300"
              >
                <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 print:text-emerald-800 font-semibold mb-2">
                  {category}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/5 text-[11px] font-mono text-zinc-300 print:text-zinc-800 print:border-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Enterprise Workshops Summary */}
        <section className="space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 print:text-zinc-700 flex items-center gap-2">
            <Presentation size={14} className="text-purple-400 print:text-purple-800" /> Enterprise Workshops &amp; Enablement (15+ Sessions Led)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {workshops.map((ws) => (
              <div key={ws.title} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 print:border-zinc-300">
                <div className="text-xs font-bold text-white print:text-black">{ws.title}</div>
                <div className="text-[11px] font-mono text-purple-400 print:text-purple-800 mt-0.5">{ws.subtitle}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-white/10 print:border-zinc-300">
          <section className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 print:text-zinc-700 flex items-center gap-2">
              <Award size={14} className="text-purple-400 print:text-purple-800" /> Certifications &amp; Technical Training
            </h2>
            <ul className="space-y-2">
              {certifications.map((c) => (
                <li key={c.name} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300 print:text-zinc-800">
                  <CheckCircle2 size={14} className="text-purple-400 print:text-purple-800 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-white print:text-black">{c.name}</span>
                    <span className="text-zinc-500 font-mono text-[10px]"> • {c.type}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 print:text-zinc-700 flex items-center gap-2">
              <GraduationCap size={14} className="text-blue-400 print:text-blue-700" /> Education
            </h2>
            {education.map((edu) => (
              <div key={edu.institution} className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 print:border-zinc-300">
                <div className="text-sm font-bold text-white print:text-black">{edu.institution}, {edu.location}</div>
                <div className="text-xs sm:text-sm text-blue-400 print:text-blue-800 font-medium mt-0.5">{edu.degree}</div>
                <div className="text-xs font-mono text-zinc-400 print:text-zinc-700 mt-1">{edu.period}</div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
