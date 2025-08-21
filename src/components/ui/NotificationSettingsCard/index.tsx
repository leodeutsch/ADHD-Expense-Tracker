import React, { useEffect, useState } from "react";
import { Alert, Switch, Text, TouchableOpacity, View } from "react-native";
import { useStyles } from "../../../hooks/useStyles";
import { useTheme } from "../../../hooks/useTheme";
import {
  notificationService,
  NotificationSettings,
} from "../../../services/NotificationService";
import { useSubscriptionStore } from "../../../store/subscriptionStore";
import { GlassCard } from "../GlassCard";
import { Icon } from "../Icon";
import { createStyles } from "./styles";

export const NotificationSettingsCard: React.FC = () => {
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const { notificationsEnabled, toggleNotifications, testNotification } =
    useSubscriptionStore();
  const [settings, setSettings] = useState<NotificationSettings>(
    notificationService.getSettings()
  );
  const [scheduledCount, setScheduledCount] = useState(0);

  useEffect(() => {
    loadScheduledCount();
  }, []);

  const loadScheduledCount = async () => {
    const count = await notificationService.getScheduledNotificationsCount();
    setScheduledCount(count);
  };

  const handleToggleNotifications = async (enabled: boolean) => {
    try {
      await toggleNotifications(enabled);
      await loadScheduledCount();
    } catch (error) {
      Alert.alert(
        "Erro",
        "Não foi possível alterar as configurações de notificação"
      );
    }
  };

  const handleToggleSound = async (enabled: boolean) => {
    try {
      await notificationService.updateSettings({ soundEnabled: enabled });
      setSettings((prev) => ({ ...prev, soundEnabled: enabled }));
    } catch (error) {
      Alert.alert("Erro", "Não foi possível alterar as configurações de som");
    }
  };

  const handleToggleVibration = async (enabled: boolean) => {
    try {
      await notificationService.updateSettings({ vibrationEnabled: enabled });
      setSettings((prev) => ({ ...prev, vibrationEnabled: enabled }));
    } catch (error) {
      Alert.alert(
        "Erro",
        "Não foi possível alterar as configurações de vibração"
      );
    }
  };

  const handleTestNotification = async () => {
    try {
      await testNotification();
      Alert.alert(
        "Teste Enviado! 🎉",
        "Uma notificação de teste será exibida em alguns segundos."
      );
    } catch (error) {
      Alert.alert("Erro", "Não foi possível enviar a notificação de teste");
    }
  };

  const SettingRow: React.FC<{
    title: string;
    subtitle?: string;
    icon: string;
    value: boolean;
    onToggle: (value: boolean) => void;
    disabled?: boolean;
  }> = ({ title, subtitle, icon, value, onToggle, disabled = false }) => (
    <View style={styles.settingRow}>
      <View style={styles.settingInfo}>
        <Icon
          name={icon as any}
          size={20}
          color={currentTheme.colors.primary}
        />
        <View style={styles.settingText}>
          <Text
            style={[
              styles.settingTitle,
              { color: currentTheme.colors.textPrimary },
            ]}
          >
            {title}
          </Text>
          {subtitle && (
            <Text
              style={[
                styles.settingSubtitle,
                { color: currentTheme.colors.textSecondary },
              ]}
            >
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        disabled={disabled}
        trackColor={{
          false: currentTheme.colors.gray4,
          true: currentTheme.colors.primary + "50",
        }}
        thumbColor={
          value ? currentTheme.colors.primary : currentTheme.colors.gray5
        }
      />
    </View>
  );

  return (
    <GlassCard style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleSection}>
          <Icon name="bell" size={20} color={currentTheme.colors.primary} />
          <Text
            style={[styles.title, { color: currentTheme.colors.textPrimary }]}
          >
            Notificações
          </Text>
        </View>
        <Text
          style={[
            styles.subtitle,
            { color: currentTheme.colors.textSecondary },
          ]}
        >
          {scheduledCount} notificações agendadas
        </Text>
      </View>

      <View style={styles.content}>
        <SettingRow
          title="Notificações Ativas"
          subtitle="Receber lembretes sobre assinaturas"
          icon="bell"
          value={notificationsEnabled}
          onToggle={handleToggleNotifications}
        />

        <SettingRow
          title="Som Suave"
          subtitle="Som discreto para ADHD (recomendado: desabilitado)"
          icon="activity"
          value={settings.soundEnabled}
          onToggle={handleToggleSound}
          disabled={!notificationsEnabled}
        />

        <SettingRow
          title="Vibração"
          subtitle="Feedback tátil gentil"
          icon="zap"
          value={settings.vibrationEnabled}
          onToggle={handleToggleVibration}
          disabled={!notificationsEnabled}
        />

        <View style={styles.divider} />

        <TouchableOpacity
          style={[
            styles.testButton,
            {
              backgroundColor: notificationsEnabled
                ? currentTheme.colors.primary + "15"
                : currentTheme.colors.gray3,
            },
          ]}
          onPress={handleTestNotification}
          disabled={!notificationsEnabled}
        >
          <Icon
            name="zap"
            size={16}
            color={
              notificationsEnabled
                ? currentTheme.colors.primary
                : currentTheme.colors.textTertiary
            }
          />
          <Text
            style={[
              styles.testButtonText,
              {
                color: notificationsEnabled
                  ? currentTheme.colors.primary
                  : currentTheme.colors.textTertiary,
              },
            ]}
          >
            Testar Notificação
          </Text>
        </TouchableOpacity>

        <Text
          style={[styles.helpText, { color: currentTheme.colors.textTertiary }]}
        >
          💡 Configurado especialmente para ADHD: notificações gentis, sem
          sobrecarga sensorial, com horários de silêncio automáticos.
        </Text>
      </View>
    </GlassCard>
  );
};
