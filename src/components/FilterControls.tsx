import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter } from "lucide-react";

export function FilterControls() {
  return (
    <div className="flex items-center gap-3">
      <Select defaultValue="all-time">
        <SelectTrigger className="w-[160px] bg-white border-gray-200">
          <SelectValue placeholder="Date range" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all-time">Date: All Time</SelectItem>
          <SelectItem value="last-30">Date: Last 30 days</SelectItem>
          <SelectItem value="last-90">Date: Last 90 days</SelectItem>
          <SelectItem value="last-year">Date: Last Year</SelectItem>
        </SelectContent>
      </Select>
      
      <Button variant="outline" className="bg-white border-gray-200">
        <Filter className="h-4 w-4 mr-2" />
        Filter by
      </Button>
    </div>
  );
}