import { useState } from "react";
import Swal from "sweetalert2";

import Timer from "./Timer";
import Comments from "./Comments";
import FileUploader from "./FileUploader";

import {
    actualizarCampos
} from "../../services/taskService";

function TaskCard({

    tarea,

    onEditar,

    onEliminar,

    recargar

}) {

    const [abierta, setAbierta] = useState(false);

    const archivar = async () => {

        const respuesta = await Swal.fire({

            title: "Archivar",

            text: "¿Deseas archivar esta tarea?",

            icon: "question",

            showCancelButton: true

        });

        if (!respuesta.isConfirmed) return;

        await actualizarCampos(

            tarea.id,

            {

                archivada: true

            }

        );

        recargar();

    };

    return (

        <div className="card">

            <h2

                onClick={() => setAbierta(!abierta)}

                style={{

                    cursor: "pointer"

                }}

            >

                {abierta ? "▼" : "▶"} {tarea.nombre}

            </h2>

            {

                abierta && (

                    <>

                        <p>{tarea.descripcion}</p>

                        <p>

                            Estado:

                            {

                                tarea.archivada

                                    ?

                                    " Archivada"

                                    :

                                    " Activa"

                            }

                        </p>

                        {

                            tarea.archivo && (

                                <a

                                    href={tarea.archivo}

                                    target="_blank"

                                    rel="noreferrer"

                                >

                                    Ver Archivo

                                </a>

                            )

                        }

                        <div className="botones">

                            <button

                                onClick={() => onEditar(tarea)}

                            >

                                Editar

                            </button>

                            <button

                                onClick={() => onEliminar(tarea.id)}

                            >

                                Eliminar

                            </button>

                            {

                                !tarea.archivada && (

                                    <button

                                        onClick={archivar}

                                    >

                                        Archivar

                                    </button>

                                )

                            }

                        </div>

                        <Timer

                            tarea={tarea}

                        />

                        <Comments

                            tarea={tarea}

                            recargar={recargar}

                        />

                        <FileUploader

                            tarea={tarea}

                            recargar={recargar}

                        />

                    </>

                )

            }

        </div>

    );

}

export default TaskCard;