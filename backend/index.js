import express from "express";
import cors from "cors";
import { openDb } from "./database.js";
import productoRoutes from "./routes/producto.route.js";
import uploadRoutes from "./routes/upload.route.js";
import empleadoRoutes from "./routes/empleado.route.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use("/api/empleados", empleadoRoutes);
app.use("/api/productos", productoRoutes);
app.use("/api/upload", uploadRoutes);

const PORT = 3000;
app.listen(PORT, async () => {
  await openDb();
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});