"use client";

import { useState } from "react";
import { Plus, SlidersHorizontal } from "lucide-react";
import Card from "@/components/Card";
import AppointmentsList from "@/components/AppointmentsList";
import NewAppointmentModal from "@/components/NewAppointmentModal";
import { useAppointments } from "@/context/AppointmentsContext";

export default function CitasPage() {
  const { appointments } = useAppointments();
  const [modalOpen, setModalOpen] = useState(false);
  const [filter, setFilter] = useState("all");

  const filteredAppointments =
    filter === "all"
      ? appointments
      : appointments.filter((a) => a.status === filter);

  return (
    <>
      <div className="flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-gray-800 shadow-sm transition-colors hover:bg-gray-50"
        >
          <Plus className="h-4 w-4" />
          Nueva cita
        </button>
        <button
          type="button"
          onClick={() =>
            setFilter((prev) =>
              prev === "all"
                ? "confirmed"
                : prev === "confirmed"
                  ? "pending"
                  : "all"
            )
          }
          className="flex items-center gap-2 rounded-full bg-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-300"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filtros
          {filter !== "all" && (
            <span className="rounded-full bg-white px-2 py-0.5 text-xs">
              {filter}
            </span>
          )}
        </button>
      </div>

      <Card className="min-h-[500px] overflow-hidden">
        <AppointmentsList appointments={filteredAppointments} />
      </Card>

      <NewAppointmentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
