import { useState, useEffect, useRef } from 'react';
import type { NoiseEvent } from '../types';

export const useNoiseDetection = (isRecording: boolean) => {
  const [noises, setNoises] = useState<NoiseEvent[]>([]);
  const [isListening, setIsListening] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  useEffect(() => {
    if (isRecording) {
      startListening();
    } else {
      stopListening();
    }

    return () => {
      stopListening();
    };
  }, [isRecording]);

  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Configurar análise de áudio
      audioContextRef.current = new AudioContext();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 2048;
      source.connect(analyserRef.current);

      setIsListening(true);

      // Monitorar níveis de áudio
      monitorAudio();
    } catch (error) {
      console.error('Erro ao acessar microfone:', error);
    }
  };

  const stopListening = () => {
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsListening(false);
  };

  const monitorAudio = () => {
    if (!analyserRef.current || !isListening) return;

    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const checkAudio = () => {
      if (!analyserRef.current || !isListening) return;

      analyserRef.current.getByteTimeDomainData(dataArray);

      // Calcular volume médio
      let sum = 0;
      for (let i = 0; i < bufferLength; i++) {
        const value = Math.abs(dataArray[i] - 128);
        sum += value;
      }
      const average = sum / bufferLength;
      const intensity = Math.round((average / 128) * 100);

      // Detectar ruído significativo (threshold)
      if (intensity > 15) {
        const noiseEvent: NoiseEvent = {
          id: Date.now().toString(),
          timestamp: new Date(),
          type: classifyNoise(intensity),
          intensity,
          duration: 0, // Será atualizado em implementação futura
        };

        setNoises((prev) => [...prev, noiseEvent]);
      }

      // Continuar monitorando
      requestAnimationFrame(checkAudio);
    };

    checkAudio();
  };

  const classifyNoise = (intensity: number): NoiseEvent['type'] => {
    if (intensity > 50) return 'snore';
    if (intensity > 30) return 'talk';
    if (intensity > 20) return 'movement';
    return 'other';
  };

  const clearNoises = () => {
    setNoises([]);
  };

  return {
    noises,
    isListening,
    clearNoises,
  };
};
