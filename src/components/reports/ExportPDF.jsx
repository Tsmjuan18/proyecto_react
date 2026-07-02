import { exportarPDF } from "../../services/reportService";

function ExportPDF({ tareas }) {

    return (

        <button
            onClick={() => exportarPDF(tareas)}
        >

             Exportar PDF

        </button>

    );

}

export default ExportPDF;