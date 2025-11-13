import React, { useState, useEffect } from 'react';
import { useSleep } from '../contexts/SleepContext';
import { useNoiseDetection } from '../hooks/useNoiseDetection';

export const SleepTracker: React.FC = () => {
  const { currentSession, isRecording, startSleepSession, endSleepSession, userProfile } = useSleep();
  const { noises, isListening, clearNoises } = useNoiseDetection(isRecording);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [showPermissionHelp, setShowPermissionHelp] = useState(false);

  useEffect(() => {
    let interval: number;
    if (currentSession) {
      interval = setInterval(() => {
        const now = new Date().getTime();
        const start = new Date(currentSession.startTime).getTime();
        setElapsedTime(Math.floor((now - start) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [currentSession]);

  const handleStartTracking = async () => {
    try {
      // Solicitar permissão do microfone
      await navigator.mediaDevices.getUserMedia({ audio: true });
      startSleepSession();
      clearNoises();
    } catch (error) {
      setShowPermissionHelp(true);
      console.error('Erro ao acessar microfone:', error);
    }
  };

  const handleStopTracking = () => {
    endSleepSession();
    setElapsedTime(0);
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const noiseTypeLabels = {
    snore: 'Ronco',
    talk: 'Fala',
    movement: 'Movimento',
    other: 'Outro',
  };

  const noiseTypeIcons = {
    snore: '😴',
    talk: '💬',
    movement: '🔄',
    other: '🔊',
  };

  return (
    <div className="space-y-6">
      <div className="glass-card">
        <h2 className="text-2xl font-bold mb-2 gradient-text">🌙 Monitoramento do Sono</h2>
        <p className="text-white/70 mb-6">
          Inicie o monitoramento para rastrear sua qualidade de sono
        </p>

        {/* Status do Monitoramento */}
        <div className="text-center mb-8">
          {!isRecording ? (
            <div>
              <div className="mb-6">
                <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center shadow-2xl">
                  <span className="text-6xl">🌙</span>
                </div>
              </div>
              <button
                onClick={handleStartTracking}
                className="glass-button text-lg font-semibold"
              >
                Iniciar Monitoramento
              </button>
              <p className="mt-4 text-sm text-white/50">
                Meta: {userProfile.sleepGoal} horas de sono
              </p>
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <div className="w-32 h-32 mx-auto bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center shadow-2xl animate-pulse-slow">
                  <span className="text-6xl">😴</span>
                </div>
              </div>
              <div className="text-4xl font-bold mb-4 gradient-text">
                {formatTime(elapsedTime)}
              </div>
              <button
                onClick={handleStopTracking}
                className="bg-red-500/20 hover:bg-red-500/30 backdrop-blur-sm rounded-xl px-8 py-3 border border-red-500/50 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
              >
                Finalizar Monitoramento
              </button>
              {isListening && (
                <p className="mt-4 text-sm text-green-400">
                  🎤 Detectando ruídos...
                </p>
              )}
            </div>
          )}
        </div>

        {/* Ajuda de Permissão */}
        {showPermissionHelp && (
          <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl mb-6">
            <h3 className="font-semibold mb-2">⚠️ Permissão Necessária</h3>
            <p className="text-sm text-white/70">
              Para detectar ruídos durante o sono, precisamos acessar seu microfone.
              Por favor, conceda a permissão quando solicitado pelo navegador.
            </p>
            <button
              onClick={() => setShowPermissionHelp(false)}
              className="mt-2 text-sm text-primary-400 hover:text-primary-300"
            >
              Entendi
            </button>
          </div>
        )}

        {/* Detecção de Ruídos em Tempo Real */}
        {isRecording && noises.length > 0 && (
          <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
            <h3 className="font-semibold mb-3">🔊 Ruídos Detectados</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {noises.slice(-10).reverse().map((noise) => (
                <div
                  key={noise.id}
                  className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{noiseTypeIcons[noise.type]}</span>
                    <div>
                      <p className="text-sm font-medium">
                        {noiseTypeLabels[noise.type]}
                      </p>
                      <p className="text-xs text-white/50">
                        {new Date(noise.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-white/50">Intensidade</div>
                    <div className="text-sm font-medium">{noise.intensity}%</div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-white/50 mt-2 text-center">
              Total: {noises.length} ruído{noises.length !== 1 ? 's' : ''} detectado{noises.length !== 1 ? 's' : ''}
            </p>
          </div>
        )}

        {/* Informações */}
        <div className="mt-6 p-4 bg-primary-500/10 border border-primary-500/30 rounded-xl">
          <h3 className="font-semibold mb-2">💡 Dica</h3>
          <p className="text-sm text-white/70">
            Deixe seu dispositivo próximo enquanto dorme. O app detectará automaticamente
            roncos, movimentos e outros ruídos para análise da qualidade do seu sono.
          </p>
        </div>
      </div>
    </div>
  );
};
