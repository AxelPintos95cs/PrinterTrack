import mongoose from "mongoose";

const PrinterSchema = new mongoose.Schema({
  ip: { type: String, required: true, unique: true },
  model: String,
  toner: String,
  pagesPrinted: Number,
  status: String,
});

export default mongoose.models.Printer || mongoose.model("Printer", PrinterSchema);
