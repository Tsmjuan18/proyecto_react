import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import ExportPDF from "../reports/ExportPDF";

import ExportCSV from "../reports/ExportCSV";

import "../../styles/tasks.css";

import {
  crearTarea,
  obtenerTareas,
  editarTarea,
  eliminarTarea
} from "../../services/taskService";

import TaskList from "./TaskList";

function TaskForm() {

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const [tareas, setTareas] = useState([]);

  const [modoEdicion, setModoEdicion] = useState(false);

  const [idEditar, setIdEditar] = useState("");



  // ===============================
  // Cargar tareas
  // ===============================

  const cargarTareas = async () => {

    const datos = await obtenerTareas();

    setTareas(datos);

  };



  useEffect(() => {

    cargarTareas();

  }, []);




  // ===============================
  // Agregar
  // ===============================

  const agregar = async () => {

    if (nombre.trim() === "") {

      Swal.fire(
        "Error",
        "Debes escribir un nombre",
        "error"
      );

      return;

    }

    await crearTarea({

      nombre,

      descripcion,

      archivada: false,

      tiempo: 0,

      comentarios: [],

      archivo: ""

    });

    setNombre("");

    setDescripcion("");

    cargarTareas();

  };





  // ===============================
  // Eliminar
  // ===============================

  const eliminar = async (id) => {

    const respuesta = await Swal.fire({

      title: "Eliminar",

      text: "¿Seguro?",

      icon: "warning",

      showCancelButton: true

    });

    if (!respuesta.isConfirmed) return;

    await eliminarTarea(id);

    cargarTareas();

  };





  // ===============================
  // Editar
  // ===============================

  const editar = (tarea) => {

    setModoEdicion(true);

    setIdEditar(tarea.id);

    setNombre(tarea.nombre);

    setDescripcion(tarea.descripcion);

  };






  // ===============================
  // Guardar
  // ===============================

  const guardar = async () => {

    await editarTarea(idEditar, {

      nombre,

      descripcion

    });

    setModoEdicion(false);

    setIdEditar("");

    setNombre("");

    setDescripcion("");

    cargarTareas();

  };



  return (

    <div className="contenedor">

      <h1>Gestor de Tareas</h1>

      <input

        type="text"

        placeholder="Nombre"

        value={nombre}

        onChange={(e) => setNombre(e.target.value)}

      />



      <textarea

        placeholder="Descripción"

        value={descripcion}

        onChange={(e) => setDescripcion(e.target.value)}

      />



      {

        modoEdicion ?

          (

            <button onClick={guardar}>

              Guardar Cambios

            </button>

          )

          :

          (

            <button onClick={agregar}>

              Agregar

            </button>

          )

      }
      
      <ExportPDF

       tareas={tareas}

      />

      <ExportCSV

        tareas={tareas}

      />




      <TaskList

        tareas={tareas}

        onEditar={editar}

        onEliminar={eliminar}

        recargar={cargarTareas}

      />

    </div>

  );

}

export default TaskForm;