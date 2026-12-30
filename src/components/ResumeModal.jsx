import React from 'react';
import { Modal } from './ui/Modal';
import { Printer, Mail, Briefcase, GraduationCap, Award, Cpu, Layers, ArrowRight, Linkedin, Github, ExternalLink } from 'lucide-react';
import { profile } from '../data/profile';
import { experience } from '../data/experience';
import { skills, education, certifications, workshops } from '../data/skillsEducationCerts';
import { sound } from '../utils/audioEngine';

export function ResumeModal({ isOpen, onClose, onNavigateRoute }) {
  const { personal } = profile;

  // Prioritize Google, Quantiphi, and MulticoreWare; include ValueLabs chronologically below
  const orderedIds = ['google', 'quantiphi', 'multicoreware', 'valuelabs'];
  const orderedExperience = orderedIds
    .map((id) => experience.find((j) => j.id === id))
    .filter(Boolean);

  // Highlighted skills summary derived directly from the canonical 10-category skills taxonomy
  const quickSkillGroups = [
    'Coding Languages',
    'AI Models & Architectures',
    'Cloud Platforms',
    'Infrastructure, Storage & Orchestration',
    'AI Frameworks & SDKs',
    'Inference & Serving',
    'GenAI & Agentic Stack',
    'Computer Vision',
    'Core Competencies',
    'Domains',
  ];

  const handlePrint = () => {
    window.print();
  };

  const handleOpenFullResume = () => {
    sound.playWhoosh();
    onClose();
    if (onNavigateRoute) onNavigateRoute('/resume');
  };

  const handleOpenDeepDives = () => {
    sound.playWhoosh();
    onClose();
    if (onNavigateRoute) onNavigateRoute('/deep-dives');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-4xl">
      <div className="space-y-7 pr-2 sm:pr-6">
        {/* Header Actions & Canonical Profile Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10 pr-8">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-blue-400 mb-1">
              {personal.tagline}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {personal.name}
            </h2>
            <div className="text-sm font-semibold text-zinc-200 mt-0.5">
              {personal.role}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400 mt-2">
              <a href={`mailto:${personal.email}`} className="flex items-center gap-1 hover:text-white">
                <Mail size={12} /> {personal.email}
              </a>
              <span>•</span>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white">
                <Linkedin size={12} /> in/muthukumaravel
              </a>
              <span>•</span>
              <a href={personal.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white">
                <Github size={12} /> muthu-kumaravel
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleOpenFullResume}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 text-blue-300 font-semibold text-xs transition-all"
            >
              <span>Complete Resume</span>
              <ExternalLink size={13} />
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-black font-semibold text-xs hover:bg-zinc-200 transition-all"
            >
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* Canonical Profile Summary */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2 flex items-center gap-2">
            <Cpu size={14} className="text-blue-400" /> Professional Summary
          </h3>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">
            {personal.summary}
          </p>
        </div>

        {/* Quick Key Impact Strip (Approved Qualified Metrics Only) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
            <div className="text-base font-bold text-white">35–45% MFU</div>
            <div className="text-[11px] font-mono text-zinc-400 mt-0.5">
              Evaluated dense &amp; MoE workloads on TPU v6e (1,024-chip scale)
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
            <div className="text-base font-bold text-white">10–25% Est. Cost Reduction</div>
            <div className="text-[11px] font-mono text-zinc-400 mt-0.5">
              Selected pre-training POCs vs. comparable H100/H200 (GCP on-demand)
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
            <div className="text-base font-bold text-white">~3.1× Perf/$ (~68% Lower Cost)</div>
            <div className="text-[11px] font-mono text-zinc-400 mt-0.5">
              Selected open-weight LLM BF16 inference POCs (~1.3 TPU v6e chip-equiv.)
            </div>
          </div>
        </div>

        {/* Experience Timeline (Google, Quantiphi, MulticoreWare prioritized) */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-4 flex items-center gap-2">
            <Briefcase size={14} className="text-blue-400" /> Professional Experience
          </h3>

          <div className="space-y-4">
            {orderedExperience.map((job) => (
              <div
                key={job.id}
                className="p-4 sm:p-5 rounded-2xl bg-zinc-950/60 border border-white/10 space-y-2.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <span className="text-sm sm:text-base font-bold text-white">{job.role}</span>
                    <span className="text-blue-400 font-semibold text-sm"> • {job.company}</span>
                  </div>
                  <span className="text-xs font-mono text-zinc-400">
                    {job.period} • {job.location}
                  </span>
                </div>

                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  {job.summary}
                </p>

                <ul className="space-y-1.5 pt-1">
                  {job.highlights.slice(0, job.id === 'google' ? 4 : job.id === 'quantiphi' ? 4 : 3).map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-zinc-400 leading-relaxed">
                      <span className="w-1 h-1 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Canonical 10-Category Skills Summary */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-3 flex items-center gap-2">
            <Layers size={14} className="text-emerald-400" /> Technical Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quickSkillGroups.map((category) => (
              <div key={category} className="p-3 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
                <div className="text-[10px] font-mono text-emerald-400 font-semibold uppercase">
                  {category}
                </div>
                <div className="text-xs text-zinc-300 font-light leading-snug">
                  {(skills[category] || []).join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Workshops Summary */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-3 flex items-center gap-2">
            <Award size={14} className="text-purple-400" /> Enterprise Architecture Workshops (15+ Led)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {workshops.map((ws) => (
              <div key={ws.title} className="p-3 rounded-xl bg-white/[0.02] border border-white/10">
                <div className="text-xs font-bold text-white">{ws.title}</div>
                <div className="text-[10px] font-mono text-purple-400 mt-0.5">{ws.subtitle}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div className="space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 flex items-center gap-2">
              <Award size={14} className="text-emerald-400" /> Certifications &amp; Training
            </h3>
            <ul className="space-y-1.5 text-xs text-zinc-300">
              {certifications.map((c) => (
                <li key={c.name} className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  <div>
                    <span className="font-medium text-white">{c.name}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 flex items-center gap-2">
              <GraduationCap size={14} className="text-blue-400" /> Education
            </h3>
            {education.map((edu) => (
              <div key={edu.institution} className="text-xs">
                <div className="font-bold text-white">
                  {edu.institution}, {edu.location}
                </div>
                <div className="text-blue-400 font-medium">{edu.degree}</div>
                <div className="text-[11px] font-mono text-zinc-400 mt-0.5">{edu.period}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Strip to Full Resume & Technical Deep Dives */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleOpenFullResume}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-500 hover:bg-blue-400 text-black font-semibold text-xs transition-all"
          >
            <span>View Complete Resume Page</span>
            <ArrowRight size={14} />
          </button>

          <button
            type="button"
            onClick={handleOpenDeepDives}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-200 font-mono text-xs transition-all"
          >
            <span>Read Full Technical Deep Dives</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </Modal>
  );
}
