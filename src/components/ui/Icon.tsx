import {
  Activity,
  AlertCircle,
  AlertTriangle,
  BadgeInfo,
  BarChart3,
  Bell,
  Brain,
  Bug,
  Calendar,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  DollarSign,
  Edit3,
  EllipsisVertical,
  Eye,
  EyeOff,
  Filter,
  FlaskConical,
  LayoutDashboard,
  Lightbulb,
  Lock,
  LucideIcon,
  MoreHorizontal,
  Palette,
  PieChart,
  PiggyBank,
  Plus,
  Receipt,
  RefreshCw,
  Repeat,
  Search,
  Settings,
  SunMoon,
  Target,
  Trash2,
  TrendingDown,
  TrendingUp,
  Trophy,
  Type,
  Upload,
  Wallet,
  XCircle,
  Zap,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: any;
  strokeWidth?: number;
}

export type IconName =
  // Navigation
  | "layout-dashboard"
  | "credit-card"
  | "brain"
  | "piggy-bank"
  // Actions
  | "plus"
  | "search"
  | "filter"
  | "edit"
  | "trash"
  | "more"
  | "settings"
  // Status
  | "check-circle"
  | "alert-circle"
  | "alert-triangle"
  | "x-circle"
  | "clock"
  // Financial
  | "receipt"
  | "dollar-sign"
  | "wallet"
  | "trending-up"
  | "trending-down"
  | "calendar"
  // UI
  | "chevron-right"
  | "chevron-left"
  | "eye"
  | "eye-off"
  | "bell"
  // Analytics
  | "pie-chart"
  | "lightbulb"
  | "activity"
  | "zap"
  // Other icons
  | "repeat"
  | "bar-chart-3"
  | "target"
  | "ellipsis"
  | "bug"
  | "flask"
  | "lock"
  | "palette"
  | "refresh-cw"
  | "type"
  | "upload"
  | "trophy"
  | "info"
  | "file-text"
  | "sun-moon";

const iconMap: Record<IconName, LucideIcon> = {
  // Navigation
  "layout-dashboard": LayoutDashboard,
  "credit-card": CreditCard,
  brain: Brain,
  "piggy-bank": PiggyBank,
  // Actions
  plus: Plus,
  search: Search,
  filter: Filter,
  edit: Edit3,
  trash: Trash2,
  more: MoreHorizontal,
  settings: Settings,
  // Status
  "check-circle": CheckCircle,
  "alert-circle": AlertCircle,
  "alert-triangle": AlertTriangle,
  "x-circle": XCircle,
  clock: Clock,
  // Financial
  receipt: Receipt,
  "dollar-sign": DollarSign,
  wallet: Wallet,
  "trending-up": TrendingUp,
  "trending-down": TrendingDown,
  calendar: Calendar,
  // UI
  "chevron-right": ChevronRight,
  "chevron-left": ChevronLeft,
  eye: Eye,
  "eye-off": EyeOff,
  bell: Bell,
  // Analytics
  "pie-chart": PieChart,
  lightbulb: Lightbulb,
  activity: Activity,
  zap: Zap,
  // Other icons
  repeat: Repeat,
  "bar-chart-3": BarChart3,
  target: Target,
  ellipsis: EllipsisVertical,
  bug: Bug,
  flask: FlaskConical,
  lock: Lock,
  palette: Palette,
  "refresh-cw": RefreshCw,
  type: Type,
  upload: Upload,
  trophy: Trophy,
  info: BadgeInfo,
  "sun-moon": SunMoon,
  "file-text": Type, // Using Type icon for file-text
};

export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = "#000",
  style,
  strokeWidth = 2,
}) => {
  const [iconSize, setIconSize] = useState(size);
  const [iconStroke, setIconStroke] = useState(strokeWidth);
  const IconComponent = iconMap[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in iconMap`);
    return <AlertCircle size={size} color={color} style={style} />;
  }

  useEffect(() => {
    setIconSize(name === "sun-moon" ? 26 : size);
    setIconStroke(name === "sun-moon" ? 1.8 : strokeWidth);
  }, [name, size, strokeWidth]);

  return (
    <IconComponent
      size={iconSize}
      color={color}
      style={style}
      strokeWidth={iconStroke}
    />
  );
};
