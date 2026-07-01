import { useState } from "react";

function TaskForm() {

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [tareas, setTareas] = useState([]);
  const [tareaEditando, setTareaEditando] = useState(null);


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

  const tareasFiltradas = tareas.filter(tarea => tarea.id !== id);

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

// EDITAR TAREA 
const editarTarea = (tarea) => {

  setNombre(tarea.nombre);

  setDescripcion(tarea.descripcion);

  setTareaEditando(tarea);

};
// GUARDAR CAMBIOS
const guardarCambios = () => {

  const tareasActualizadas = tareas.map((tarea) => {

    if (tarea.id === tareaEditando.id) {

      return {
        ...tarea,
        nombre: nombre,
        descripcion: descripcion
      };

    }

    return tarea;

  });

  setTareas(tareasActualizadas);

  setNombre("");
  setDescripcion("");
  setTareaEditando(null);

};
// vista previa de la pagina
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

      <button onClick={tareaEditando ? guardarCambios : agregarTarea}>
        {tareaEditando ? "Guardar Cambios" : "Agregar Tarea"}
        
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

        {!tarea.archivada && (
        <button onClick={() => archivarTarea(tarea.id)}>
          Archivar
        </button>
        )}

        <button onClick={() => editarTarea(tarea)}>
          Editar
        </button>
      </li>
))}



      </ul>

    </div>
  );
}

export default TaskForm;