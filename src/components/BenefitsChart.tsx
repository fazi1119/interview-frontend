import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts";
import { useQuery } from "@tanstack/react-query";

const API_BASE = (import.meta as any).env?.VITE_API_URL || "http://localhost:3000";

export function BenefitsChart() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["benefits"],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/dashboard/benefits`);
      if (!res.ok) throw new Error("Failed to load benefits data");
      return res.json();
    },
  });

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Benefits Verification</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="month" 
            tick={{ fontSize: 10, fill: "#6b7280" }}
            tickLine={{ stroke: "#e5e7eb" }}
            axisLine={{ stroke: "#e5e7eb" }}
          />
          <YAxis 
            tick={{ fontSize: 10, fill: "#6b7280" }}
            tickLine={{ stroke: "#e5e7eb" }}
            axisLine={{ stroke: "#e5e7eb" }}
          />
          <Legend 
            wrapperStyle={{ paddingTop: "15px", fontSize: "11px" }}
            iconType="circle"
          />
          {/* Exact series colors */}
          <Bar dataKey="Axolot" fill="#5B82F3" radius={[2, 2, 0, 0]} />
          <Bar dataKey="Position" fill="#8B7CF6" radius={[2, 2, 0, 0]} />
          <Bar dataKey="Microlyte" fill="#C4B5FD" radius={[2, 2, 0, 0]} />
          <Bar dataKey="Cobra" fill="#059669" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}