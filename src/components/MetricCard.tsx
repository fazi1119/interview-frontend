import { cn } from "@/lib/utils";

interface MetricCardProps {
  value: number;
  label: string;
  className?: string;
}

export function MetricCard({ value, label, className }: MetricCardProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-lg shadow-sm h-full",
        className
      )}
    >
      <div className="flex-shrink-0">
        <div
          className="w-16 h-16 rounded-full border-4 flex items-center justify-center bg-white"
          style={{ borderColor: "#059669" }}
        >
          <span className="text-2xl font-bold" style={{ color: "#059669" }}>
            {value}
          </span>
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-700 whitespace-nowrap">
          {label}
        </p>
      </div>
    </div>
  );
}