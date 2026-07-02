import { saveAs } from "file-saver";

export const exportarCSV = (tareas) => {

    const encabezado = [

        "Nombre",

        "Descripción",

        "Estado",

        "Tiempo (segundos)"

    ];

    const filas = tareas.map((tarea) => [

        tarea.nombre,

        tarea.descripcion,

        tarea.archivada

            ? "Archivada"

            : "Activa",

        tarea.tiempo || 0

    ]);

    const contenido = [

        encabezado,

        ...filas

    ]

    .map((fila) => fila.join(","))

    .join("\n");

    const archivo = new Blob(

        [contenido],

        {

            type: "text/csv;charset=utf-8;"

        }

    );

    saveAs(

        archivo,

        "Reporte_Tareas.csv"

    );

};