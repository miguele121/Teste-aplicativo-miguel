import { useState, useEffect, useRef } from 'react';

export const useAudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.5);
  const [autoShutoffTimer, setAutoShutoffTimer] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shutoffTimerRef = useRef<number | null>(null);

  useEffect(() => {
    // Criar elemento de áudio
    audioRef.current = new Audio();
    audioRef.current.loop = true;
    audioRef.current.volume = volume;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (shutoffTimerRef.current) {
        clearTimeout(shutoffTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const play = (trackUrl: string) => {
    if (audioRef.current) {
      audioRef.current.src = trackUrl;
      audioRef.current.play();
      setIsPlaying(true);
      setCurrentTrack(trackUrl);
    }
  };

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const stop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      setCurrentTrack(null);
    }
    if (shutoffTimerRef.current) {
      clearTimeout(shutoffTimerRef.current);
      setAutoShutoffTimer(null);
    }
  };

  const setAutoShutoff = (minutes: number) => {
    if (shutoffTimerRef.current) {
      clearTimeout(shutoffTimerRef.current);
    }

    setAutoShutoffTimer(minutes);

    shutoffTimerRef.current = setTimeout(() => {
      stop();
      setAutoShutoffTimer(null);
    }, minutes * 60 * 1000);
  };

  const cancelAutoShutoff = () => {
    if (shutoffTimerRef.current) {
      clearTimeout(shutoffTimerRef.current);
      setAutoShutoffTimer(null);
    }
  };

  return {
    isPlaying,
    currentTrack,
    volume,
    autoShutoffTimer,
    play,
    pause,
    stop,
    setVolume,
    setAutoShutoff,
    cancelAutoShutoff,
  };
};
