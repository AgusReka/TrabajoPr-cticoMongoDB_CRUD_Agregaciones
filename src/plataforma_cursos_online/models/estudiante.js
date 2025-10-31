import mongoose from "mongoose";
const estudianteSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  email: { type: String, required: true },
  edad: { type: Number, required: true },
});
export const Estudiante = mongoose.model("estudiantes", estudianteSchema);
