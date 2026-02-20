import { motion } from "framer-motion";
import { Shield, Lock, Bell } from "lucide-react";
import { useState } from "react";

const defaultSections = [
  {
    title: "Security & Access Control",
    icon: Shield,
    items: [
      { label: "Role-Based Access (RBAC)", desc: "Admin, Operator, Viewer roles", key: "rbac" },
      { label: "Encrypted Storage", desc: "AES-256 for facial data & evidence", key: "encrypted" },
      { label: "Audit Logging", desc: "Track all system access and actions", key: "audit" },
      { label: "Two-Factor Authentication", desc: "SMS/Email 2FA for admin accounts", key: "2fa" },
    ],
  },
  {
    title: "Privacy Controls",
    icon: Lock,
    items: [
      { label: "Public Face Blurring", desc: "Auto-blur faces in public view mode", key: "faceblur" },
      { label: "Data Retention Policy", desc: "Auto-delete after 90 days", key: "retention" },
      { label: "Consent Compliance", desc: "GDPR/PDPA compliant processing", key: "consent" },
    ],
  },
  {
    title: "Notification Settings",
    icon: Bell,
    items: [
      { label: "SMS Alerts", desc: "Send critical alerts via SMS", key: "sms" },
      { label: "Email Notifications", desc: "Daily digest & instant alerts", key: "email" },
      { label: "Push Notifications", desc: "Browser push for live alerts", key: "push" },
    ],
  },
];

export default function SettingsPage() {
  const [settings, setSettings] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xl font-bold text-foreground">System Settings</h2>
        <p className="text-sm text-muted-foreground">Security, privacy, and platform configuration</p>
      </motion.div>

      {defaultSections.map((section, si) => (
        <motion.div key={section.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: si * 0.1 }} className="glass-panel rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <section.icon className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">{section.title}</h3>
          </div>
          <div className="space-y-3">
            {section.items.map((item) => {
              const enabled = !!settings[item.key];
              return (
                <div key={item.key} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="text-sm text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => toggle(item.key)}
                    className={`w-10 h-5 rounded-full transition-colors relative ${enabled ? "bg-primary" : "bg-border"}`}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 rounded-full transition-transform ${enabled ? "bg-primary-foreground left-5" : "bg-muted-foreground left-0.5"}`} />
                  </button>
                </div>
              );
            })}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
