import { useState } from "react";

import Swal from "sweetalert2";

import { subirArchivo } from "../../services/storageService";

import { actualizarCampos } from "../../services/taskService";

function FileUploader({

    tarea,

    recargar

}) {

    const [archivo, setArchivo] = useState(null);

    const subir = async () => {

        if (!archivo) {

            Swal.fire(

                "Error",

                "Selecciona un archivo",

                "error"

            );

            return;

        }

        const url = await subirArchivo(archivo);

        await actualizarCampos(

            tarea.id,

            {

                archivo: url

            }

        );

        Swal.fire(

            "Correcto",

            "Archivo subido",

            "success"

        );

        recargar();

    };

    return (

        <div>

            <h4>Adjuntar Archivo</h4>

            <input

                type="file"

                onChange={(e) =>

                    setArchivo(

                        e.target.files[0]

                    )

                }

            />

            <button

                onClick={subir}

            >

                Subir Archivo

            </button>

        </div>

    );

}

export default FileUploader;