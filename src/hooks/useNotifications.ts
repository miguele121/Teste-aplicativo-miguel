import { useEffect } from 'react';
import { useSleep } from '../contexts/SleepContext';

export const useNotifications = () => {
  const { userProfile } = useSleep();

  useEffect(() => {
    if (!userProfile.reminderEnabled) return;

    // Solicitar permissão para notificações
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    // Configurar lembrete diário
    const checkReminder = () => {
      const now = new Date();
      const [hours, minutes] = userProfile.bedtimeReminder.split(':').map(Number);
      const reminderTime = new Date();
      reminderTime.setHours(hours, minutes, 0, 0);

      // Se passou do horário, configurar para amanhã
      if (now > reminderTime) {
        reminderTime.setDate(reminderTime.getDate() + 1);
      }

      const timeUntilReminder = reminderTime.getTime() - now.getTime();

      return setTimeout(() => {
        sendNotification();
        // Reagendar para o próximo dia
        checkReminder();
      }, timeUntilReminder);
    };

    const timerId = checkReminder();

    return () => {
      clearTimeout(timerId);
    };
  }, [userProfile.bedtimeReminder, userProfile.reminderEnabled]);

  const sendNotification = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      const messages = [
        {
          title: '🌙 Hora de Dormir!',
          body: 'Um sono de qualidade é essencial para sua saúde e bem-estar. Prepare-se para uma noite revigorante!',
        },
        {
          title: '😴 Momento de Relaxar',
          body: 'Desligue os dispositivos e prepare seu ambiente para um sono reparador.',
        },
        {
          title: '✨ Seu Corpo Agradece',
          body: 'Dormir bem melhora sua memória, humor e saúde geral. Vamos começar sua rotina de sono?',
        },
        {
          title: '🌟 Durma Bem, Viva Melhor',
          body: 'O sono adequado fortalece seu sistema imunológico e aumenta sua produtividade.',
        },
      ];

      const randomMessage = messages[Math.floor(Math.random() * messages.length)];

      new Notification(randomMessage.title, {
        body: randomMessage.body,
        icon: '/sleep-icon.png',
        badge: '/sleep-badge.png',
        tag: 'bedtime-reminder',
        requireInteraction: true,
      });
    }
  };

  const requestPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }
    return false;
  };

  const sendTestNotification = () => {
    sendNotification();
  };

  return {
    requestPermission,
    sendTestNotification,
  };
};
