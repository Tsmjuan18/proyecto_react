import { useEffect, useState } from "react";

import { actualizarCampos } from "../../services/taskService";

function Timer({ tarea }) {

    const [tiempo, setTiempo] = useState(tarea.tiempo || 0);

    const [activo, setActivo] = useState(false);

    useEffect(() => {

        let intervalo;

        if (activo) {

            intervalo = setInterval(() => {

                setTiempo((valor) => valor + 1);

            }, 1000);

        }

        return () => clearInterval(intervalo);

    }, [activo]);

    useEffect(() => {

        if (!activo) return;

        const guardar = setTimeout(async () => {

            await actualizarCampos(tarea.id, {

                tiempo

            });

        }, 1000);

        return () => clearTimeout(guardar);

    }, [tiempo]);

    const reiniciar = async () => {

        setActivo(false);

        setTiempo(0);

        await actualizarCampos(tarea.id, {

            tiempo: 0

        });

    };

    return (

        <div style={{ marginTop: "15px" }}>

            <p>

                ⏱ Tiempo: {tiempo} segundos

            </p>

            <button

                onClick={() => setActivo(!activo)}

            >

                {activo ? "Pausar" : "Iniciar"}

            </button>

            <button

                onClick={reiniciar}

            >

                Reiniciar

            </button>

        </div>

    );

}

export default Timer;