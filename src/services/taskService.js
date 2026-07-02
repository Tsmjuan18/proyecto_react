import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  arrayUnion
} from "firebase/firestore";

import { db } from "./firebase";

const tareasCollection = collection(db, "tareas");

// Crear tarea
export const crearTarea = async (tarea) => {

  await addDoc(tareasCollection, tarea);

};

// Obtener tareas
export const obtenerTareas = async () => {

   const snapshot = await getDocs(tareasCollection);

  return snapshot.docs.map((documento) => ({

    ...documento.data(),

    id: documento.id

  }));

};

// Editar tarea
export const editarTarea = async (id, tarea) => {

  const documento = doc(db, "tareas", id);

  await updateDoc(documento, tarea);

};

// Eliminar tarea
export const eliminarTarea = async (id) => {

  console.log("ID recibido:", id, typeof id);

  const documento = doc(db, "tareas", id);

  await deleteDoc(documento);

};

// Archivar tarea
export const archivarTarea = async (id) => {

  const documento = doc(db, "tareas", id);

  await updateDoc(documento, {

    archivada: true

  });

};

// Actualizar cualquier campo de una tarea
export const actualizarCampos = async (id, datos) => {

  const documento = doc(db, "tareas", id);

  await updateDoc(documento, datos);

};

// Agregar comentario
export const agregarComentario = async (id, comentario) => {

  const documento = doc(db, "tareas", id);

  await updateDoc(documento, {

    comentarios: arrayUnion(comentario)

  });

};