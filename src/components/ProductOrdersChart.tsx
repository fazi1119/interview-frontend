import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts";
import { useQuery } from "@tanstack/react-query";

const API_BASE = (import.meta as any).env?.VITE_API_URL || "http://localhost:3000";

export function ProductOrdersChart() {
  const { data = [] } = useQuery({
    queryKey: ["product-orders"],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/dashboard/product-orders`);
      if (!res.ok) throw new Error("Failed to load product orders");
      return res.json();
    },
  });

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Products Ordered by Units (cm)</h3>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="month" 
            tick={{ fontSize: 10, fill: "#6b7280" }}
            tickLine={{ stroke: "#e5e7eb" }}
            axisLine={{ stroke: "#e5e7eb" }}
          />
          <YAxis 
            domain={[0, 1700]}
            ticks={[0, 425, 850, 1275, 1700]}
            tick={{ fontSize: 10, fill: "#6b7280" }}
            tickLine={{ stroke: "#e5e7eb" }}
            axisLine={{ stroke: "#e5e7eb" }}
          />
          <Legend 
            wrapperStyle={{ paddingTop: "15px", fontSize: "11px" }}
            iconType="circle"
          />
          {/* Exact stacked colors */}
          <Bar dataKey="Axolot Biologie" stackId="a" fill="#059669" radius={[0, 0, 0, 0]} />
          <Bar dataKey="Mission Biomed" stackId="a" fill="#5B82F3" radius={[0, 0, 0, 0]} />
          <Bar dataKey="Imbed" stackId="a" fill="#94A3B8" radius={[0, 0, 0, 0]} />
          <Bar dataKey="Amino Tech" stackId="a" fill="#8B7CF6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}