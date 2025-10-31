import mongoose from "mongoose";

const libroSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  paginas: { type: Number, required: true },
  categorias: [String],
  autor: { type: mongoose.Schema.Types.ObjectId, ref: "autores", required: true } // relación
});

export const Libro = mongoose.model("libros", libroSchema);
