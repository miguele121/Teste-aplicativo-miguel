import React, { useState } from 'react';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import { soundLibrary } from '../utils/soundLibrary';
import type { SoundTrack } from '../types';

export const SoundLibrary: React.FC = () => {
  const { isPlaying, currentTrack, volume, autoShutoffTimer, play, pause, stop, setVolume, setAutoShutoff } = useAudioPlayer();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showTimer, setShowTimer] = useState(false);

  const categories = [
    { id: 'all', name: 'Todos', icon: '🎵' },
    { id: 'nature', name: 'Natureza', icon: '🌿' },
    { id: 'white-noise', name: 'Ruído Branco', icon: '📻' },
    { id: 'music', name: 'Música', icon: '🎹' },
    { id: 'ambient', name: 'Ambiente', icon: '🕯️' },
  ];

  const filteredSounds = selectedCategory === 'all'
    ? soundLibrary
    : soundLibrary.filter(sound => sound.category === selectedCategory);

  const handlePlayPause = (track: SoundTrack) => {
    if (currentTrack === track.url && isPlaying) {
      pause();
    } else {
      play(track.url);
    }
  };

  const handleTimerSet = (minutes: number) => {
    setAutoShutoff(minutes);
    setShowTimer(false);
  };

  return (
    <div className="space-y-6">
      <div className="glass-card">
        <h2 className="text-2xl font-bold mb-2 gradient-text">🎵 Ambiente Sonoro Relaxante</h2>
        <p className="text-white/70 mb-6">
          Escolha sons relaxantes para adormecer mais facilmente
        </p>

        {/* Categorias */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Controles de Áudio */}
        {isPlaying && (
          <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-white/70">Volume</span>
              <span className="text-sm font-medium">{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={volume * 100}
              onChange={(e) => setVolume(Number(e.target.value) / 100)}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
            />

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setShowTimer(!showTimer)}
                className="flex-1 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-all"
              >
                ⏲️ Timer {autoShutoffTimer ? `(${autoShutoffTimer}min)` : ''}
              </button>
              <button
                onClick={stop}
                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-sm transition-all"
              >
                ⏹️ Parar
              </button>
            </div>

            {showTimer && (
              <div className="mt-4 grid grid-cols-4 gap-2">
                {[15, 30, 45, 60].map((min) => (
                  <button
                    key={min}
                    onClick={() => handleTimerSet(min)}
                    className="px-3 py-2 bg-primary-500/20 hover:bg-primary-500/30 rounded-lg text-xs transition-all"
                  >
                    {min}min
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Lista de Sons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSounds.map((sound) => (
            <div
              key={sound.id}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                currentTrack === sound.url && isPlaying
                  ? 'bg-primary-500/20 border-primary-500/50 shadow-lg'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
              onClick={() => handlePlayPause(sound)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{sound.icon}</span>
                  <div>
                    <h3 className="font-medium">{sound.name}</h3>
                    <p className="text-sm text-white/50">
                      {Math.floor(sound.duration / 60)} minutos
                    </p>
                  </div>
                </div>
                <button className="text-2xl">
                  {currentTrack === sound.url && isPlaying ? '⏸️' : '▶️'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
