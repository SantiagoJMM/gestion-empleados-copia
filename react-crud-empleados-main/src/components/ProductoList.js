import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductoList = ({ onEdit }) => {
  const [productos, setProductos] = useState([]);

  const fetchProductos = async () => {
    const res = await axios.get("http://localhost:3000/api/productos");
    setProductos(res.data);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/api/productos/${id}`);
    fetchProductos();
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  return (
    <div>
      <h2>Lista de Productos</h2>
      {productos.length === 0 ? (
        <p>No hay productos registrados.</p>
      ) : (
        productos.map((producto) => (
          <div
            key={producto.id}
            style={{
              border: "1px solid #ccc",
              marginBottom: "10px",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{producto.nombre}</h3>
            <p>Precio: ${producto.precio}</p>
            <p>Stock: {producto.stock}</p>

            {producto.imagen && (
  <img
    src={
      producto.imagen.startsWith("http")
        ? producto.imagen
        : `http://localhost:3000/uploads/${producto.imagen}`
    }
    alt={producto.nombre}
    width="120"
    style={{ borderRadius: "8px", objectFit: "cover" }}
  />
)}

            <div>
              <button
                style={{ marginRight: "10px", background: "#007bff", color: "#fff" }}
                onClick={() => onEdit(producto)}
              >
                Editar
              </button>
              <button
                style={{ background: "#007bff", color: "#fff" }}
                onClick={() => handleDelete(producto.id)}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ProductoList;