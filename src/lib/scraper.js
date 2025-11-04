import axios from "axios";
import * as cheerio from "cheerio";

export async function getPrinterInfo(ip) {
  try {
    const res = await axios.get(`http://${ip}`, { timeout: 5000 });
    const $ = cheerio.load(res.data);

    // ejemplo: extraer info del HTML (dependerá del modelo de impresora)
    const model = $("td:contains('Model')").next().text().trim();
    const toner = $("td:contains('Toner')").next().text().trim();
    const pages = parseInt($("td:contains('Total Pages')").next().text().trim(), 10);

    return {
      ip,
      model,
      toner,
      pagesPrinted: pages,
      status: "Online",
    };
  } catch (error) {
    return { ip, status: "Offline" };
  }
}
