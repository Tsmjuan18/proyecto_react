import { exportarCSV } from "../../services/csvService";

function ExportCSV({ tareas }) {

    return (

        <button

            onClick={() => exportarCSV(tareas)}

        >

             Exportar CSV

        </button>

    );

}

export default ExportCSV;