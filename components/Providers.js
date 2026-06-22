"use client";

import { AuthProvider } from "@/context/AuthContext";
import { AppointmentsProvider } from "@/context/AppointmentsContext";

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <AppointmentsProvider>{children}</AppointmentsProvider>
    </AuthProvider>
  );
}
