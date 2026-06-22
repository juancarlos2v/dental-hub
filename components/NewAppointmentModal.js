"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { specialties } from "@/lib/data";
import { useAppointments } from "@/context/AppointmentsContext";

const EMPTY_FORM = {
  dni: "",
  firstName: "",
  lastName: "",
  age: "",
  specialty: "",
  date: "",
};

export default function NewAppointmentModal({ isOpen, onClose }) {
  const { addAppointment } = useAppointments();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.dni.trim()) newErrors.dni = "Requerido";
    if (!form.firstName.trim()) newErrors.firstName = "Requerido";
    if (!form.lastName.trim()) newErrors.lastName = "Requerido";
    if (!form.age || Number(form.age) <= 0) newErrors.age = "Edad inválida";
    if (!form.specialty) newErrors.specialty = "Requerido";
    if (!form.date) newErrors.date = "Requerido";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    addAppointment({
      dni: form.dni.trim(),
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      age: Number(form.age),
      specialty: form.specialty,
      date: form.date,
    });

    setForm(EMPTY_FORM);
    onClose();
  };

  const handleClose = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    onClose();
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-[#2B6CB0] focus:ring-1 focus:ring-[#2B6CB0]";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-2xl rounded-3xl bg-gray-100 p-8 shadow-2xl">
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-6 top-6 text-gray-400 hover:text-gray-600"
          aria-label="Cerrar"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Nueva Cita</h2>
          <p className="mt-1 text-sm text-gray-500">
            Ingrese los datos del paciente
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                DNI
              </label>
              <input
                type="text"
                value={form.dni}
                onChange={(e) => handleChange("dni", e.target.value)}
                className={inputClass}
                placeholder="12345678"
              />
              {errors.dni && (
                <p className="mt-1 text-xs text-red-500">{errors.dni}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Nombre
              </label>
              <input
                type="text"
                value={form.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                className={inputClass}
                placeholder="Nombre"
              />
              {errors.firstName && (
                <p className="mt-1 text-xs text-red-500">{errors.firstName}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Apellido
              </label>
              <input
                type="text"
                value={form.lastName}
                onChange={(e) => handleChange("lastName", e.target.value)}
                className={inputClass}
                placeholder="Apellido"
              />
              {errors.lastName && (
                <p className="mt-1 text-xs text-red-500">{errors.lastName}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Edad
              </label>
              <input
                type="number"
                value={form.age}
                onChange={(e) => handleChange("age", e.target.value)}
                className={inputClass}
                placeholder="Edad"
                min="1"
              />
              {errors.age && (
                <p className="mt-1 text-xs text-red-500">{errors.age}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Especialidad
              </label>
              <select
                value={form.specialty}
                onChange={(e) => handleChange("specialty", e.target.value)}
                className={inputClass}
              >
                <option value="">Seleccionar</option>
                {specialties.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
              {errors.specialty && (
                <p className="mt-1 text-xs text-red-500">{errors.specialty}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Fecha
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => handleChange("date", e.target.value)}
                className={inputClass}
              />
              {errors.date && (
                <p className="mt-1 text-xs text-red-500">{errors.date}</p>
              )}
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              type="submit"
              className="rounded-full bg-[#2B6CB0] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2C5282]"
            >
              + Agendar
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="rounded-full bg-[#A0AEC0] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#718096]"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
