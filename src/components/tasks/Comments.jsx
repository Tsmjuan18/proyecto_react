import { useState } from "react";

import Swal from "sweetalert2";

import {

    agregarComentario

} from "../../services/taskService";

function Comments({

    tarea,

    recargar

}) {

    const [comentario, setComentario] = useState("");

    const guardarComentario = async () => {

        if (comentario.trim() === "") {

            Swal.fire(

                "Error",

                "Escribe un comentario",

                "error"

            );

            return;

        }

        await agregarComentario(

            tarea.id,

            comentario

        );

        setComentario("");

        recargar();

    };

    return (

        <div className="comments">

            <h4>Comentarios</h4>

            {

                tarea.comentarios?.map(

                    (comentario, index) => (

                        <p key={index}>

                            • {comentario}

                        </p>

                    )

                )

            }

            <input

                type="text"

                placeholder="Nuevo comentario"

                value={comentario}

                onChange={(e) =>

                    setComentario(e.target.value)

                }

            />

            <button

                onClick={guardarComentario}

            >

                Agregar comentario

            </button>

        </div>

    );

}

export default Comments;