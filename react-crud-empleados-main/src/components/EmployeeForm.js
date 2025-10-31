// Importamos React y los hooks necesarios desde la biblioteca
import React, { useState, useEffect } from "react";

/**
 * Componente EmployeeForm
 * -----------------------
 * Este componente se utiliza para crear o editar empleados.
 * Puede funcionar en dos modos:
 *  - Modo "crear": cuando no hay empleado seleccionado (employeeToEdit = null)
 *  - Modo "editar": cuando se recibe un empleado con sus datos
 *
 * Props:
 *  - employeeToEdit: objeto con los datos del empleado a editar (puede ser null)
 *  - onSaveComplete: función callback que se ejecuta cuando se guarda correctamente
 */
function EmployeeForm({ employeeToEdit, onSaveComplete }) {

  // -------------------- ESTADOS --------------------
  const [nombre, setNombre] = useState("");
  const [posicion, setPosicion] = useState("");
  const [oficina, setOficina] = useState("");
  const [salario, setSalario] = useState("");

  // -------------------- EFECTO DE SINCRONIZACIÓN --------------------
  useEffect(() => {
    if (employeeToEdit) {
      // Precargar datos del empleado seleccionado
      setNombre(employeeToEdit.nombre || "");
      setPosicion(employeeToEdit.posicion || "");
      setOficina(employeeToEdit.oficina || "");
      setSalario(employeeToEdit.salario || "");
    } else {
      // Limpiar el formulario para crear uno nuevo
      setNombre("");
      setPosicion("");
      setOficina("");
      setSalario("");
    }
  }, [employeeToEdit]);

  // -------------------- MANEJO DEL ENVÍO --------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    const newEmployee = { nombre, posicion, oficina, salario };

    const method = employeeToEdit ? "PUT" : "POST";
    const url = employeeToEdit
      ? `http://localhost:3000/api/empleados/${employeeToEdit.id}`
      : "http://localhost:3000/api/empleados";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEmployee),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(
          employeeToEdit
            ? `Empleado ${data.nombre} actualizado correctamente`
            : `Empleado ${data.nombre} creado correctamente`
        );
        onSaveComplete();
      })
      .catch((err) => console.error("Error:", err));
  };

  // -------------------- RENDERIZADO DEL FORMULARIO --------------------
  return (
    <form onSubmit={handleSubmit}>
      <h2>{employeeToEdit ? "Editar Empleado" : "Agregar Empleado"}</h2>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Posición"
        value={posicion}
        onChange={(e) => setPosicion(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Oficina"
        value={oficina}
        onChange={(e) => setOficina(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Salario"
        value={salario}
        onChange={(e) => setSalario(e.target.value)}
        required
      />

      <button type="submit">
        {employeeToEdit ? "Actualizar" : "Guardar"}
      </button>
    </form>
  );
}

export default EmployeeForm;
