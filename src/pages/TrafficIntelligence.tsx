import { motion } from "framer-motion";
import { Car, TrendingUp, Clock } from "lucide-react";
import StatCard from "@/components/StatCard";
import EmptyState from "@/components/EmptyState";
import { mockTrafficData } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from "recharts";

export default function TrafficIntelligence() {
  const trafficData = mockTrafficData;

  const vehicleTotals = trafficData.reduce(
    (acc, d) => ({
      cars: acc.cars + d.cars, bikes: acc.bikes + d.bikes, buses: acc.buses + d.buses,
      trucks: acc.trucks + d.trucks, autos: acc.autos + d.autos,
    }),
    { cars: 0, bikes: 0, buses: 0, trucks: 0, autos: 0 }
  );

  const pieData = [
    { name: "Cars", value: vehicleTotals.cars, color: "hsl(220, 80%, 50%)" },
    { name: "Bikes", value: vehicleTotals.bikes, color: "hsl(152, 60%, 42%)" },
    { name: "Buses", value: vehicleTotals.buses, color: "hsl(38, 92%, 50%)" },
    { name: "Trucks", value: vehicleTotals.trucks, color: "hsl(0, 72%, 51%)" },
    { name: "Autos", value: vehicleTotals.autos, color: "hsl(270, 60%, 55%)" },
  ];

  const totalVehicles = Object.values(vehicleTotals).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xl font-bold text-foreground">Traffic Intelligence</h2>
        <p className="text-sm text-muted-foreground">Vehicle detection, counting, and classification analytics</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Vehicles Today" value={totalVehicles > 0 ? totalVehicles.toLocaleString() : "0"} icon={Car} />
        <StatCard label="Peak Hour" value="—" icon={Clock} variant="warning" />
        <StatCard label="Avg Speed" value="—" icon={TrendingUp} variant="success" />
        <StatCard label="Congestion Zones" value="0" icon={Car} variant="danger" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="lg:col-span-2 glass-panel rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Hourly Vehicle Count</h3>
          {trafficData.length > 0 ? (
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 90%)" />
                <XAxis dataKey="hour" tick={{ fontSize: 10, fill: "hsl(220, 10%, 45%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(220, 10%, 45%)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "white", border: "1px solid hsl(220, 14%, 90%)", borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="cars" name="Cars" fill="hsl(220, 80%, 50%)" radius={[2, 2, 0, 0]} />
                <Bar dataKey="bikes" name="Bikes" fill="hsl(152, 60%, 42%)" radius={[2, 2, 0, 0]} />
                <Bar dataKey="buses" name="Buses" fill="hsl(38, 92%, 50%)" radius={[2, 2, 0, 0]} />
                <Bar dataKey="trucks" name="Trucks" fill="hsl(0, 72%, 51%)" radius={[2, 2, 0, 0]} />
                <Bar dataKey="autos" name="Autos" fill="hsl(270, 60%, 55%)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState icon={Car} title="No traffic data" description="Vehicle detection data will appear once cameras are processing." />
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Vehicle Distribution</h3>
          {totalVehicles > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "white", border: "1px solid hsl(220, 14%, 90%)", borderRadius: 8, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {pieData.map((d) => (
                  <div key={d.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />
                      <span className="text-muted-foreground">{d.name}</span>
                    </div>
                    <span className="font-mono text-foreground">{d.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <EmptyState icon={Car} title="No vehicle data" description="Classification breakdown will show once data is available." />
          )}
        </motion.div>
      </div>
    </div>
  );
}
