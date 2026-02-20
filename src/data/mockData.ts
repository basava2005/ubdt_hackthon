import { AlertItem } from "@/components/AlertCard";

export const mockAlerts: AlertItem[] = [];

export const mockCameras: {
  id: string;
  location: string;
  status: "online" | "offline" | "alert";
  detections: number;
}[] = [];

export const mockCriminals: {
  id: string;
  name: string;
  caseId: string;
  priority: "critical" | "high" | "medium" | "low";
  status: "active" | "monitoring" | "inactive";
  lastSeen: string;
  location: string;
}[] = [];

export const mockTrafficData: {
  hour: string;
  cars: number;
  bikes: number;
  buses: number;
  trucks: number;
  autos: number;
}[] = [];

export const mockCrowdData: {
  zone: string;
  count: number;
  density: "low" | "medium" | "high" | "critical";
  risk: "safe" | "warning" | "danger";
}[] = [];
