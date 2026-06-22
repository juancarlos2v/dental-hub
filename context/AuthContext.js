"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { findUser } from "@/lib/data";

const AuthContext = createContext(null);

const STORAGE_KEY = "dental-hub-user";
const REMEMBER_KEY = "dental-hub-remember";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setLoading(false);
  }, []);

  const login = (documentType, documentNumber, password, remember) => {
    const found = findUser(documentType, documentNumber, password);
    if (!found) return { success: false, error: "Credenciales incorrectas" };

    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));

    if (remember) {
      localStorage.setItem(
        REMEMBER_KEY,
        JSON.stringify({ documentType, documentNumber })
      );
    } else {
      localStorage.removeItem(REMEMBER_KEY);
    }

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const getRememberedDocument = () => {
    const stored = localStorage.getItem(REMEMBER_KEY);
    if (!stored) return null;
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, logout, getRememberedDocument }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
