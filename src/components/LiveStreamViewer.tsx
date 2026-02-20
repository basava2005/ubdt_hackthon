import { useState } from "react";
import { X, Maximize2, Minimize2, Volume2, VolumeX, Camera, Signal, Clock, Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface LiveStreamViewerProps {
  cameraId: string;
  cameraName: string;
  location: string;
  streamUrl?: string;
  status: "online" | "offline" | "alert";
  onClose: () => void;
}

export default function LiveStreamViewer({ cameraId, cameraName, location, streamUrl, status, onClose }: LiveStreamViewerProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center bg-foreground/60 backdrop-blur-sm",
        isFullscreen && "p-0"
      )}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className={cn(
          "bg-card rounded-2xl border border-border shadow-xl overflow-hidden flex flex-col",
          isFullscreen ? "w-full h-full rounded-none" : "w-[90vw] max-w-5xl max-h-[85vh]"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-muted/30">
          <div className="flex items-center gap-3">
            <Camera className="w-4 h-4 text-primary" />
            <div>
              <h3 className="text-sm font-semibold text-foreground">{cameraName}</h3>
              <p className="text-[11px] text-muted-foreground">{location} • {cameraId}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-muted">
              <span className={cn(
                "w-2 h-2 rounded-full",
                status === "online" && "bg-success animate-pulse",
                status === "offline" && "bg-muted-foreground",
                status === "alert" && "bg-destructive animate-pulse"
              )} />
              <span className="text-[10px] font-mono uppercase text-muted-foreground">{status}</span>
            </div>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-muted">
              <Signal className="w-3 h-3 text-muted-foreground" />
              <span className="text-[10px] font-mono text-muted-foreground">LIVE</span>
            </div>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-muted">
              <Clock className="w-3 h-3 text-muted-foreground" />
              <span className="text-[10px] font-mono text-muted-foreground">
                {new Date().toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>

        {/* Video Area */}
        <div className="flex-1 relative bg-muted min-h-[400px]">
          {streamUrl ? (
            <video
              src={streamUrl}
              className="w-full h-full object-contain"
              autoPlay
              muted={isMuted}
              loop
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <div className="w-16 h-16 rounded-full bg-muted-foreground/10 flex items-center justify-center">
                <Camera className="w-8 h-8 text-muted-foreground/40" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-muted-foreground">No stream available</p>
                <p className="text-xs text-muted-foreground/60 mt-1">Connect a camera stream URL to view live feed</p>
              </div>
              <div className="absolute top-3 left-3 bg-destructive/10 text-destructive text-[10px] font-mono px-2 py-1 rounded animate-pulse">
                ● AWAITING STREAM
              </div>
              <div className="absolute top-3 right-3 text-[10px] font-mono text-muted-foreground/50">
                {cameraId}
              </div>
              <div className="absolute bottom-3 left-3 text-[10px] font-mono text-muted-foreground/50">
                {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
              </div>
            </div>
          )}

          {/* Scan line overlay */}
          {status === "online" && streamUrl && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute w-full h-px bg-primary/20 animate-pulse" style={{ top: "30%" }} />
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-border bg-muted/30">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title={isPaused ? "Resume" : "Pause"}
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title="Refresh stream"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
