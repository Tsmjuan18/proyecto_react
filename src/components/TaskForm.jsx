import { useState } from "react";

function TaskForm() {

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [tareas, setTareas] = useState([]);

  // AGREGAR TAREA
  const agregarTarea = () => {

    if(nombre === ""){
      alert("Debes escribir una tarea");
      return;
    }
    const nuevaTarea = {
      id: Date.now(),
      nombre: nombre,
      descripcion: descripcion,
      archivada: false
    };

    setTareas([...tareas, nuevaTarea]);

    setNombre("");
    setDescripcion("")
  };

  

  // ELIMINAR TAREA
  const eliminarTarea = (id) => {

  const tareasFiltradas = tareas.filter(
    tarea => tarea.id !== id
  );

  setTareas(tareasFiltradas);
};

// ARCHIVAR TAREA
  const archivarTarea = (id) => {

  const tareasActualizadas = tareas.map((tarea) => {

    if (tarea.id === id) {

      return {
        ...tarea,
        archivada: true
      };

    }

    return tarea;

  });

  setTareas(tareasActualizadas);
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

      <input
        type="text"
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />

      <button onClick={agregarTarea}>
        Agregar
      </button>

      <h3>Mis tareas</h3>

      <ul>

        {tareas.map((tarea) => (
        <li key={tarea.id}>
        <strong>{tarea.nombre}</strong>

      <br />

       {tarea.descripcion}

        <p>
          Estado: {tarea.archivada ? "Archivada" : "Activa"}
        </p>

        <button onClick={() => eliminarTarea(tarea.id)}>
          Eliminar
        </button>

        <button onClick={() => archivarTarea(tarea.id)}>
          Archivar
        </button>
      </li>
))}



      </ul>

    </div>
  );
}

export default TaskForm;