import {
  Wrench,
  RefreshCw,
  Bike,
  Flag,
  HardHat,
  Users,
  Truck,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Wrench,
  RefreshCw,
  Bike,
  Flag,
  HardHat,
  Users,
  Truck,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] ?? Wrench;
  return <Icon className={className} />;
}
