import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { sound } from '../../utils/audioEngine';

export function SoundToggle() {
  const [isAudioActive, setIsAudioActive] = useState(!sound.isMuted);

  const handleToggle = () => {
    const active = sound.toggleMute();
    setIsAudioActive(active);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all shrink-0 ${
        isAudioActive
          ? 'bg-blue-500/15 border-blue-500/40 text-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.3)]'
          : 'bg-white/5 border-white/10 text-zinc-400 hover:text-zinc-200 hover:bg-white/10'
      }`}
      title={isAudioActive ? 'Sound FX Enabled (Click to Mute)' : 'Sound FX Muted (Click to Enable)'}
      aria-label="Toggle sound effects"
    >
      {isAudioActive ? (
        <Volume2 size={14} className="text-blue-400 animate-pulse" />
      ) : (
        <VolumeX size={14} />
      )}
    </button>
  );
}
