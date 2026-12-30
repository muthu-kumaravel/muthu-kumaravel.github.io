import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { AboutSection } from '../components/AboutSection';
import { sound } from '../utils/audioEngine';

export function AboutPage({ onNavigateRoute, onOpenConnect, onOpenResume }) {
  return (
    <div className="pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onNavigateRoute('/');
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-all"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </button>
      </div>
      <AboutSection
        onOpenConnect={onOpenConnect}
        onOpenResume={onOpenResume}
        onNavigateRoute={onNavigateRoute}
      />
    </div>
  );
}
