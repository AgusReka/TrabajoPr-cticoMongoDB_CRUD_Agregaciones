import { Curso } from "../models/curso.js";


export const getCantidadEstudiantesCurso = async () => {
  return await Curso.aggregate([
  {
    $project:
      {
        titulo: 1,
        descripcion: 1,
        cantidadAlumnos: {
          $size: "$student_ids"
        }
      }
  }
]);
};
