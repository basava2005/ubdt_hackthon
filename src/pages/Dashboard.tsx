import { motion } from "framer-motion";
import { Camera, Eye, AlertTriangle, Users, Car, ShieldAlert, Activity, Cpu } from "lucide-react";
import StatCard from "@/components/StatCard";
import CameraFeedCard from "@/components/CameraFeedCard";
import AlertCard from "@/components/AlertCard";
import EmptyState from "@/components/EmptyState";
import LiveStreamViewer from "@/components/LiveStreamViewer";
import { mockAlerts, mockCameras } from "@/data/mockData";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useState } from "react";

const fadeIn = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

export default function Dashboard() {
  const [activityData] = useState<{ time: string; detections: number; alerts: number }[]>([]);
  const [selectedCamera, setSelectedCamera] = useState<typeof mockCameras[0] | null>(null);
  const cameras = mockCameras;
  const alerts = mockAlerts;

  return (
    <div className="space-y-6">
      <motion.div {...fadeIn}>
        <h2 className="text-xl font-bold text-foreground">Command Center</h2>
        <p className="text-sm text-muted-foreground">Real-time surveillance overview • {new Date().toLocaleDateString()}</p>
      </motion.div>

      <motion.div {...fadeIn} transition={{ delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Active Cameras" value="0" icon={Camera} variant="success" />
        <StatCard label="AI Detections Today" value="0" icon={Eye} variant="default" />
        <StatCard label="Active Alerts" value="0" icon={AlertTriangle} variant="danger" />
        <StatCard label="People Tracked" value="0" icon={Users} variant="warning" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="lg:col-span-2 glass-panel rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Detection Activity — 24h</h3>
          {activityData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="detectionGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(220, 80%, 50%)" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="hsl(220, 80%, 50%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="alertGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(0, 72%, 51%)" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="hsl(0, 72%, 51%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 90%)" />
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: "hsl(220, 10%, 45%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(220, 10%, 45%)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "white", border: "1px solid hsl(220, 14%, 90%)", borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="detections" stroke="hsl(220, 80%, 50%)" fill="url(#detectionGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="alerts" stroke="hsl(0, 72%, 51%)" fill="url(#alertGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState icon={Activity} title="No activity data" description="Detection activity will appear here once cameras are connected." />
          )}
        </motion.div>

        <motion.div {...fadeIn} transition={{ delay: 0.25 }} className="glass-panel rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-foreground">System Status</h3>
          {[
            { label: "AI Engine", status: "Awaiting", icon: Cpu, ok: false },
            { label: "Face Recognition", status: "Offline", icon: ShieldAlert, ok: false },
            { label: "Traffic Module", status: "Offline", icon: Car, ok: false },
            { label: "Alert System", status: "Offline", icon: AlertTriangle, ok: false },
            { label: "Analytics", status: "Offline", icon: Activity, ok: false },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-1.5">
              <div className="flex items-center gap-2">
                <item.icon className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-foreground">{item.label}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                <span className="text-[10px] font-mono text-muted-foreground">{item.status}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div {...fadeIn} transition={{ delay: 0.3 }}>
        <h3 className="text-sm font-semibold text-foreground mb-3">Live Camera Feeds</h3>
        {cameras.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {cameras.map((cam) => (
              <div key={cam.id} onClick={() => setSelectedCamera(cam)} className="cursor-pointer">
                <CameraFeedCard {...cam} />
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-panel rounded-xl">
            <EmptyState icon={Camera} title="No cameras configured" description="Add cameras to start monitoring live feeds." />
          </div>
        )}
      </motion.div>

      <motion.div {...fadeIn} transition={{ delay: 0.4 }}>
        <h3 className="text-sm font-semibold text-foreground mb-3">Recent Alerts</h3>
        {alerts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {alerts.slice(0, 4).map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        ) : (
          <div className="glass-panel rounded-xl">
            <EmptyState icon={AlertTriangle} title="No alerts" description="Alerts will appear here when incidents are detected." />
          </div>
        )}
      </motion.div>

      {selectedCamera && (
        <LiveStreamViewer
          cameraId={selectedCamera.id}
          cameraName={selectedCamera.id}
          location={selectedCamera.location}
          status={selectedCamera.status}
          onClose={() => setSelectedCamera(null)}
        />
      )}
    </div>
  );
}
