import users from "@/data/users.json";
import appointments from "@/data/appointments.json";
import doctors from "@/data/doctors.json";
import specialties from "@/data/specialties.json";
import dashboard from "@/data/dashboard.json";

export { users, appointments, doctors, specialties, dashboard };

export function findUser(documentType, documentNumber, password) {
  return users.find(
    (user) =>
      user.documentType === documentType &&
      user.documentNumber === documentNumber &&
      user.password === password
  );
}

export function formatNumber(num) {
  return num.toLocaleString("es-PE");
}

export const STATUS_LABELS = {
  confirmed: { label: "Confirmada", className: "bg-emerald-100 text-emerald-700" },
  pending: { label: "Pendiente", className: "bg-amber-100 text-amber-700" },
  cancelled: { label: "Cancelada", className: "bg-red-100 text-red-700" },
  absent: { label: "Ausente", className: "bg-gray-100 text-gray-600" },
};
