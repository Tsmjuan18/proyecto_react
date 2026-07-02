import { useState } from "react";
import Swal from "sweetalert2";
import { registrar, iniciarSesion, iniciarSesionGoogle } from "../services/authService";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {

    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const crearCuenta = async () => {

        if (correo === "" || password === "") {
            Swal.fire("Error", "Completa todos los campos", "error");
            return;
        }

        try {

            await registrar(correo, password);

            Swal.fire(
                "Correcto",
                "Usuario registrado",
                "success"
            );

        } catch (error) {

            Swal.fire(
                "Error",
                error.message,
                "error"
            );

        }

    };

    const ingresar = async () => {

        if (correo === "" || password === "") {
            Swal.fire("Error", "Completa todos los campos", "error");
            return;
        }

        try {

            await iniciarSesion(correo, password);

            await Swal.fire(
                "Bienvenido",
                "Inicio de sesión correcto",
                "success"
            );

            window.location.href = "/";

        } catch (error) {

            Swal.fire(
                "Error",
                error.message,
                "error"
            );

        }

    };

    const ingresarConGoogle = async () => {

        try {

            await iniciarSesionGoogle();

            await Swal.fire(
                "Bienvenido",
                "Inicio de sesión correcto",
                "success"
            );

            window.location.href = "/";

        } catch (error) {

            Swal.fire(
                "Error",
                error.message,
                "error"
            );

        }

    };

    return (

        <div className="login">

            <h1>Iniciar Sesión</h1>

            <input
                type="email"
                placeholder="Correo"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
            />

            <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={ingresar}>
                Ingresar
            </button>

            <button onClick={crearCuenta}>
                Registrarse
            </button>

            <button onClick={ingresarConGoogle}>
                Ingresar con Google
            </button>

        </div>

    );

}

export default Login;