import { motion } from "framer-motion";
import { Users, AlertTriangle, TrendingUp, MapPin } from "lucide-react";
import StatCard from "@/components/StatCard";
import EmptyState from "@/components/EmptyState";
import { mockCrowdData } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const densityColor = {
  low: "bg-success/15 text-success",
  medium: "bg-primary/15 text-primary",
  high: "bg-warning/15 text-warning",
  critical: "bg-destructive/15 text-destructive",
};

const riskStyle = {
  safe: { bg: "bg-success/5", border: "border-success/20", text: "text-success" },
  warning: { bg: "bg-warning/5", border: "border-warning/20", text: "text-warning" },
  danger: { bg: "bg-destructive/5", border: "border-destructive/20", text: "text-destructive" },
};

export default function CrowdMonitoring() {
  const crowdData = mockCrowdData;
  const totalPeople = crowdData.reduce((acc, z) => acc + z.count, 0);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xl font-bold text-foreground">Crowd Monitoring & Density Analysis</h2>
        <p className="text-sm text-muted-foreground">Real-time crowd tracking, heatmaps, and stampede risk assessment</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="People Tracked" value={totalPeople > 0 ? totalPeople.toLocaleString() : "0"} icon={Users} />
        <StatCard label="High Density Zones" value="0" icon={AlertTriangle} variant="warning" />
        <StatCard label="Stampede Risk" value="0 zones" icon={TrendingUp} variant="danger" />
        <StatCard label="Monitored Areas" value="0" icon={MapPin} variant="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-panel rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Zone Population</h3>
          {crowdData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={crowdData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 90%)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10, fill: "hsl(220, 10%, 45%)" }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="zone" tick={{ fontSize: 10, fill: "hsl(220, 10%, 45%)" }} axisLine={false} tickLine={false} width={120} />
                <Tooltip contentStyle={{ background: "white", border: "1px solid hsl(220, 14%, 90%)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="count" name="People" fill="hsl(220, 80%, 50%)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState icon={Users} title="No zone data" description="Crowd density data will appear once monitoring zones are configured." />
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Zone Status</h3>
          {crowdData.length > 0 ? (
            crowdData.map((zone) => {
              const style = riskStyle[zone.risk];
              return (
                <div key={zone.zone} className={cn("glass-panel rounded-xl p-4 border", style.border, style.bg)}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-semibold text-foreground">{zone.zone}</h4>
                    <span className={cn("text-[10px] font-mono uppercase px-2 py-0.5 rounded-full", densityColor[zone.density])}>{zone.density} density</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-lg font-bold text-foreground">{zone.count.toLocaleString()}</span>
                    <span className={cn("text-xs font-medium uppercase", style.text)}>{zone.risk === "safe" ? "✓ Safe" : zone.risk === "warning" ? "⚠ Warning" : "⛔ Danger"}</span>
                  </div>
                  <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={cn("h-full rounded-full transition-all", zone.risk === "safe" ? "bg-success" : zone.risk === "warning" ? "bg-warning" : "bg-destructive")}
                      style={{ width: `${Math.min((zone.count / 1500) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="glass-panel rounded-xl">
              <EmptyState icon={MapPin} title="No zones configured" description="Add monitoring zones to track crowd density and risk levels." />
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
