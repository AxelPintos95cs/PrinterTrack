"use client";

import { useState } from "react";
import axios from "axios";

export default function PrintersPage() {
  const [ip, setIp] = useState("10.18.89.27");
  const [loading, setLoading] = useState(false);
  const [printer, setPrinter] = useState<any>(null);
  const [error, setError] = useState("");

  const fetchPrinterData = async () => {
    setLoading(true);
    setError("");
    setPrinter(null);

    try {
      const res = await axios.get(`/api/printers/${ip}`);
      setPrinter(res.data);
    } catch (err: any) {
      setError("No se pudo obtener la información de la impresora.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">
        <h1 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
          🖨️ IP de la impresora
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            placeholder="IP de la impresora"
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            onClick={fetchPrinterData}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Cargando..." : "Consultar"}
          </button>
        </div>

        {error && (
          <p className="text-red-600 text-center mb-3">{error}</p>
        )}

        {printer && (
          <div className="bg-gray-50 border rounded-lg p-4 space-y-2">
            <p><strong>IP:</strong> {printer.ip}</p>
            <p><strong>Estado:</strong> {printer.status}</p>
            {printer.model && <p><strong>Modelo:</strong> {printer.model}</p>}
            {printer.toner && <p><strong>Tóner:</strong> {printer.toner}</p>}
            {printer.pagesPrinted !== undefined && (
              <p><strong>Páginas impresas:</strong> {printer.pagesPrinted}</p>
            )}
            {printer.lastUpdate && (
              <p>
                <strong>Última actualización:</strong>{" "}
                {new Date(printer.lastUpdate).toLocaleString()}
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
