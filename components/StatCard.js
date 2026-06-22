import { CalendarDays } from "lucide-react";
import Card from "@/components/Card";
import { formatNumber } from "@/lib/data";

export default function StatCard({ icon: Icon = CalendarDays, label, value, subtitle }) {
  return (
    <Card className="flex flex-col gap-3 p-6">
      <div className="flex items-center gap-2 text-gray-500">
        <Icon className="h-5 w-5" />
        <span className="text-sm font-medium">{label}</span>
      </div>
      <p className="text-3xl font-bold text-gray-900">{formatNumber(value)}</p>
      {subtitle && (
        <p className="text-sm text-gray-500">{subtitle}</p>
      )}
    </Card>
  );
}
