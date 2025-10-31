import express from "express";
import { Estudiante } from "../models/estudiante.js";
import { getEstudiantesMultipleCurso } from "../services/estudiantesService.js";
const estudiantesRoutes = express.Router();

estudiantesRoutes.get("/", async (req, res) => {
  try {
    const estudiantes = await Estudiante.find();
    res.status(200).json(estudiantes);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al obtener los estudiantes: ${error.message}` });
  }
});

estudiantesRoutes.post("/", async (req, res) => {
  try {
    const estudiante = await Estudiante.create(req.body); // Valida automáticamente
    res.status(201).json(estudiante);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: "Error al guardar el estudiante" });
  }
});

estudiantesRoutes.put("/:estudianteID", async (req, res) => {
  const { estudianteID } = req.params;
  const datosActualizados = req.body;
  try {
    const estudianteActualizado = await Estudiante.findByIdAndUpdate(
      estudianteID,
      datosActualizados,
      { new: true } // devuelve el documento actualizado
    );
    if (!estudianteActualizado) {
      return res.status(404).json({ message: "Estudiante no encontrado" });
    }
    res.status(200).json(estudianteActualizado);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al actualizar el estudiante: ${error.message}` });
  }
});

estudiantesRoutes.put("/:estudianteID/:email", async (req, res) => {
  const { estudianteID,email } = req.params;
  try {
    const estudianteActualizado = await Estudiante.findByIdAndUpdate(
      estudianteID,
      {email},
      { new: true } // devuelve el documento actualizado
    );
    if (!estudianteActualizado) {
      return res.status(404).json({ message: "Estudiante no encontrado" });
    }
    res.status(200).json(estudianteActualizado);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al actualizar el estudiante: ${error.message}` });
  }
});

estudiantesRoutes.delete("/:estudianteID", async (req, res) => {
  const { estudianteID } = req.params;
  try {
    const estudianteEliminado = await Estudiante.findByIdAndDelete(estudianteID);
    if (!estudianteEliminado) {
      return res.status(404).json({ message: "Estudiante no encontrado" });
    }

    res.status(200).json(estudianteEliminado);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al eliminar el estudiante: ${error.message}` });
  }
});
estudiantesRoutes.get("/multiple-curso", async (req, res) => {
  try {
    const estudiantes = await getEstudiantesMultipleCurso();
    res.status(200).json(estudiantes);
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error al obtener los estudiantes: ${error.message}` });
  }
});
export default estudiantesRoutes;
