import express from "express";
import mongoose from "mongoose";
import autoresRoutes from "./tienda_libros/routes/autoresRoutes.js";
import librosRoutes from "./tienda_libros/routes/librosRoutes.js";
import estudiantesRoutes from "./plataforma_cursos_online/routes/estudiantesRoutes.js";
import cursosRoutes from "./plataforma_cursos_online/routes/cursosRoutes.js";
const app = express();
app.use(express.json());
mongoose
  .connect(process.env.MONGO_URL, { dbName: process.env.MONGO_DB })
  .then(() => console.log("Conexion Correcta"))
  .catch((e) => {
    console.error("Error al conectarse con mongo", e);
  });

app.use((req, res, next) => {
  const fecha = new Date().toISOString();
  console.log(`[${fecha}] ${req.method} '${req.originalUrl}'`);
  next();
});

app.use("/autores", autoresRoutes);
app.use("/libros", librosRoutes);
app.use("/estudiantes", estudiantesRoutes);
app.use("/cursos", cursosRoutes);

app.listen(process.env.PORT, () => {
  console.log("Ejecutando en el puerto: ", process.env.PORT);
});
