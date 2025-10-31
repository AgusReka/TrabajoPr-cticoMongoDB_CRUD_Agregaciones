import express from "express";
import { Curso } from "../models/curso.js";
import { getCantidadEstudiantesCurso } from "../services/cursosService.js";
const cursosRoutes = express.Router();

cursosRoutes.get("/", async (req, res) => {
  try {
    const cursos = await Curso.find();
    res.status(200).json(cursos);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al obtener los cursos: ${error.message}` });
  }
});

cursosRoutes.post("/", async (req, res) => {
  try {
    const curso = await Curso.create(req.body); // Valida automáticamente
    res.status(201).json(curso);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: "Error al guardar el curso" });
  }
});

cursosRoutes.put("/:cursoID", async (req, res) => {
  const { cursoID } = req.params;
  const datosActualizados = req.body;
  try {
    const cursoActualizado = await Curso.findByIdAndUpdate(
      cursoID,
      datosActualizados,
      { new: true } // devuelve el documento actualizado
    );
    if (!cursoActualizado) {
      return res.status(404).json({ message: "Curso no encontrado" });
    }
    res.status(200).json(cursoActualizado);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al actualizar el curso: ${error.message}` });
  }
});
cursosRoutes.delete("/:cursoID", async (req, res) => {
  const { cursoID } = req.params;
  try {
    const cursoEliminado = await Curso.findByIdAndDelete(cursoID);
    if (!cursoEliminado) {
      return res.status(404).json({ message: "Curso no encontrado" });
    }

    res.status(200).json(cursoEliminado);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al eliminar el curso: ${error.message}` });
  }
});

cursosRoutes.get("/cant-estudiantes", async (req, res) => {
  try {
    const cursos = await getCantidadEstudiantesCurso();
    res.status(200).json(cursos);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al obtener los cursos: ${error.message}` });
  }
});

export default cursosRoutes;
