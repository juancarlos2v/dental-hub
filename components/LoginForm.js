"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import ToothLogo from "@/components/Logo";

const DOCUMENT_TYPES = ["DNI", "CE", "Pasaporte"];

export default function LoginForm() {
  const router = useRouter();
  const { login, getRememberedDocument } = useAuth();
  const [documentType, setDocumentType] = useState("DNI");
  const [documentNumber, setDocumentNumber] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const remembered = getRememberedDocument();
    if (remembered) {
      setDocumentType(remembered.documentType);
      setDocumentNumber(remembered.documentNumber);
      setRemember(true);
    }
  }, [getRememberedDocument]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = login(documentType, documentNumber, password, remember);
    if (result.success) {
      router.push("/dashboard");
    } else {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl">
      <div className="bg-gray-100 px-8 pb-6 pt-8">
        <div className="mb-6 flex items-center gap-3">
          <ToothLogo className="h-10 w-10 text-[#2B6CB0]" />
          <span className="text-base font-medium text-gray-700">
            Clínica Dental del Sur
          </span>
        </div>
        <h1 className="text-xl font-semibold text-gray-800">Iniciar sesión</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 px-8 py-8">
        <div className="grid grid-cols-5 gap-3">
          <div className="col-span-2">
            <label
              htmlFor="documentType"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Documento
            </label>
            <select
              id="documentType"
              value={documentType}
              onChange={(e) => setDocumentType(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#2B6CB0] focus:ring-1 focus:ring-[#2B6CB0]"
            >
              {DOCUMENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          <div className="col-span-3">
            <label
              htmlFor="documentNumber"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Número
            </label>
            <input
              id="documentNumber"
              type="text"
              value={documentNumber}
              onChange={(e) => setDocumentNumber(e.target.value)}
              placeholder="12345678"
              required
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-[#2B6CB0] focus:ring-1 focus:ring-[#2B6CB0]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Contraseña
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingresar contraseña"
            required
            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-[#2B6CB0] focus:ring-1 focus:ring-[#2B6CB0]"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            id="remember"
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-[#2B6CB0] focus:ring-[#2B6CB0]"
          />
          <label htmlFor="remember" className="text-sm text-gray-600">
            Recordar mi número de documento
          </label>
        </div>

        <div className="text-center">
          <button
            type="button"
            className="text-sm font-medium text-[#2B6CB0] hover:underline"
          >
            Recuperar contraseña
          </button>
        </div>

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-center text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#3D7A8C] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#346878] disabled:opacity-60"
        >
          {loading ? "Ingresando..." : "Ingresar"}
        </button>

        {/*<p className="text-center text-xs text-gray-400">
          Demo: DNI 12345678 / contraseña 123456
        </p>
        */}
      </form>
    </div>
  );
}
