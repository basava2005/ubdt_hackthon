import { cn } from "@/lib/utils";
import { AlertTriangle, UserSearch, Car, Users, Clock, MapPin } from "lucide-react";

export interface AlertItem {
  id: string;
  type: "criminal" | "suspicious" | "traffic" | "crowd";
  title: string;
  description: string;
  location: string;
  time: string;
  severity: "critical" | "high" | "medium" | "low";
  confidence?: number;
}

const typeIcons = {
  criminal: UserSearch,
  suspicious: AlertTriangle,
  traffic: Car,
  crowd: Users,
};

const severityStyles = {
  critical: "border-destructive/20 bg-destructive/5",
  high: "border-warning/20 bg-warning/5",
  medium: "border-primary/20 bg-primary/5",
  low: "border-border",
};

const severityBadge = {
  critical: "bg-destructive/10 text-destructive",
  high: "bg-warning/10 text-warning",
  medium: "bg-primary/10 text-primary",
  low: "bg-muted text-muted-foreground",
};

export default function AlertCard({ alert }: { alert: AlertItem }) {
  const Icon = typeIcons[alert.type];
  return (
    <div className={cn("glass-panel rounded-xl p-4 transition-all duration-300 hover:shadow-md", severityStyles[alert.severity])}>
      <div className="flex gap-3">
        <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center shrink-0", severityBadge[alert.severity])}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-sm font-semibold text-foreground truncate">{alert.title}</h4>
            <span className={cn("text-[10px] font-mono px-2 py-0.5 rounded-full uppercase", severityBadge[alert.severity])}>
              {alert.severity}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mb-2">{alert.description}</p>
          <div className="flex items-center gap-3 text-[10px] text-muted-foreground font-mono">
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{alert.location}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{alert.time}</span>
            {alert.confidence && <span className="text-primary">{alert.confidence}% match</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
