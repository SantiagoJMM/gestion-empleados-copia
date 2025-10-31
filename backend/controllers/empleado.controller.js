import { openDb } from "../database.js";

export async function obtenerEmpleados(req, res) {
  const db = await openDb();
  const empleados = await db.all("SELECT * FROM empleados");
  res.json(empleados);
}

export async function crearEmpleado(req, res) {
  const { nombre, posicion, oficina, salario } = req.body;
  const db = await openDb();
  await db.run(
    "INSERT INTO empleados (nombre, posicion, oficina, salario) VALUES (?, ?, ?, ?)",
    [nombre, posicion, oficina, salario]
  );
  res.json({ message: "Empleado agregado correctamente" });
}

export async function actualizarEmpleado(req, res) {
  const { id } = req.params;
  const { nombre, posicion, oficina, salario } = req.body;
  const db = await openDb();
  await db.run(
    "UPDATE empleados SET nombre=?, posicion=?, oficina=?, salario=? WHERE id=?",
    [nombre, posicion, oficina, salario, id]
  );
  res.json({ message: "Empleado actualizado correctamente" });
}

export async function eliminarEmpleado(req, res) {
  const { id } = req.params;
  const db = await openDb();
  await db.run("DELETE FROM empleados WHERE id=?", [id]);
  res.json({ message: "Empleado eliminado correctamente" });
}