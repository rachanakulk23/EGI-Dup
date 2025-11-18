import {
  Activity,
  BarChart3,
  BrainCircuit,
  ChartLine,
  Layers,
  Megaphone,
  MessagesSquare,
  Palette,
  PieChart,
  Radar,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import type { IconKey } from "@/types/cms";
import type { LucideIcon } from "lucide-react";

export const iconMap: Record<IconKey, LucideIcon> = {
  radar: Radar,
  chartLine: ChartLine,
  users: Users,
  messagesSquare: MessagesSquare,
  sparkles: Sparkles,
  layers: Layers,
  barChart3: BarChart3,
  brainCircuit: BrainCircuit,
  activity: Activity,
  pieChart: PieChart,
  trendingUp: TrendingUp,
  megaphone: Megaphone,
  palette: Palette,
};

export function getIconByKey(key: IconKey) {
  return iconMap[key];
}
