"use client";

import { STATUS_LABELS } from "@/lib/data";

function formatDate(dateStr) {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("es-PE", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function AppointmentsList({ appointments }) {
  if (appointments.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-gray-400">
        No hay citas registradas
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-gray-100 text-gray-500">
            <th className="px-6 py-4 font-medium">Paciente</th>
            <th className="px-6 py-4 font-medium">DNI</th>
            <th className="px-6 py-4 font-medium">Especialidad</th>
            <th className="px-6 py-4 font-medium">Fecha</th>
            <th className="px-6 py-4 font-medium">Hora</th>
            <th className="px-6 py-4 font-medium">Estado</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appointment) => {
            const status = STATUS_LABELS[appointment.status] || STATUS_LABELS.pending;
            return (
              <tr
                key={appointment.id}
                className="border-b border-gray-50 transition-colors hover:bg-gray-50"
              >
                <td className="px-6 py-4 font-medium text-gray-900">
                  {appointment.firstName} {appointment.lastName}
                </td>
                <td className="px-6 py-4 text-gray-600">{appointment.dni}</td>
                <td className="px-6 py-4 text-gray-600">
                  {appointment.specialty}
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {formatDate(appointment.date)}
                </td>
                <td className="px-6 py-4 text-gray-600">{appointment.time}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${status.className}`}
                  >
                    {status.label}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
