import { motion } from "framer-motion";
import { Upload, Video, Shield, Scan, FileVideo, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/StatCard";

export default function VideoAnalytics() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xl font-bold text-foreground">AI Image & Video Analyzer</h2>
        <p className="text-sm text-muted-foreground">Upload CCTV footage for AI-powered object detection and analysis</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Videos Analyzed" value="0" icon={Video} />
        <StatCard label="Objects Detected" value="0" icon={Scan} variant="default" />
        <StatCard label="Threats Found" value="0" icon={Shield} variant="danger" />
        <StatCard label="Avg Processing" value="—" icon={Wand2} variant="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-panel rounded-xl p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Upload Footage</h3>
          <div className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-primary/40 transition-colors cursor-pointer">
            <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
            <p className="text-sm text-foreground mb-1">Drop video or image files here</p>
            <p className="text-xs text-muted-foreground mb-4">MP4, AVI, MKV, JPG, PNG up to 500MB</p>
            <Button variant="outline">
              <FileVideo className="w-4 h-4 mr-2" />
              Select Files
            </Button>
          </div>

          <div className="mt-6 space-y-3">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Detection Options</h4>
            {["Humans & Faces", "Vehicles", "Weapons", "Suspicious Activity", "Accidents"].map((opt) => (
              <label key={opt} className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-input text-primary focus:ring-primary/30" />
                {opt}
              </label>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel rounded-xl p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Analysis Results</h3>
          <div className="camera-feed bg-muted mb-4">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Scan className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-xs text-muted-foreground font-mono">Upload footage to begin analysis</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Detection Summary</h4>
            {[
              { label: "Humans Detected", count: "—", color: "text-primary" },
              { label: "Vehicles", count: "—", color: "text-success" },
              { label: "Weapons", count: "—", color: "text-destructive" },
              { label: "Suspicious Activity", count: "—", color: "text-warning" },
              { label: "Risk Level", count: "—", color: "text-muted-foreground" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between py-1.5 border-b border-border/50">
                <span className="text-xs text-muted-foreground">{item.label}</span>
                <span className={`text-xs font-mono ${item.color}`}>{item.count}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
