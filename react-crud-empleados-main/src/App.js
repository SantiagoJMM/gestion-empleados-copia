// Importamos React y el hook useState
import React, { useState } from "react";

// Importamos los componentes hijos que conforman nuestra aplicación
import EmployeeForm from "./components/EmployeeForm"; // Formulario para crear/editar empleados
import EmployeeList from "./components/EmployeeList"; // Listado de empleados
import ProductoForm from "./components/ProductoForm";
import ProductoList from "./components/ProductoList";
import "./App.css"; // Estilos globales opcionales

function App() {
  // -------------------- ESTADO PRINCIPAL --------------------
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedProducto, setSelectedProducto] = useState(null);

  // -------------------- FUNCIONES EMPLEADOS --------------------
  const handleEditEmployee = (employee) => {
    setSelectedEmployee(employee);
  };

  const handleSaveEmployee = () => {
    setSelectedEmployee(null);
  };

  // -------------------- FUNCIONES PRODUCTOS --------------------
  const handleEditProducto = (producto) => {
    setSelectedProducto(producto);
  };

  const handleSaveProducto = () => {
    setSelectedProducto(null);
  };

  // -------------------- RENDERIZADO --------------------
  return (
    <div style={{ margin: "20px" }}>
      {/* ==================== EMPLEADOS ==================== */}
      <h1>Gestión de Empleados</h1>

      <EmployeeForm
        employeeToEdit={selectedEmployee}
        onSaveComplete={handleSaveEmployee}
      />

      <hr />

      <EmployeeList onEdit={handleEditEmployee} />

      <hr style={{ margin: "40px 0" }} />

      {/* ==================== PRODUCTOS ==================== */}
      <h1>Gestión de Productos</h1>

      <ProductoForm
        productoToEdit={selectedProducto}
        onSaveComplete={handleSaveProducto}
      />

      <hr />

      <ProductoList onEdit={handleEditProducto} />
    </div>
  );
}

export default App;
