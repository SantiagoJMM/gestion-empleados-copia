import sqlite3 from "sqlite3";
import { open } from "sqlite";

export async function openDb() {
  return open({
    filename: "./database/empleados.db",
    driver: sqlite3.Database,
  });
}

export async function initDb() {
  const db = await openDb();

  // Crear tabla empleados
  await db.exec(`
    CREATE TABLE IF NOT EXISTS empleados (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      posicion TEXT NOT NULL,
      oficina TEXT NOT NULL,
      salario REAL NOT NULL
    )
  `);

await db.exec(`
  CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    precio REAL NOT NULL,
    stock INTEGER NOT NULL,
    imagen TEXT
  )
`);

  console.log("✅ Base de datos lista (empleados y productos con imagen)");
}

export default openDb;