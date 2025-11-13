export interface SleepSession {
  id: string;
  startTime: Date;
  endTime?: Date;
  duration?: number; // em minutos
  quality?: number; // 0-100
  noises: NoiseEvent[];
  notes?: string;
}

export interface NoiseEvent {
  id: string;
  timestamp: Date;
  type: 'snore' | 'talk' | 'movement' | 'other';
  intensity: number; // 0-100
  duration: number; // em segundos
}

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  sleepGoal: number; // horas desejadas de sono
  bedtimeReminder: string; // horário do lembrete
  reminderEnabled: boolean;
  preferredSounds: string[];
}

export interface SoundTrack {
  id: string;
  name: string;
  category: 'music' | 'white-noise' | 'nature' | 'ambient';
  duration: number;
  url: string;
  icon: string;
}

export interface Playlist {
  id: string;
  name: string;
  tracks: string[]; // IDs das faixas
  autoShutoff?: number; // minutos para desligamento automático
}

export interface SleepInsight {
  date: Date;
  averageDuration: number;
  qualityScore: number;
  consistency: number;
  recommendations: string[];
  benefits: string[];
}

export interface HealthBenefit {
  id: string;
  title: string;
  description: string;
  icon: string;
  achieved: boolean;
  condition: string; // condição para alcançar o benefício
}
