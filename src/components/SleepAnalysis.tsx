import React, { useMemo } from 'react';
import { useSleep } from '../contexts/SleepContext';
import { sleepFacts } from '../utils/soundLibrary';

export const SleepAnalysis: React.FC = () => {
  const { sleepHistory, userProfile } = useSleep();

  const analysis = useMemo(() => {
    if (sleepHistory.length === 0) {
      return {
        averageDuration: 0,
        averageQuality: 0,
        totalSessions: 0,
        bestSession: null,
        consistency: 0,
        weeklyAverage: 0,
      };
    }

    const totalDuration = sleepHistory.reduce((acc, session) => acc + (session.duration || 0), 0);
    const totalQuality = sleepHistory.reduce((acc, session) => acc + (session.quality || 0), 0);

    // Últimos 7 dias
    const lastWeek = sleepHistory.slice(0, 7);
    const weeklyDuration = lastWeek.reduce((acc, session) => acc + (session.duration || 0), 0);

    const bestSession = sleepHistory.reduce((best, session) => {
      if (!best || (session.quality || 0) > (best.quality || 0)) {
        return session;
      }
      return best;
    }, sleepHistory[0]);

    return {
      averageDuration: Math.round(totalDuration / sleepHistory.length),
      averageQuality: Math.round(totalQuality / sleepHistory.length),
      totalSessions: sleepHistory.length,
      bestSession,
      consistency: calculateConsistency(sleepHistory),
      weeklyAverage: lastWeek.length > 0 ? Math.round(weeklyDuration / lastWeek.length) : 0,
    };
  }, [sleepHistory]);

  const calculateConsistency = (sessions: typeof sleepHistory): number => {
    if (sessions.length < 2) return 0;

    const durations = sessions.map((s) => s.duration || 0);
    const avg = durations.reduce((a, b) => a + b, 0) / durations.length;
    const variance = durations.reduce((acc, val) => acc + Math.pow(val - avg, 2), 0) / durations.length;
    const stdDev = Math.sqrt(variance);

    // Quanto menor o desvio padrão, maior a consistência
    const consistency = Math.max(0, 100 - (stdDev / avg) * 100);
    return Math.round(consistency);
  };

  const getRecommendations = (): string[] => {
    const recommendations: string[] = [];

    if (analysis.averageDuration < userProfile.sleepGoal * 60) {
      recommendations.push('Tente dormir mais cedo para atingir sua meta de sono');
    }

    if (analysis.averageQuality < 70) {
      recommendations.push('Use sons relaxantes para melhorar a qualidade do sono');
    }

    if (analysis.consistency < 60) {
      recommendations.push('Mantenha horários regulares para dormir e acordar');
    }

    const recentSession = sleepHistory[0];
    if (recentSession && recentSession.noises.length > 10) {
      recommendations.push('Muitos ruídos detectados. Considere melhorar o ambiente de sono');
    }

    if (recommendations.length === 0) {
      recommendations.push('Parabéns! Você está mantendo bons hábitos de sono');
    }

    return recommendations;
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}min`;
  };

  const getQualityColor = (quality: number) => {
    if (quality >= 80) return 'text-green-400';
    if (quality >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getQualityLabel = (quality: number) => {
    if (quality >= 80) return 'Excelente';
    if (quality >= 60) return 'Bom';
    if (quality >= 40) return 'Regular';
    return 'Ruim';
  };

  const randomFact = sleepFacts[Math.floor(Math.random() * sleepFacts.length)];

  return (
    <div className="space-y-6">
      <div className="glass-card">
        <h2 className="text-2xl font-bold mb-2 gradient-text">📊 Análise do Sono</h2>
        <p className="text-white/70 mb-6">
          Acompanhe suas estatísticas e melhore continuamente
        </p>

        {sleepHistory.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📈</div>
            <h3 className="text-xl font-semibold mb-2">Nenhum Dado Ainda</h3>
            <p className="text-white/50">
              Comece a monitorar seu sono para ver análises detalhadas
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Estatísticas Principais */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="text-3xl mb-2">⏱️</div>
                <div className="text-2xl font-bold gradient-text">
                  {formatDuration(analysis.averageDuration)}
                </div>
                <div className="text-xs text-white/50">Duração Média</div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="text-3xl mb-2">⭐</div>
                <div className={`text-2xl font-bold ${getQualityColor(analysis.averageQuality)}`}>
                  {analysis.averageQuality}%
                </div>
                <div className="text-xs text-white/50">Qualidade Média</div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="text-3xl mb-2">🎯</div>
                <div className="text-2xl font-bold gradient-text">
                  {analysis.consistency}%
                </div>
                <div className="text-xs text-white/50">Consistência</div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="text-3xl mb-2">📅</div>
                <div className="text-2xl font-bold gradient-text">
                  {analysis.totalSessions}
                </div>
                <div className="text-xs text-white/50">Noites Registradas</div>
              </div>
            </div>

            {/* Melhor Sessão */}
            {analysis.bestSession && (
              <div className="p-4 bg-gradient-to-r from-primary-500/20 to-green-500/20 rounded-xl border border-primary-500/30">
                <h3 className="font-semibold mb-2">🏆 Melhor Noite de Sono</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-white/50">Data:</span>{' '}
                    {new Date(analysis.bestSession.startTime).toLocaleDateString()}
                  </div>
                  <div>
                    <span className="text-white/50">Duração:</span>{' '}
                    {formatDuration(analysis.bestSession.duration || 0)}
                  </div>
                  <div>
                    <span className="text-white/50">Qualidade:</span>{' '}
                    <span className={getQualityColor(analysis.bestSession.quality || 0)}>
                      {analysis.bestSession.quality}% - {getQualityLabel(analysis.bestSession.quality || 0)}
                    </span>
                  </div>
                  <div>
                    <span className="text-white/50">Ruídos:</span>{' '}
                    {analysis.bestSession.noises.length}
                  </div>
                </div>
              </div>
            )}

            {/* Recomendações */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <h3 className="font-semibold mb-3">💡 Recomendações Personalizadas</h3>
              <div className="space-y-2">
                {getRecommendations().map((rec, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <span className="text-primary-400 mt-1">•</span>
                    <p className="text-sm text-white/70">{rec}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Histórico Recente */}
            <div>
              <h3 className="font-semibold mb-3">📅 Histórico Recente</h3>
              <div className="space-y-2">
                {sleepHistory.slice(0, 5).map((session) => (
                  <div
                    key={session.id}
                    className="p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">
                          {new Date(session.startTime).toLocaleDateString('pt-BR', {
                            weekday: 'short',
                            day: 'numeric',
                            month: 'short',
                          })}
                        </div>
                        <div className="text-xs text-white/50">
                          {formatDuration(session.duration || 0)} • {session.noises.length} ruídos
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${getQualityColor(session.quality || 0)}`}>
                          {session.quality}%
                        </div>
                        <div className="text-xs text-white/50">
                          {getQualityLabel(session.quality || 0)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Curiosidade */}
            <div className="p-4 bg-primary-500/10 border border-primary-500/30 rounded-xl">
              <h3 className="font-semibold mb-2">🧠 Você Sabia?</h3>
              <p className="text-sm text-white/70">{randomFact}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
