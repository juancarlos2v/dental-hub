"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { dashboard } from "@/lib/data";
import Card from "@/components/Card";

export default function DashboardChart() {
  return (
    <Card className="p-6">
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={dashboard.chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: "#6B7280" }}
            axisLine={{ stroke: "#E5E7EB" }}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "#6B7280" }}
            axisLine={{ stroke: "#E5E7EB" }}
            tickFormatter={(value) => value.toLocaleString("es-PE")}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "none",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
            formatter={(value) => value.toLocaleString("es-PE")}
          />
          <Legend
            wrapperStyle={{ fontSize: "13px", paddingTop: "12px" }}
          />
          <Line
            type="monotone"
            dataKey="attended"
            name="Atendidos"
            stroke="#2B6CB0"
            strokeWidth={2}
            dot={{ fill: "#2B6CB0", r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="cancelled"
            name="Cancelados / Ausentes"
            stroke="#63B3ED"
            strokeWidth={2}
            dot={{ fill: "#63B3ED", r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
