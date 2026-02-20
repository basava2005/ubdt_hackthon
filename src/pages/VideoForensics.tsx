import { motion } from "framer-motion";
import { Upload, Wand2, ZoomIn, Sun, Eraser, FileVideo, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/StatCard";

const enhancements = [
  { label: "Super Resolution", desc: "Upscale low-res footage to HD", icon: ZoomIn },
  { label: "Deblurring", desc: "Remove motion & lens blur", icon: Wand2 },
  { label: "Brightness Correction", desc: "Enhance dark / night footage", icon: Sun },
  { label: "Noise Removal", desc: "Clean grain & compression artifacts", icon: Eraser },
];

export default function VideoForensics() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xl font-bold text-foreground">CCTV Video Forensics & Enhancement</h2>
        <p className="text-sm text-muted-foreground">AI-powered footage enhancement for investigation and evidence</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Videos Enhanced" value="0" icon={FileVideo} />
        <StatCard label="Faces Extracted" value="0" icon={ZoomIn} />
        <StatCard label="Resolution Boost" value="—" icon={Wand2} variant="success" />
        <StatCard label="Avg Enhancement" value="—" icon={Download} variant="default" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-panel rounded-xl p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Upload Footage for Enhancement</h3>
          <div className="border-2 border-dashed border-border rounded-xl p-10 text-center hover:border-primary/40 transition-colors cursor-pointer mb-6">
            <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-3" />
            <p className="text-sm text-foreground mb-1">Drop CCTV footage here</p>
            <p className="text-xs text-muted-foreground">MP4, AVI, MKV, JPG, PNG</p>
          </div>

          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Enhancement Pipeline</h4>
          <div className="space-y-2">
            {enhancements.map((e) => (
              <label key={e.label} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-input text-primary focus:ring-primary/30" />
                <e.icon className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <p className="text-sm text-foreground">{e.label}</p>
                  <p className="text-xs text-muted-foreground">{e.desc}</p>
                </div>
              </label>
            ))}
          </div>

          <Button className="w-full mt-4">
            <Wand2 className="w-4 h-4 mr-2" />
            Process & Enhance
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel rounded-xl p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Enhancement Preview</h3>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <p className="text-[10px] uppercase text-muted-foreground font-mono mb-2 text-center">ORIGINAL</p>
              <div className="aspect-video rounded-lg bg-muted flex items-center justify-center">
                <span className="text-xs text-muted-foreground font-mono">No footage</span>
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase text-primary font-mono mb-2 text-center">ENHANCED</p>
              <div className="aspect-video rounded-lg bg-muted border border-primary/20 flex items-center justify-center">
                <span className="text-xs text-muted-foreground font-mono">No footage</span>
              </div>
            </div>
          </div>

          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Extracted Faces</h4>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-lg bg-muted border border-border flex items-center justify-center">
                <span className="text-[10px] text-muted-foreground font-mono">—</span>
              </div>
            ))}
          </div>

          <Button variant="outline" className="w-full mt-4">
            <Download className="w-4 h-4 mr-2" />
            Download Enhanced Footage
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
