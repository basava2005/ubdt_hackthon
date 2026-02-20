import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import AuthPage from "@/pages/AuthPage";
import Dashboard from "@/pages/Dashboard";
import LiveMonitoring from "@/pages/LiveMonitoring";
import CriminalRecognition from "@/pages/CriminalRecognition";
import VideoAnalytics from "@/pages/VideoAnalytics";
import TrafficIntelligence from "@/pages/TrafficIntelligence";
import SuspiciousActivity from "@/pages/SuspiciousActivity";
import CrowdMonitoring from "@/pages/CrowdMonitoring";
import VideoForensics from "@/pages/VideoForensics";
import AlertCenter from "@/pages/AlertCenter";
import SettingsPage from "@/pages/SettingsPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/live-monitoring" element={<LiveMonitoring />} />
            <Route path="/criminal-recognition" element={<CriminalRecognition />} />
            <Route path="/video-analytics" element={<VideoAnalytics />} />
            <Route path="/traffic" element={<TrafficIntelligence />} />
            <Route path="/suspicious-activity" element={<SuspiciousActivity />} />
            <Route path="/crowd-monitoring" element={<CrowdMonitoring />} />
            <Route path="/forensics" element={<VideoForensics />} />
            <Route path="/alerts" element={<AlertCenter />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
