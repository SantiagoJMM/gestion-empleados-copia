// Importamos React y los hooks necesarios
import React, { useEffect, useState } from "react";

/**
 * Componente EmployeeList
 * -----------------------
 * Muestra la lista de empleados obtenidos desde la API del backend.
 * Permite eliminar empleados y notificar al componente padre cuando se desea editar uno.
 *
 * Props:
 *  - onEdit: función callback que recibe el empleado seleccionado para editar.
 */
function EmployeeList({ onEdit }) {
  // -------------------- ESTADO --------------------
  const [employees, setEmployees] = useState([]);

  // -------------------- FUNCIÓN DE CARGA --------------------
  const fetchEmployees = () => {
    fetch("http://localhost:3000/api/empleados")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("Error:", err));
  };

  // -------------------- useEffect --------------------
  useEffect(() => {
    fetchEmployees();
  }, []);

  // -------------------- FUNCIÓN ELIMINAR --------------------
  const handleDelete = (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este empleado?")) return;

    fetch(`http://localhost:3000/api/empleados/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        alert("Empleado eliminado correctamente");
        fetchEmployees(); // Recargamos la lista
      })
      .catch((err) => console.error("Error al eliminar:", err));
  };

  // -------------------- RENDERIZADO --------------------
  return (
    <div>
      <h2>Lista de Empleados</h2>

      {employees.length === 0 ? (
        <p>No hay empleados registrados.</p>
      ) : (
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Posición</th>
              <th>Oficina</th>
              <th>Salario</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.nombre}</td>
                <td>{emp.posicion}</td>
                <td>{emp.oficina}</td>
                <td>${emp.salario}</td>
                <td>
                  <button onClick={() => onEdit(emp)}>Editar</button>
                  <button
                    onClick={() => handleDelete(emp.id)}
                    style={{ marginLeft: "10px" }}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default EmployeeList;