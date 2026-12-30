import React from 'react';
import { Modal } from './ui/Modal';
import { MapPin, Calendar, CheckCircle2, ShieldAlert } from 'lucide-react';
import { CompanyLogo } from './ui/CompanyLogo';

export function ExperienceModal({ job, onClose }) {
  if (!job) return null;

  return (
    <Modal isOpen={!!job} onClose={onClose} maxWidth="max-w-3xl">
      <div className="space-y-6">
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10 pr-10 sm:pr-12">
          <div className="flex items-center gap-4">
            <CompanyLogo domain={job.domain} company={job.company} className="w-14 h-14" />
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{job.role}</h2>
              <div className="text-blue-400 font-semibold text-base">{job.company}</div>
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-1 font-mono text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Calendar size={13} /> {job.period}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={13} /> {job.location}
            </span>
          </div>
        </div>

        {/* Overview Paragraph */}
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2">Role Overview</h4>
          <p className="text-zinc-200 text-sm sm:text-base leading-relaxed whitespace-pre-line font-light">
            {job.description}
          </p>
        </div>

        {/* Structured Subsections */}
        {job.modalSections && job.modalSections.length > 0 && (
          <div className="pt-4 border-t border-white/10 space-y-5">
            <h4 className="text-xs font-mono uppercase tracking-widest text-blue-400">
              Engineering Areas &amp; Contributions
            </h4>
            {job.modalSections.map((sec) => (
              <div key={sec.title} className="space-y-2.5">
                <div className="text-sm font-bold text-white">{sec.title}</div>
                <div className="space-y-2">
                  {sec.items.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                      <CheckCircle2 size={15} className="text-blue-400 shrink-0 mt-0.5" />
                      <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {job.disclosureNote && (
          <div className="p-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-xs text-amber-200/90 flex items-start gap-2.5">
            <ShieldAlert size={15} className="text-amber-400 shrink-0 mt-0.5" />
            <span>{job.disclosureNote}</span>
          </div>
        )}
      </div>
    </Modal>
  );
}
