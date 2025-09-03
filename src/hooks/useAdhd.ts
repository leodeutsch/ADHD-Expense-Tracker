import * as Notifications from "expo-notifications";
import { useEffect } from "react";

export const useNotifications = () => {
  useEffect(() => {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: false,
      }),
    });
  }, []);

  const scheduleSpendingReminder = async (amount: number) => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "💰 Lembrete",
        body: `Você gastou R$ ${amount.toFixed(2)} hoje. Que tal revisar?`,
        sound: "default",
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 3600,
      }, // 1 hora depois
    });
  };

  return { scheduleSpendingReminder };
};
