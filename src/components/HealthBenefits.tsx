import React, { useMemo } from 'react';
import { useSleep } from '../contexts/SleepContext';
import { healthBenefits } from '../utils/soundLibrary';

export const HealthBenefits: React.FC = () => {
  const { sleepHistory, userProfile } = useSleep();

  const achievedBenefits = useMemo(() => {
    return healthBenefits.map((benefit) => {
      const achieved = checkBenefitCondition(benefit.condition, sleepHistory, userProfile);
      return { ...benefit, achieved };
    });
  }, [sleepHistory, userProfile]);

  const achievedCount = achievedBenefits.filter((b) => b.achieved).length;
  const progressPercentage = Math.round((achievedCount / achievedBenefits.length) * 100);

  return (
    <div className="space-y-6">
      <div className="glass-card">
        <h2 className="text-2xl font-bold mb-2 gradient-text">✨ Benefícios para a Saúde</h2>
        <p className="text-white/70 mb-6">
          Conquiste benefícios mantendo hábitos saudáveis de sono
        </p>

        {/* Progresso Geral */}
        <div className="mb-8 p-6 bg-gradient-to-r from-primary-500/20 to-green-500/20 rounded-xl border border-primary-500/30">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-semibold">Seu Progresso</h3>
            <span className="text-2xl font-bold gradient-text">
              {achievedCount}/{achievedBenefits.length}
            </span>
          </div>
          <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary-500 to-green-500 transition-all duration-500 rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="text-sm text-white/50 mt-2">
            {progressPercentage}% dos benefícios conquistados
          </p>
        </div>

        {/* Lista de Benefícios */}
        <div className="space-y-4">
          {achievedBenefits.map((benefit) => (
            <div
              key={benefit.id}
              className={`p-5 rounded-xl border transition-all ${
                benefit.achieved
                  ? 'bg-green-500/10 border-green-500/30 shadow-lg'
                  : 'bg-white/5 border-white/10'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl flex-shrink-0">
                  {benefit.achieved ? (
                    <div className="relative">
                      <span>{benefit.icon}</span>
                      <span className="absolute -top-1 -right-1 text-xl">✓</span>
                    </div>
                  ) : (
                    <span className="opacity-50">{benefit.icon}</span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-lg">{benefit.title}</h3>
                    {benefit.achieved && (
                      <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                        Conquistado
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-white/70 mb-2">{benefit.description}</p>
                  {!benefit.achieved && (
                    <p className="text-xs text-white/50 italic">
                      📌 {getConditionText(benefit.condition)}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Motivação */}
        <div className="mt-8 p-6 bg-primary-500/10 border border-primary-500/30 rounded-xl text-center">
          <div className="text-5xl mb-3">🌟</div>
          {achievedCount === achievedBenefits.length ? (
            <>
              <h3 className="text-xl font-bold mb-2">Parabéns!</h3>
              <p className="text-white/70">
                Você conquistou todos os benefícios! Continue mantendo seus excelentes
                hábitos de sono para uma vida mais saudável.
              </p>
            </>
          ) : achievedCount > 0 ? (
            <>
              <h3 className="text-xl font-bold mb-2">Você está no Caminho Certo!</h3>
              <p className="text-white/70">
                Continue assim para conquistar mais benefícios para sua saúde e bem-estar.
              </p>
            </>
          ) : (
            <>
              <h3 className="text-xl font-bold mb-2">Comece Sua Jornada!</h3>
              <p className="text-white/70">
                Monitore seu sono regularmente para começar a conquistar benefícios
                incríveis para sua saúde.
              </p>
            </>
          )}
        </div>

        {/* Informações */}
        <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
          <h3 className="font-semibold mb-2">ℹ️ Como Funciona</h3>
          <p className="text-sm text-white/70">
            Os benefícios são conquistados automaticamente quando você mantém bons hábitos
            de sono. Continue monitorando suas noites e atingindo suas metas para
            desbloquear todos os benefícios!
          </p>
        </div>
      </div>
    </div>
  );
};

function checkBenefitCondition(
  condition: string,
  sleepHistory: any[],
  userProfile: any
): boolean {
  if (sleepHistory.length === 0) return false;

  switch (condition) {
    case 'sleep_goal_met': {
      // Meta atingida nos últimos 3 dias
      const recent = sleepHistory.slice(0, 3);
      return recent.every((s) => (s.duration || 0) >= userProfile.sleepGoal * 60);
    }

    case 'consistent_sleep': {
      // Sono regular nos últimos 5 dias
      if (sleepHistory.length < 5) return false;
      const recent = sleepHistory.slice(0, 5);
      const durations = recent.map((s) => s.duration || 0);
      const avg = durations.reduce((a, b) => a + b, 0) / durations.length;
      const variance = durations.reduce((acc, val) => acc + Math.pow(val - avg, 2), 0) / durations.length;
      return variance < 3600; // Menos de 1 hora de variação
    }

    case 'quality_above_70': {
      // Qualidade acima de 70% nas últimas 3 noites
      const recent = sleepHistory.slice(0, 3);
      return recent.every((s) => (s.quality || 0) >= 70);
    }

    case 'quality_above_80': {
      // Qualidade acima de 80% nas últimas 3 noites
      const recent = sleepHistory.slice(0, 3);
      return recent.every((s) => (s.quality || 0) >= 80);
    }

    case 'week_consistency': {
      // Consistência de uma semana
      if (sleepHistory.length < 7) return false;
      const week = sleepHistory.slice(0, 7);
      return week.every((s) => (s.duration || 0) >= userProfile.sleepGoal * 60 * 0.9);
    }

    case 'month_consistency': {
      // Consistência de um mês
      if (sleepHistory.length < 30) return false;
      const month = sleepHistory.slice(0, 30);
      const goodNights = month.filter((s) => (s.duration || 0) >= userProfile.sleepGoal * 60 * 0.9);
      return goodNights.length >= 25; // 25 de 30 dias
    }

    default:
      return false;
  }
}

function getConditionText(condition: string): string {
  switch (condition) {
    case 'sleep_goal_met':
      return 'Atinja sua meta de sono por 3 noites consecutivas';
    case 'consistent_sleep':
      return 'Mantenha sono regular por 5 dias consecutivos';
    case 'quality_above_70':
      return 'Alcance qualidade de sono acima de 70% por 3 noites';
    case 'quality_above_80':
      return 'Alcance qualidade de sono acima de 80% por 3 noites';
    case 'week_consistency':
      return 'Complete uma semana de sono adequado';
    case 'month_consistency':
      return 'Durma bem em 25 dos últimos 30 dias';
    default:
      return 'Continue monitorando seu sono';
  }
}
