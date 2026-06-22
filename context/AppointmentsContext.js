"use client";

import { createContext, useContext, useEffect, useState } from "react";
import initialAppointments from "@/data/appointments.json";

const AppointmentsContext = createContext(null);
const STORAGE_KEY = "dental-hub-appointments";

export function AppointmentsProvider({ children }) {
  const [appointments, setAppointments] = useState(initialAppointments);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setAppointments(JSON.parse(stored));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  }, [appointments]);

  const addAppointment = (appointment) => {
    const newAppointment = {
      ...appointment,
      id: Date.now(),
      status: "pending",
      time: "09:00",
      doctorId: 1,
    };
    setAppointments((prev) => [newAppointment, ...prev]);
    return newAppointment;
  };

  return (
    <AppointmentsContext.Provider value={{ appointments, addAppointment }}>
      {children}
    </AppointmentsContext.Provider>
  );
}

export function useAppointments() {
  const context = useContext(AppointmentsContext);
  if (!context) {
    throw new Error("useAppointments must be used within AppointmentsProvider");
  }
  return context;
}
