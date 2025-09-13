import { MetricCard } from "@/components/MetricCard";
import { FilterControls } from "@/components/FilterControls";
import { BenefitsChart } from "@/components/BenefitsChart";
import { ProductAnalysisChart } from "@/components/ProductAnalysisChart";
import { ProductOrdersChart } from "@/components/ProductOrdersChart";
import { useQuery } from "@tanstack/react-query";

const API_BASE = (import.meta as any).env?.VITE_API_URL || "http://localhost:3000";

const Index = () => {
  const { data: metrics = [] } = useQuery({
    queryKey: ["metrics"],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/dashboard/metrics`);
      if (!res.ok) throw new Error("Failed to load metrics");
      return res.json();
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <FilterControls />
      </div>

      {/* Main Content - 3 Column Layout */}
      <div className="space-y-6">
        {/* Top Row */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left - Metrics Cards (narrow column) */}
          <div className="col-span-2 h-[320px] grid grid-rows-4 gap-2">
            {metrics.map((metric: any, index: number) => (
              <MetricCard
                key={index}
                value={metric.value}
                label={metric.label}
                className="h-full"
              />
            ))}
          </div>

          {/* Center - Benefits Chart */}
          <div className="col-span-6">
            <BenefitsChart />
          </div>

          {/* Right - Product Analysis */}
          <div className="col-span-4">
            <ProductAnalysisChart />
          </div>
        </div>

        {/* Bottom Row - Full Width Chart */}
        <div className="w-full">
          <ProductOrdersChart />
        </div>
      </div>
    </div>
  );
};

export default Index;
