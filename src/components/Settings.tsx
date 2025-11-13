import React, { useState } from 'react';
import { useSleep } from '../contexts/SleepContext';
import { useNotifications } from '../hooks/useNotifications';
import { sleepRecommendations } from '../utils/soundLibrary';

export const Settings: React.FC = () => {
  const { userProfile, updateUserProfile } = useSleep();
  const { requestPermission, sendTestNotification } = useNotifications();
  const [showRecommendations, setShowRecommendations] = useState(false);

  const handleToggleReminder = async () => {
    if (!userProfile.reminderEnabled) {
      const granted = await requestPermission();
      if (granted) {
        updateUserProfile({ reminderEnabled: true });
      } else {
        alert('Permissão de notificação negada. Por favor, habilite nas configurações do navegador.');
      }
    } else {
      updateUserProfile({ reminderEnabled: false });
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-card">
        <h2 className="text-2xl font-bold mb-2 gradient-text">⚙️ Configurações</h2>
        <p className="text-white/70 mb-6">
          Personalize sua experiência de sono
        </p>

        {/* Perfil do Usuário */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2">Nome</label>
            <input
              type="text"
              value={userProfile.name}
              onChange={(e) => updateUserProfile({ name: e.target.value })}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Idade</label>
            <input
              type="number"
              value={userProfile.age}
              onChange={(e) => updateUserProfile({ age: Number(e.target.value) })}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Meta de Sono (horas por noite)
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="6"
                max="10"
                step="0.5"
                value={userProfile.sleepGoal}
                onChange={(e) => updateUserProfile({ sleepGoal: Number(e.target.value) })}
                className="flex-1 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-lg font-bold">{userProfile.sleepGoal}h</span>
            </div>
          </div>
        </div>

        {/* Lembretes */}
        <div className="border-t border-white/10 pt-6">
          <h3 className="text-xl font-semibold mb-4">🔔 Lembretes Inteligentes</h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
              <div>
                <h4 className="font-medium">Lembrete de Hora de Dormir</h4>
                <p className="text-sm text-white/50">
                  Receba notificações motivacionais
                </p>
              </div>
              <button
                onClick={handleToggleReminder}
                className={`relative w-14 h-7 rounded-full transition-colors ${
                  userProfile.reminderEnabled ? 'bg-primary-500' : 'bg-white/20'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                    userProfile.reminderEnabled ? 'translate-x-7' : ''
                  }`}
                />
              </button>
            </div>

            {userProfile.reminderEnabled && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Horário do Lembrete
                </label>
                <input
                  type="time"
                  value={userProfile.bedtimeReminder}
                  onChange={(e) => updateUserProfile({ bedtimeReminder: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button
                  onClick={sendTestNotification}
                  className="mt-2 px-4 py-2 bg-primary-500/20 hover:bg-primary-500/30 rounded-lg text-sm transition-all w-full"
                >
                  Testar Notificação
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Recomendações */}
        <div className="border-t border-white/10 pt-6 mt-6">
          <button
            onClick={() => setShowRecommendations(!showRecommendations)}
            className="flex items-center justify-between w-full text-left"
          >
            <h3 className="text-xl font-semibold">💡 Dicas de Higiene do Sono</h3>
            <span className="text-2xl">{showRecommendations ? '▼' : '▶'}</span>
          </button>

          {showRecommendations && (
            <div className="mt-4 space-y-2">
              {sleepRecommendations.map((tip, index) => (
                <div
                  key={index}
                  className="p-3 bg-white/5 rounded-lg border border-white/10"
                >
                  <p className="text-sm">✓ {tip}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
