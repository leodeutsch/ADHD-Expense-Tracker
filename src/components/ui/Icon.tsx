import {
  Activity,
  AlertCircle,
  AlertTriangle,
  BarChart3,
  Bell,
  Brain,
  Calendar,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  DollarSign,
  Edit3,
  Eye,
  EyeOff,
  Filter,
  LayoutDashboard,
  Lightbulb,
  LucideIcon,
  MoreHorizontal,
  PieChart,
  PiggyBank,
  Plus,
  Repeat,
  Search,
  Settings,
  Target,
  Trash2,
  TrendingUp,
  Wallet,
  XCircle,
  Zap,
} from "lucide-react-native";
import React from "react";

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: any;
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
  | "dollar-sign"
  | "wallet"
  | "trending-up"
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
  | "target";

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
  "dollar-sign": DollarSign,
  wallet: Wallet,
  "trending-up": TrendingUp,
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
};

export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = "#000",
  style,
}) => {
  const IconComponent = iconMap[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in iconMap`);
    return <AlertCircle size={size} color={color} style={style} />;
  }

  return <IconComponent size={size} color={color} style={style} />;
};

export default Icon;
