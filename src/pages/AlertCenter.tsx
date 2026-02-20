import { motion } from "framer-motion";
import AlertCard from "@/components/AlertCard";
import EmptyState from "@/components/EmptyState";
import { mockAlerts } from "@/data/mockData";
import { Bell, Filter, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AlertCenter() {
  const alerts = mockAlerts;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">Alert Center</h2>
          <p className="text-sm text-muted-foreground">Real-time alerts, notifications, and incident management</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="w-3.5 h-3.5 mr-1.5" />Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-3.5 h-3.5 mr-1.5" />Export
          </Button>
        </div>
      </motion.div>

      <div className="flex gap-2">
        {["All", "Criminal", "Suspicious", "Traffic", "Crowd"].map((tab, i) => (
          <button key={tab} className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${i === 0 ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"}`}>
            {tab}
          </button>
        ))}
      </div>

      {alerts.length > 0 ? (
        <div className="space-y-3">
          {alerts.map((alert, i) => (
            <motion.div key={alert.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <AlertCard alert={alert} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-xl">
          <EmptyState icon={Bell} title="No alerts" description="Real-time alerts for criminal detection, suspicious activity, and crowd risks will appear here." />
        </div>
      )}
    </div>
  );
}
