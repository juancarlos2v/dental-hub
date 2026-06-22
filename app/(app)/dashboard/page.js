"use client";

import { Users } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Card from "@/components/Card";
import StatCard from "@/components/StatCard";
import DashboardChart from "@/components/DashboardChart";
import { dashboard } from "@/lib/data";

export default function DashboardPage() {
  const { user } = useAuth();
  const { stats, recentActivity } = dashboard;

  return (
    <>
      <h1 className="text-2xl font-semibold text-gray-800 md:text-3xl">
        Bienvenido {user?.firstName}
      </h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <StatCard
              label="Citas"
              value={stats.appointments.total}
              subtitle={`${stats.appointments.confirmedPercent}% Confirmadas`}
            />
            <StatCard
              icon={Users}
              label="Pacientes"
              value={stats.patients.total}
              subtitle={`+${stats.patients.newThisMonth} este mes`}
            />
          </div>

          <DashboardChart />

          <Card className="h-32" />
        </div>

        <Card className="flex flex-col p-6 lg:min-h-[500px]">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">
            Actividad reciente
          </h2>
          <ul className="flex-1 space-y-4">
            {recentActivity.map((item) => (
              <li key={item.id} className="border-b border-gray-50 pb-4 last:border-0">
                <p className="text-sm text-gray-700">{item.text}</p>
                <p className="mt-1 text-xs text-gray-400">{item.time}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
