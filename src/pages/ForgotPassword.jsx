import { useState } from "react";

import Swal from "sweetalert2";
import "../styles/login.css";

import {
recuperarPassword
} from "../services/authService";

    function ForgotPassword(){

    const[email,setEmail]=useState("");

    const enviar=async()=>{

        if (email.trim() === "") {

        Swal.fire(
            "Error",
            "Ingresa un correo electrónico",
            "error"
        );

    return;

}

    try{

        await recuperarPassword(email);

        Swal.fire(

            "Listo",

            "Revisa tu correo",

            "success"

        );

        }catch(error){

            Swal.fire(
                "Error",
                error.message,
                "error"
            );

        }

        };

        return(

            <div className="login">

            <h2>Recuperar contraseña</h2>

            <input

            type="email"

            placeholder="Correo"

            value={email}

            onChange={(e)=>setEmail(e.target.value)}

            />

            <button onClick={enviar}>

            Enviar correo

            </button>

            </div>

        );

        }

export default ForgotPassword;