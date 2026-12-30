import React, { useState } from 'react';
import { Copy, Check, Code2 } from 'lucide-react';
import { sound } from '../../utils/audioEngine';

export function CodeBlock({ title, caption, code, language = 'python' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    sound.playChime();
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl bg-[#07070b] border border-white/15 overflow-hidden shadow-xl my-6">
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-white/[0.03] border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <Code2 size={14} className="text-blue-400 shrink-0" />
          <span className="text-xs font-mono text-zinc-200 font-semibold truncate">
            {title || 'Code Example'}
          </span>
          <span className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-[10px] font-mono text-blue-300 shrink-0">
            {language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-zinc-300 hover:text-white transition-colors shrink-0"
          aria-label="Copy code snippet"
        >
          {copied ? (
            <>
              <Check size={12} className="text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-xs font-mono text-zinc-200 leading-relaxed">
        <code>{code}</code>
      </pre>
      {caption && (
        <div className="px-4 py-2 bg-white/[0.02] border-t border-white/5 text-[11px] font-mono text-zinc-400">
          {caption}
        </div>
      )}
    </div>
  );
}
