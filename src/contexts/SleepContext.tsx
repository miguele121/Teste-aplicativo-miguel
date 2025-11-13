import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { SleepSession, UserProfile, Playlist } from '../types';

interface SleepContextType {
  currentSession: SleepSession | null;
  sleepHistory: SleepSession[];
  userProfile: UserProfile;
  playlists: Playlist[];
  isRecording: boolean;
  startSleepSession: () => void;
  endSleepSession: () => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  addPlaylist: (playlist: Playlist) => void;
  deletePlaylist: (id: string) => void;
}

const SleepContext = createContext<SleepContextType | undefined>(undefined);

const defaultProfile: UserProfile = {
  id: '1',
  name: 'Usuário',
  age: 30,
  sleepGoal: 8,
  bedtimeReminder: '22:00',
  reminderEnabled: true,
  preferredSounds: [],
};

export const SleepProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentSession, setCurrentSession] = useState<SleepSession | null>(null);
  const [sleepHistory, setSleepHistory] = useState<SleepSession[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>(defaultProfile);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [isRecording, setIsRecording] = useState(false);

  // Carregar dados do localStorage ao iniciar
  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    const savedHistory = localStorage.getItem('sleepHistory');
    const savedPlaylists = localStorage.getItem('playlists');

    if (savedProfile) setUserProfile(JSON.parse(savedProfile));
    if (savedHistory) setSleepHistory(JSON.parse(savedHistory));
    if (savedPlaylists) setPlaylists(JSON.parse(savedPlaylists));
  }, []);

  // Salvar dados no localStorage quando mudarem
  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('sleepHistory', JSON.stringify(sleepHistory));
  }, [sleepHistory]);

  useEffect(() => {
    localStorage.setItem('playlists', JSON.stringify(playlists));
  }, [playlists]);

  const startSleepSession = () => {
    const newSession: SleepSession = {
      id: Date.now().toString(),
      startTime: new Date(),
      noises: [],
    };
    setCurrentSession(newSession);
    setIsRecording(true);
  };

  const endSleepSession = () => {
    if (currentSession) {
      const endTime = new Date();
      const duration = Math.floor((endTime.getTime() - new Date(currentSession.startTime).getTime()) / 60000);

      const completedSession: SleepSession = {
        ...currentSession,
        endTime,
        duration,
        quality: calculateQuality(duration, currentSession.noises.length),
      };

      setSleepHistory((prev) => [completedSession, ...prev]);
      setCurrentSession(null);
      setIsRecording(false);
    }
  };

  const calculateQuality = (duration: number, noiseCount: number): number => {
    const durationScore = Math.min((duration / (userProfile.sleepGoal * 60)) * 100, 100);
    const noiseScore = Math.max(100 - (noiseCount * 5), 0);
    return Math.round((durationScore * 0.7 + noiseScore * 0.3));
  };

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...profile }));
  };

  const addPlaylist = (playlist: Playlist) => {
    setPlaylists((prev) => [...prev, playlist]);
  };

  const deletePlaylist = (id: string) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <SleepContext.Provider
      value={{
        currentSession,
        sleepHistory,
        userProfile,
        playlists,
        isRecording,
        startSleepSession,
        endSleepSession,
        updateUserProfile,
        addPlaylist,
        deletePlaylist,
      }}
    >
      {children}
    </SleepContext.Provider>
  );
};

export const useSleep = () => {
  const context = useContext(SleepContext);
  if (context === undefined) {
    throw new Error('useSleep must be used within a SleepProvider');
  }
  return context;
};
