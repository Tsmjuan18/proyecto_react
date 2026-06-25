import { useState } from "react";

function TaskForm() {

  const [nombre, setNombre] = useState("");
  const [tareas, setTareas] = useState([]);

  const agregarTarea = () => {

    if(nombre === ""){
      alert("Debes escribir una tarea");
      return;
    }

    setTareas([...tareas, nombre]);

    setNombre("");
  };

  return (
    <div>

      <h2>Nueva Tarea</h2>

      <input
        type="text"
        placeholder="Nombre de la tarea"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <button onClick={agregarTarea}>
        Agregar
      </button>

      <h3>Mis tareas</h3>

      <ul>

        {tareas.map((tarea, index) => (
          <li key={index}>
            {tarea}
          </li>
        ))}

      </ul>

    </div>
  );
}

export default TaskForm;