import { motion } from "framer-motion";
import { AlertTriangle, Eye, Shield, Clock, Video } from "lucide-react";
import StatCard from "@/components/StatCard";
import EmptyState from "@/components/EmptyState";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface Activity {
  id: number;
  type: string;
  location: string;
  time: string;
  severity: "critical" | "high" | "medium" | "low";
  status: string;
}

const severityColor = {
  critical: "bg-destructive/10 text-destructive",
  high: "bg-warning/10 text-warning",
  medium: "bg-primary/10 text-primary",
  low: "bg-muted text-muted-foreground",
};

const statusColor: Record<string, string> = {
  Active: "text-destructive",
  Monitoring: "text-warning",
  Resolved: "text-success",
};

export default function SuspiciousActivity() {
  const [activities] = useState<Activity[]>([]);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xl font-bold text-foreground">Suspicious Activity Detection</h2>
        <p className="text-sm text-muted-foreground">AI-powered anomaly detection and early warning system</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Active Incidents" value="0" icon={AlertTriangle} variant="danger" />
        <StatCard label="Detected Today" value="0" icon={Eye} />
        <StatCard label="Prevented" value="0" icon={Shield} variant="success" />
        <StatCard label="Avg Response" value="—" icon={Clock} variant="warning" />
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-panel rounded-xl p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">Activity Log</h3>
        {activities.length > 0 ? (
          <div className="space-y-3">
            {activities.map((a) => (
              <div key={a.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", severityColor[a.severity])}>
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-semibold text-foreground">{a.type}</span>
                    <span className={cn("text-[10px] font-mono px-2 py-0.5 rounded-full uppercase", severityColor[a.severity])}>{a.severity}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{a.location}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className={cn("text-xs font-medium", statusColor[a.status] || "text-muted-foreground")}>{a.status}</p>
                  <p className="text-[10px] text-muted-foreground font-mono">{a.time}</p>
                </div>
                <button className="p-2 rounded-lg hover:bg-muted transition-colors shrink-0">
                  <Video className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState icon={AlertTriangle} title="No suspicious activity" description="AI-detected anomalies and incidents will appear here." />
        )}
      </motion.div>
    </div>
  );
}
