import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  variant?: "default" | "danger" | "warning" | "success";
}

const variantStyles = {
  default: "text-primary",
  danger: "text-destructive",
  warning: "text-warning",
  success: "text-success",
};

const iconBg = {
  default: "bg-primary/10",
  danger: "bg-destructive/10",
  warning: "bg-warning/10",
  success: "bg-success/10",
};

export default function StatCard({ label, value, icon: Icon, trend, trendUp, variant = "default" }: StatCardProps) {
  return (
    <div className="glass-panel rounded-xl p-4 hover:shadow-md transition-all duration-300">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{label}</p>
          <p className={cn("stat-value", variantStyles[variant])}>{value}</p>
          {trend && (
            <p className={cn("text-xs mt-1 font-mono", trendUp ? "text-success" : "text-destructive")}>
              {trendUp ? "↑" : "↓"} {trend}
            </p>
          )}
        </div>
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", iconBg[variant])}>
          <Icon className={cn("w-5 h-5", variantStyles[variant])} />
        </div>
      </div>
    </div>
  );
}
