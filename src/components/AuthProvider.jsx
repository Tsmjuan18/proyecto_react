import { useEffect, useState } from "react";

import { onAuthStateChanged } from "firebase/auth";

import { auth } from "../services/firebase";

import Login from "../pages/Login";

function AuthProvider({ children }) {

    const [usuario, setUsuario] = useState(undefined);

    useEffect(() => {

        const unsubscribe = onAuthStateChanged(

            auth,

            (user) => {

                setUsuario(user);

            }

        );

        return () => unsubscribe();

    }, []);

    if (usuario === undefined) {

        return <h2>Cargando...</h2>;

    }

    if (!usuario) {

        return <Login />;

    }

    return children;

}

export default AuthProvider;