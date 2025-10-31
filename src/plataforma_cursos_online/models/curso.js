import mongoose from "mongoose";

const cursoSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descripcion: { type: String, required: true },
  student_ids: [{ type: mongoose.Schema.Types.ObjectId, ref: "estudiantes" }]
});

export const Curso = mongoose.model("cursos", cursoSchema);
