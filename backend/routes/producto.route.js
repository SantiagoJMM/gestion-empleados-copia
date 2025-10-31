import express from "express";
import multer from "multer";
import {
  getProductos,
  getProductoById,
  createProducto,
  updateProducto,
  deleteProducto,
} from "../controllers/producto.controller.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname); 
  },
});

const upload = multer({ storage });


router.get("/", getProductos);
router.get("/:id", getProductoById);
router.post("/", upload.single("imagen"), createProducto);
router.put("/:id", upload.single("imagen"), updateProducto);
router.delete("/:id", deleteProducto);

export default router;