import { openDb } from "../database.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = "./uploads";
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir); 
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); 
  },
});

export const upload = multer({ storage });

export const getProductos = async (req, res) => {
  try {
    const db = await openDb();
    const productos = await db.all("SELECT * FROM productos");
    res.json(productos);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener productos", error });
  }
};

export const getProductoById = async (req, res) => {
  try {
    const db = await openDb();
    const producto = await db.get("SELECT * FROM productos WHERE id = ?", [req.params.id]);
    if (!producto) return res.status(404).json({ message: "Producto no encontrado" });
    res.json(producto);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener el producto", error });
  }
};

export const createProducto = async (req, res) => {
  try {
    const { nombre, precio, stock, imagen } = req.body;

    if (!nombre || !precio || !stock) {
      return res.status(400).json({ message: "Todos los campos son obligatorios" });
    }

    const db = await openDb();

    const result = await db.run(
      "INSERT INTO productos (nombre, precio, stock, imagen) VALUES (?, ?, ?, ?)",
      [nombre, precio, stock, imagen || null]
    );

    res.status(201).json({ id: result.lastID, nombre, precio, stock, imagen });
  } catch (error) {
    console.error("Error al crear producto:", error);
    res.status(500).json({ message: "Error al crear producto", error });
  }
};

export const updateProducto = async (req, res) => {
  try {
    const { nombre, precio, stock } = req.body;
    const { id } = req.params;
    const imagen = req.file ? req.file.filename : null;

    const db = await openDb();
    const result = await db.run(
      "UPDATE productos SET nombre = ?, precio = ?, stock = ?, imagen = COALESCE(?, imagen) WHERE id = ?",
      [nombre, precio, stock, imagen, id]
    );

    if (result.changes === 0) return res.status(404).json({ message: "Producto no encontrado" });
    res.json({ id, nombre, precio, stock, imagen });
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar producto", error });
  }
};

export const deleteProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const db = await openDb();
    const result = await db.run("DELETE FROM productos WHERE id = ?", [id]);

    if (result.changes === 0) return res.status(404).json({ message: "Producto no encontrado" });
    res.json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar producto", error });
  }
};