import TaskCard from "./TaskCard";

function TaskList({

    tareas,

    onEditar,

    onEliminar,

    recargar

}) {

    if (tareas.length === 0) {

        return <p>No hay tareas.</p>;

    }

    const tareasActivas = tareas.filter(

        (tarea) => !tarea.archivada

    );

    const tareasArchivadas = tareas.filter(

        (tarea) => tarea.archivada

    );

    return (

        <div>

            <h2>📋 Tareas Activas</h2>

            {

                tareasActivas.length === 0

                ?

                <p>No hay tareas activas.</p>

                :

                tareasActivas.map((tarea) => (

                    <TaskCard

                        key={tarea.id}

                        tarea={tarea}

                        onEditar={onEditar}

                        onEliminar={onEliminar}

                        recargar={recargar}

                    />

                ))

            }

            <hr />

            <h2> Tareas Archivadas</h2>

            {

                tareasArchivadas.length === 0

                ?

                <p>No hay tareas archivadas.</p>

                :

                tareasArchivadas.map((tarea) => (

                    <TaskCard

                        key={tarea.id}

                        tarea={tarea}

                        onEditar={onEditar}

                        onEliminar={onEliminar}

                        recargar={recargar}

                    />

                ))

            }

        </div>

    );

}

export default TaskList;