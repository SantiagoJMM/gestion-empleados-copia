import express from "express";
import {
  obtenerEmpleados,
  crearEmpleado,
  actualizarEmpleado,
  eliminarEmpleado,
} from "../controllers/empleado.controller.js";

const router = express.Router();

router.get("/", obtenerEmpleados);
router.post("/", crearEmpleado);
router.put("/:id", actualizarEmpleado);
router.delete("/:id", eliminarEmpleado);

export default router;