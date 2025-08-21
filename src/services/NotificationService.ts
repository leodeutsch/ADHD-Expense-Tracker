import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Subscription } from '../types';

// Configuração das notificações (amigável para ADHD)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false, // Som suave para não assustar
    shouldSetBadge: true,
    shouldShowBanner: true,
  }),
});

export interface NotificationSettings {
  enabled: boolean;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  reminderDaysBefore: number[];
  quietHours: {
    start: string; // "22:00"
    end: string;   // "08:00"
  };
}

const DEFAULT_SETTINGS: NotificationSettings = {
  enabled: true,
  soundEnabled: false, // Desabilitado por padrão para ADHD
  vibrationEnabled: true,
  reminderDaysBefore: [7, 3, 1], // 1 semana, 3 dias, 1 dia antes
  quietHours: {
    start: "22:00",
    end: "08:00"
  }
};

class NotificationService {
  private static instance: NotificationService;
  private settings: NotificationSettings = DEFAULT_SETTINGS;

  static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  async initialize(): Promise<void> {
    try {
      await this.loadSettings();
      await this.requestPermissions();
    } catch (error) {
      console.error('Error initializing notifications:', error);
    }
  }

  async requestPermissions(): Promise<boolean> {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    
    let finalStatus = existingStatus;
    
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    return finalStatus === 'granted';
  }

  async loadSettings(): Promise<void> {
    try {
      const stored = await AsyncStorage.getItem('@notification_settings');
      if (stored) {
        this.settings = { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
      }
    } catch (error) {
      console.error('Error loading notification settings:', error);
    }
  }

  async updateSettings(newSettings: Partial<NotificationSettings>): Promise<void> {
    try {
      this.settings = { ...this.settings, ...newSettings };
      await AsyncStorage.setItem('@notification_settings', JSON.stringify(this.settings));
    } catch (error) {
      console.error('Error saving notification settings:', error);
    }
  }

  getSettings(): NotificationSettings {
    return this.settings;
  }

  private isQuietHours(): boolean {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTime = currentHour * 60 + currentMinute;

    const [startHour, startMinute] = this.settings.quietHours.start.split(':').map(Number);
    const [endHour, endMinute] = this.settings.quietHours.end.split(':').map(Number);
    
    const startTime = startHour * 60 + startMinute;
    const endTime = endHour * 60 + endMinute;

    if (startTime > endTime) {
      // Atravessa meia-noite (ex: 22:00 às 08:00)
      return currentTime >= startTime || currentTime <= endTime;
    } else {
      // Mesmo dia (ex: 13:00 às 17:00)
      return currentTime >= startTime && currentTime <= endTime;
    }
  }

  private getOptimalNotificationTime(targetDate: Date): Date {
    const notificationDate = new Date(targetDate);
    
    // Se está em horário de silêncio, agenda para depois
    if (this.isQuietHours()) {
      const [endHour, endMinute] = this.settings.quietHours.end.split(':').map(Number);
      notificationDate.setHours(endHour, endMinute, 0, 0);
    } else {
      // Agenda para horário mais suave (10:00 AM por padrão)
      notificationDate.setHours(10, 0, 0, 0);
    }

    return notificationDate;
  }

  async scheduleSubscriptionReminders(subscription: Subscription): Promise<string[]> {
    if (!this.settings.enabled || !subscription.isReminderEnabled) {
      return [];
    }

    const scheduledIds: string[] = [];
    const nextChargeDate = new Date(subscription.nextChargeDate);

    for (const daysBefore of this.settings.reminderDaysBefore) {
      try {
        const reminderDate = new Date(nextChargeDate);
        reminderDate.setDate(reminderDate.getDate() - daysBefore);

        // Não agenda notificações para o passado
        if (reminderDate <= new Date()) {
          continue;
        }

        const optimalTime = this.getOptimalNotificationTime(reminderDate);
        
        const notificationId = await Notifications.scheduleNotificationAsync({
          content: {
            title: this.getNotificationTitle(subscription, daysBefore),
            body: this.getNotificationBody(subscription, daysBefore),
            sound: this.settings.soundEnabled ? 'default' : undefined,
            data: {
              subscriptionId: subscription.id,
              type: 'subscription_reminder',
              daysBefore,
            },
            categoryIdentifier: 'subscription_reminder',
          },
          trigger: {
            date: optimalTime,
          },
        });

        scheduledIds.push(notificationId);
      } catch (error) {
        console.error(`Error scheduling notification for ${daysBefore} days before:`, error);
      }
    }

    // Salva os IDs das notificações agendadas
    await this.saveScheduledNotifications(subscription.id, scheduledIds);
    
    return scheduledIds;
  }

  private getNotificationTitle(subscription: Subscription, daysBefore: number): string {
    if (daysBefore === 0) {
      return "🔔 Cobrança hoje!";
    } else if (daysBefore === 1) {
      return "⏰ Cobrança amanhã";
    } else {
      return `📅 Cobrança em ${daysBefore} dias`;
    }
  }

  private getNotificationBody(subscription: Subscription, daysBefore: number): string {
    const amount = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: subscription.currency || 'BRL',
    }).format(subscription.price);

    if (daysBefore === 0) {
      return `${subscription.name} será cobrado hoje (${amount}). Verifique sua conta! 💳`;
    } else if (daysBefore === 1) {
      return `${subscription.name} será cobrado amanhã (${amount}). Que tal revisar? 🤔`;
    } else {
      return `${subscription.name} será cobrado em ${daysBefore} dias (${amount}). Lembrete gentil 😊`;
    }
  }

  async cancelSubscriptionReminders(subscriptionId: string): Promise<void> {
    try {
      const scheduledIds = await this.getScheduledNotifications(subscriptionId);
      
      if (scheduledIds.length > 0) {
        await Notifications.cancelScheduledNotificationAsync(...scheduledIds);
        await this.removeScheduledNotifications(subscriptionId);
      }
    } catch (error) {
      console.error('Error canceling subscription reminders:', error);
    }
  }

  async rescheduleSubscriptionReminders(subscription: Subscription): Promise<void> {
    await this.cancelSubscriptionReminders(subscription.id);
    await this.scheduleSubscriptionReminders(subscription);
  }

  private async saveScheduledNotifications(subscriptionId: string, notificationIds: string[]): Promise<void> {
    try {
      const key = `@scheduled_notifications_${subscriptionId}`;
      await AsyncStorage.setItem(key, JSON.stringify(notificationIds));
    } catch (error) {
      console.error('Error saving scheduled notifications:', error);
    }
  }

  private async getScheduledNotifications(subscriptionId: string): Promise<string[]> {
    try {
      const key = `@scheduled_notifications_${subscriptionId}`;
      const stored = await AsyncStorage.getItem(key);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error getting scheduled notifications:', error);
      return [];
    }
  }

  private async removeScheduledNotifications(subscriptionId: string): Promise<void> {
    try {
      const key = `@scheduled_notifications_${subscriptionId}`;
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing scheduled notifications:', error);
    }
  }

  async cancelAllNotifications(): Promise<void> {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
      
      // Limpa todos os registros de notificações agendadas
      const keys = await AsyncStorage.getAllKeys();
      const notificationKeys = keys.filter(key => key.startsWith('@scheduled_notifications_'));
      await AsyncStorage.multiRemove(notificationKeys);
    } catch (error) {
      console.error('Error canceling all notifications:', error);
    }
  }

  async getScheduledNotificationsCount(): Promise<number> {
    try {
      const scheduled = await Notifications.getAllScheduledNotificationsAsync();
      return scheduled.length;
    } catch (error) {
      console.error('Error getting scheduled notifications count:', error);
      return 0;
    }
  }

  // Método para teste - agenda notificação imediata
  async scheduleTestNotification(): Promise<void> {
    if (!this.settings.enabled) return;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "🧪 Teste de Notificação",
        body: "Sistema de notificações funcionando perfeitamente! 🎉",
        sound: this.settings.soundEnabled ? 'default' : undefined,
      },
      trigger: {
        seconds: 2,
      },
    });
  }
}

export const notificationService = NotificationService.getInstance();