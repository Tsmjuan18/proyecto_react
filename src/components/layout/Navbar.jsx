import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import { auth } from "../../services/firebase";
import { onAuthStateChanged } from "firebase/auth";

import { cerrarSesion } from "../../services/authService";

function Navbar() {

    const navigate = useNavigate();

    const [usuario, setUsuario] = useState(null);

    useEffect(() => {

        const unsubscribe = onAuthStateChanged(

            auth,

            (user) => {

                setUsuario(user);

            }

        );

        return () => unsubscribe();

    }, []);

    const salir = async () => {

        await cerrarSesion();

        await Swal.fire(

            "Hasta luego",

            "Sesión cerrada correctamente",

            "success"

        );

        navigate("/login");

    };

    return (

        <nav className="navbar">

            <h2>📋 Task Manager</h2>

            <div>

                {

                    usuario ? (

                        <>

                            <Link to="/">Inicio</Link>

                            <button onClick={salir}>

                                Cerrar sesión

                            </button>

                        </>

                    ) : (

                        <>

                            <Link to="/login">

                                Login

                            </Link>

                            <Link to="/register">

                                Registro

                            </Link>

                        </>

                    )

                }

            </div>

        </nav>

    );

}

export default Navbar;