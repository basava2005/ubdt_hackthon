import { cn } from "@/lib/utils";
import { MapPin } from "lucide-react";

interface CameraFeedCardProps {
  id: string;
  location: string;
  status: "online" | "offline" | "alert";
  detections?: number;
}

const statusColors = {
  online: "bg-success",
  offline: "bg-muted-foreground",
  alert: "bg-destructive animate-pulse",
};

export default function CameraFeedCard({ id, location, status, detections = 0 }: CameraFeedCardProps) {
  return (
    <div className={cn(
      "glass-panel rounded-xl overflow-hidden group hover:shadow-md transition-all duration-300",
      status === "alert" && "border-destructive/30"
    )}>
      <div className="camera-feed">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-muted-foreground text-xs font-mono">LIVE FEED — {id}</div>
        </div>
        {detections > 0 && (
          <div className="absolute bottom-2 left-2 bg-destructive/90 text-destructive-foreground text-[10px] font-mono px-2 py-0.5 rounded">
            {detections} DETECTION{detections > 1 ? "S" : ""}
          </div>
        )}
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between mb-1">
          <span className="font-mono text-xs text-muted-foreground">{id}</span>
          <div className="flex items-center gap-1.5">
            <span className={cn("w-2 h-2 rounded-full", statusColors[status])} />
            <span className="text-[10px] uppercase font-mono text-muted-foreground">{status}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-foreground">
          <MapPin className="w-3 h-3 text-primary" />
          {location}
        </div>
      </div>
    </div>
  );
}
