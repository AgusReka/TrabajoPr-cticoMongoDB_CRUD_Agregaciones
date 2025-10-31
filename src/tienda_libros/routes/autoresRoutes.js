import express from "express";
import { Autor } from "../models/autor.js";
import { Libro } from "../models/libro.js";
import { getCantidadLibrosAutor, getPromedioPaginasAutor } from "../services/autoresService.js";

const autoresRoutes = express.Router();

autoresRoutes.get("/", async (req, res) => {
  try {
    const autores = await Autor.find();
    res.status(200).json(autores);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al obtener los autores: ${error.message}` });
  }
});

autoresRoutes.post("/", async (req, res) => {
  try {
    const autor = await Autor.create(req.body); // Valida automáticamente
    res.status(201).json(autor);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: "Error al guardar el autor" });
  }
});

autoresRoutes.put("/:autorID", async (req, res) => {
  const { autorID } = req.params;
  const datosActualizados = req.body;
  try {
    const autorActualizado = await Autor.findByIdAndUpdate(
      autorID,
      datosActualizados,
      { new: true } // devuelve el documento actualizado
    );
    if (!autorActualizado) {
      return res.status(404).json({ message: "Autor no encontrado" });
    }
    res.status(200).json(autorActualizado);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al actualizar el autor: ${error.message}` });
  }
});
autoresRoutes.delete("/:autorID", async (req, res) => {
  const { autorID } = req.params;
  try {
    const librosEliminados = await Libro.deleteMany({ autor: autorID });

    const autorEliminado = await Autor.findByIdAndDelete(autorID);
    if (!autorEliminado) {
      return res.status(404).json({ message: "Autor no encontrado" });
    }

    res.status(200).json(autorEliminado);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al eliminar el autor: ${error.message}` });
  }
});
autoresRoutes.get("/cantidad-libros", async (req, res) => {
  try {
    res.status(200).json(await getCantidadLibrosAutor());
  } catch (error) {
    res
      .status(500)
      .json({
        message: `Error al traer la cantidad de libros: ${error.message}`,
      });
  }
});

autoresRoutes.get("/promedio-paginas", async (req, res) => {
  try {
    res.status(200).json(await getPromedioPaginasAutor());
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al traer el promedio: ${error.message}` });
  }
});
export default autoresRoutes;
