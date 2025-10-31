import React, { useState, useEffect } from "react";
import axios from "axios";

const ProductoForm = ({ productoToEdit, onSaveComplete }) => {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [imagen, setImagen] = useState(null);

  useEffect(() => {
    if (productoToEdit) {
      setNombre(productoToEdit.nombre);
      setPrecio(productoToEdit.precio);
      setStock(productoToEdit.stock);
      setImagen(null);
    } else {
      setNombre("");
      setPrecio("");
      setStock("");
      setImagen(null);
    }
  }, [productoToEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    let imagenUrl = productoToEdit?.imagen || "";

    // Si hay una nueva imagen, la subimos al backend
    if (imagen) {
      const formData = new FormData();
      formData.append("imagen", imagen);
      const res = await axios.post("http://localhost:3000/api/upload", formData);
      imagenUrl = res.data.url;
    }

    const nuevoProducto = { nombre, precio, stock, imagen: imagenUrl };

    if (productoToEdit) {
      await axios.put(`http://localhost:3000/api/productos/${productoToEdit.id}`, nuevoProducto);
    } else {
      await axios.post("http://localhost:3000/api/productos", nuevoProducto);
    }

    onSaveComplete();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{productoToEdit ? "Editar Producto" : "Nuevo Producto"}</h2>
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        required
      />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImagen(e.target.files[0])}
      />
      <button type="submit">Guardar</button>
    </form>
  );
};

export default ProductoForm;