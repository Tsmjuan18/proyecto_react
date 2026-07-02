import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    sendPasswordResetEmail,
    GoogleAuthProvider,
    signInWithPopup
} from "firebase/auth";


import { auth } from "./firebase";

export const registrar = async (correo, password) => {

    return await createUserWithEmailAndPassword(

        auth,

        correo,

        password

    );

};

export const iniciarSesion = async (correo, password) => {

    return await signInWithEmailAndPassword(

        auth,

        correo,

        password

    );

};

export const cerrarSesion = async () => {

    return await signOut(auth);

};

export const recuperarPassword = async (correo) => {

  return await sendPasswordResetEmail(
    auth,
    correo
  );

};

const googleProvider = new GoogleAuthProvider();

export const iniciarSesionGoogle = async () => {
    return await signInWithPopup(auth, googleProvider);
};