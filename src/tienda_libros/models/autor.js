import mongoose from "mongoose";
const autorSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  fechaDeNacimiento: { type: Date, required: true },
});
export const Autor = mongoose.model("autores", autorSchema);
