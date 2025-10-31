import { Autor } from "../models/autor.js";
import { Libro } from "../models/libro.js";

export const getCantidadLibrosAutor = async () => {
  return await Autor.aggregate([
    {
      $lookup: {
        from: "libros",
        localField: "_id",
        foreignField: "autor",
        as: "libros",
      },
    },
    {
      $project: {
        nombre: 1,
        fechaDeNacimiento: 1,
        cantidadLibros: {
          $size: "$libros",
        },
      },
    },
  ]);
};

export const getPromedioPaginasAutor = async () => {
  return await Libro.aggregate([
    {
      $group: {
        _id: "$autor",
        promedioPaginas: {
          $avg: "$paginas",
        },
      },
    },
    {
      $lookup: {
        from: "autores",
        localField: "_id",
        foreignField: "_id",
        as: "autor",
      },
    },
    {
      $unwind: {
        path: "$autor",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $project: {
        promedioPaginas: { $round: ["$promedioPaginas", 2] },
        autor: 1,
      },
    },
    {
      $sort: { promedioPaginas: -1 },
    },
  ]);
};
