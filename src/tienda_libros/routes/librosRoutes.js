import express from "express";
import { Libro } from "../models/libro.js";
const librosRoutes = express.Router();

librosRoutes.get("/", async (req, res) => {
  try {
    const libros = await Libro.find().populate("autor", "nombre");
    res.status(200).json(libros);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al obtener los libros: ${error.message}` });
  }
});

librosRoutes.post("/", async (req, res) => {
  try {
    const libro = await Libro.create(req.body); // Valida automáticamente
    res.status(201).json(libro);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: "Error al guardar el libro" });
  }
});

librosRoutes.put("/:libroID/:paginas", async (req, res) => {
  const { libroID, paginas } = req.params;
  try {
    const libroActualizado = await Libro.findByIdAndUpdate(
      libroID,
      { paginas },
      { new: true } // devuelve el documento actualizado
    );
    if (!libroActualizado) {
      return res.status(404).json({ message: "Libro no encontrado" });
    }
    res.status(200).json(libroActualizado);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al actualizar el libro: ${error.message}` });
  }
});

librosRoutes.put("/:libroID", async (req, res) => {
  const { libroID } = req.params;
  const datosActualizados = req.body;
  try {
    const libroActualizado = await Libro.findByIdAndUpdate(
      libroID,
      datosActualizados,
      { new: true } // devuelve el documento actualizado
    );
    if (!libroActualizado) {
      return res.status(404).json({ message: "Libro no encontrado" });
    }
    res.status(200).json(libroActualizado);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al actualizar el libro: ${error.message}` });
  }
});
librosRoutes.delete("/:libroID", async (req, res) => {
  const { libroID } = req.params;
  try {
    const libroEliminado = await Libro.findByIdAndDelete(libroID);
    if (!libroEliminado) {
      return res.status(404).json({ message: "Libro no encontrado" });
    }
    res.status(200).json(libroEliminado);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al eliminar el libro: ${error.message}` });
  }
});
export default librosRoutes;
