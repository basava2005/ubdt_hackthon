import { motion } from "framer-motion";
import { UserSearch, Upload, Search, ShieldAlert, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/StatCard";
import EmptyState from "@/components/EmptyState";
import { mockCriminals } from "@/data/mockData";
import { cn } from "@/lib/utils";

const priorityBadge = {
  critical: "bg-destructive/10 text-destructive",
  high: "bg-warning/10 text-warning",
  medium: "bg-primary/10 text-primary",
  low: "bg-muted text-muted-foreground",
};

const statusBadge = {
  active: "bg-destructive/10 text-destructive",
  monitoring: "bg-warning/10 text-warning",
  inactive: "bg-muted text-muted-foreground",
};

export default function CriminalRecognition() {
  const criminals = mockCriminals;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xl font-bold text-foreground">Criminal Face Recognition</h2>
        <p className="text-sm text-muted-foreground">AI-powered facial recognition and suspect tracking</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Registered Suspects" value="0" icon={UserSearch} />
        <StatCard label="Matches Today" value="0" icon={ShieldAlert} variant="danger" />
        <StatCard label="Active Monitoring" value="0" icon={Eye} variant="warning" />
        <StatCard label="Accuracy Rate" value="—" icon={Search} variant="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-panel rounded-xl p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Register New Suspect</h3>
          <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/40 transition-colors cursor-pointer">
            <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground mb-1">Upload criminal photograph</p>
            <p className="text-xs text-muted-foreground">JPG, PNG up to 10MB</p>
          </div>
          <div className="mt-4 space-y-3">
            <input placeholder="Full Name" className="w-full bg-background border border-input rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            <input placeholder="Case ID" className="w-full bg-background border border-input rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            <select className="w-full bg-background border border-input rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
              <option>Priority Level</option>
              <option>Critical</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
            <Button className="w-full">
              <ShieldAlert className="w-4 h-4 mr-2" />
              Register & Encode Face
            </Button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 glass-panel rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">Suspect Database</h3>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input placeholder="Search suspects..." className="bg-background border border-input rounded-lg pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-48" />
            </div>
          </div>

          {criminals.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left text-[10px] uppercase tracking-wider text-muted-foreground font-medium py-2 px-3">ID</th>
                    <th className="text-left text-[10px] uppercase tracking-wider text-muted-foreground font-medium py-2 px-3">Name</th>
                    <th className="text-left text-[10px] uppercase tracking-wider text-muted-foreground font-medium py-2 px-3">Case</th>
                    <th className="text-left text-[10px] uppercase tracking-wider text-muted-foreground font-medium py-2 px-3">Priority</th>
                    <th className="text-left text-[10px] uppercase tracking-wider text-muted-foreground font-medium py-2 px-3">Status</th>
                    <th className="text-left text-[10px] uppercase tracking-wider text-muted-foreground font-medium py-2 px-3">Last Seen</th>
                    <th className="text-left text-[10px] uppercase tracking-wider text-muted-foreground font-medium py-2 px-3">Location</th>
                  </tr>
                </thead>
                <tbody>
                  {criminals.map((c) => (
                    <tr key={c.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors cursor-pointer">
                      <td className="py-2.5 px-3 text-xs font-mono text-primary">{c.id}</td>
                      <td className="py-2.5 px-3 text-xs text-foreground font-medium">{c.name}</td>
                      <td className="py-2.5 px-3 text-xs font-mono text-muted-foreground">{c.caseId}</td>
                      <td className="py-2.5 px-3">
                        <span className={cn("text-[10px] font-mono px-2 py-0.5 rounded-full uppercase", priorityBadge[c.priority])}>{c.priority}</span>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className={cn("text-[10px] font-mono px-2 py-0.5 rounded-full uppercase", statusBadge[c.status])}>{c.status}</span>
                      </td>
                      <td className="py-2.5 px-3 text-xs text-muted-foreground">{c.lastSeen}</td>
                      <td className="py-2.5 px-3 text-xs text-muted-foreground">{c.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState icon={UserSearch} title="No suspects registered" description="Register criminal suspects to start AI-powered facial recognition tracking." />
          )}
        </motion.div>
      </div>
    </div>
  );
}
