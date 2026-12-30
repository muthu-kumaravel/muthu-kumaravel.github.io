import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Gallery } from '../components/Gallery';
import { sound } from '../utils/audioEngine';

export function PhotographyPage({ onNavigateRoute, onOpenLightbox }) {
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
      <Gallery onOpenLightbox={onOpenLightbox} />
    </div>
  );
}
