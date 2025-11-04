import dbConnect from "@/lib/db";
import Printer from "@/app/models/Printer";
import axios from "axios";
import * as cheerio from "cheerio";

/**
 * API route que obtiene información de una impresora por IP
 * Ejemplo: /api/printers/10.18.89.27
 */
export default async function handler(req, res) {
  const { ip } = req.query;

  // Validamos que exista la IP
  if (!ip) {
    return res.status(400).json({ error: "Debe especificar la IP de la impresora." });
  }

  try {
    // Conectamos a MongoDB
    await dbConnect();

    // URL del panel web de la impresora (modificá si tu modelo usa otra ruta)
    const url = `http://${ip}`;

    // Intentamos acceder a la página principal de la impresora
    const { data: html } = await axios.get(url, { timeout: 5000 });

    // Cargamos el HTML con Cheerio para extraer info
    const $ = cheerio.load(html);

    // 📊 Ejemplo de extracción (ajustá según el HTML real de la impresora)
    const model = $("title").text() || "Desconocido";
    const toner = $("td:contains('Toner')").next().text() || "N/A";
    const pagesPrinted = parseInt($("td:contains('Pages')").next().text()) || 0;
    const status = html.includes("Online") ? "Online" : "Offline";

    // Guardamos o actualizamos en la base de datos
    const printerData = await Printer.findOneAndUpdate(
      { ip },
      { model, toner, pagesPrinted, status },
      { upsert: true, new: true }
    );

    res.status(200).json(printerData);
  } catch (error) {
    console.error("Error al obtener datos de la impresora:", error.message);
    res.status(500).json({
      error: "No se pudo conectar con la impresora o extraer los datos.",
      details: error.message,
    });
  }
}
