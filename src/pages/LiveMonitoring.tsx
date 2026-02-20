import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Grid3X3, LayoutGrid, Maximize2, Plus, Search, Signal } from "lucide-react";
import EmptyState from "@/components/EmptyState";
import LiveStreamViewer from "@/components/LiveStreamViewer";
import { cn } from "@/lib/utils";

interface CameraFeed {
  id: string;
  name: string;
  location: string;
  status: "online" | "offline" | "alert";
  streamUrl?: string;
}

const fadeIn = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

export default function LiveMonitoring() {
  const [cameras] = useState<CameraFeed[]>([]);
  const [selectedCamera, setSelectedCamera] = useState<CameraFeed | null>(null);
  const [gridLayout, setGridLayout] = useState<"2x2" | "3x3">("2x2");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCameras = cameras.filter(
    (cam) =>
      cam.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cam.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cam.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <motion.div {...fadeIn} className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">Live Monitoring</h2>
          <p className="text-sm text-muted-foreground">
            Real-time camera feeds • {cameras.filter((c) => c.status === "online").length} / {cameras.length} online
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search cameras..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 text-sm rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-64"
            />
          </div>
          <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
            <button
              onClick={() => setGridLayout("2x2")}
              className={cn(
                "p-2 rounded-md transition-colors",
                gridLayout === "2x2" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
              title="2x2 Grid"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setGridLayout("3x3")}
              className={cn(
                "p-2 rounded-md transition-colors",
                gridLayout === "3x3" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
              title="3x3 Grid"
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
            <Plus className="w-4 h-4" />
            Add Camera
          </button>
        </div>
      </motion.div>

      {/* Status Summary */}
      <motion.div {...fadeIn} transition={{ delay: 0.1 }} className="grid grid-cols-3 gap-4">
        {[
          { label: "Online Cameras", count: cameras.filter((c) => c.status === "online").length, color: "text-success" },
          { label: "Offline Cameras", count: cameras.filter((c) => c.status === "offline").length, color: "text-muted-foreground" },
          { label: "Alert Cameras", count: cameras.filter((c) => c.status === "alert").length, color: "text-destructive" },
        ].map((item) => (
          <div key={item.label} className="glass-panel rounded-xl p-4 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{item.label}</span>
            <span className={cn("text-2xl font-bold font-mono", item.color)}>{item.count}</span>
          </div>
        ))}
      </motion.div>

      {/* Camera Grid */}
      <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
        {filteredCameras.length > 0 ? (
          <div className={cn(
            "grid gap-4",
            gridLayout === "2x2" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          )}>
            {filteredCameras.map((cam) => (
              <div
                key={cam.id}
                onClick={() => setSelectedCamera(cam)}
                className={cn(
                  "glass-panel rounded-xl overflow-hidden cursor-pointer group hover:shadow-md transition-all duration-300",
                  cam.status === "alert" && "border-destructive/30"
                )}
              >
                <div className="camera-feed">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-muted-foreground/40 text-xs font-mono">
                      {cam.streamUrl ? "LIVE FEED" : "NO STREAM"} — {cam.id}
                    </div>
                  </div>
                  <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-card/80 backdrop-blur-sm px-2 py-1 rounded-md">
                    <span className={cn(
                      "w-2 h-2 rounded-full",
                      cam.status === "online" && "bg-success animate-pulse",
                      cam.status === "offline" && "bg-muted-foreground",
                      cam.status === "alert" && "bg-destructive animate-pulse"
                    )} />
                    <span className="text-[10px] font-mono uppercase text-foreground">{cam.status}</span>
                  </div>
                  <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-primary text-primary-foreground rounded-lg p-2">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                </div>
                <div className="p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-foreground">{cam.name}</span>
                    <Signal className="w-3.5 h-3.5 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground">{cam.location}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-panel rounded-xl">
            <EmptyState
              icon={Camera}
              title="No cameras configured"
              description="Add cameras with stream URLs to start live monitoring. Supports RTSP, HLS, and WebRTC streams."
            />
          </div>
        )}
      </motion.div>

      {/* Live Stream Viewer Modal */}
      {selectedCamera && (
        <LiveStreamViewer
          cameraId={selectedCamera.id}
          cameraName={selectedCamera.name}
          location={selectedCamera.location}
          streamUrl={selectedCamera.streamUrl}
          status={selectedCamera.status}
          onClose={() => setSelectedCamera(null)}
        />
      )}
    </div>
  );
}
