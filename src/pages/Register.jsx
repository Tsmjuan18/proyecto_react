import { useState } from "react";

import Swal from "sweetalert2";
import "../styles/login.css";

import { registrar } from "../services/authService";

function Register(){

const[email,setEmail]=useState("");

const[password,setPassword]=useState("");

const crearCuenta=async()=>{

try{

await registrar(email,password);

Swal.fire(

"Correcto",

"Cuenta creada",

"success"

);

}catch{

Swal.fire(

"Error",

"No fue posible crear la cuenta",

"error"

);

}

};

return(

<div className="login">

<h2>Crear Cuenta</h2>

<input

type="email"

placeholder="Correo"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>

<input

type="password"

placeholder="Contraseña"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>

<button onClick={crearCuenta}>

Crear Cuenta

</button>

</div>

);

}

export default Register;