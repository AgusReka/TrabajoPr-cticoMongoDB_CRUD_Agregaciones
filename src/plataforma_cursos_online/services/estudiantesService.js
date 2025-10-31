import { Estudiante } from "../models/estudiante.js";

export const getEstudiantesMultipleCurso = async () => {
  return await Estudiante.aggregate([
    {
      $lookup: {
        from: "cursos",
        localField: "_id",
        foreignField: "student_ids",
        as: "cursos",
      },
    },
    {
      $project: {
        nombre: 1,
        cursos: {
          $size: "$cursos",
        },
      },
    },
    {
      $match: {
        cursos: {
          $gt: 1,
        },
      },
    },
  ]);
};
