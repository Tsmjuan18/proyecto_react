import jsPDF from "jspdf";

export const exportarPDF = (tareas) => {

    const pdf = new jsPDF();

    pdf.setFontSize(20);

    pdf.text("Reporte de Tareas", 20, 20);

    pdf.setFontSize(12);

    const activas = tareas.filter(
        (tarea) => !tarea.archivada
    ).length;

    const archivadas = tareas.filter(
        (tarea) => tarea.archivada
    ).length;

    const tiempoTotal = tareas.reduce(
        (total, tarea) => total + (tarea.tiempo || 0),
        0
    );

    pdf.text(`Total de tareas: ${tareas.length}`, 20, 40);

    pdf.text(`Tareas activas: ${activas}`, 20, 50);

    pdf.text(`Tareas archivadas: ${archivadas}`, 20, 60);

    pdf.text(`Tiempo total: ${tiempoTotal} segundos`, 20, 70);

    let y = 90;

    pdf.setFontSize(16);

    pdf.text("Listado de tareas", 20, y);

    y += 10;

    pdf.setFontSize(12);

    tareas.forEach((tarea) => {

        pdf.text(
            `• ${tarea.nombre}`,
            20,
            y
        );

        y += 8;

        pdf.text(
            `Descripción: ${tarea.descripcion}`,
            25,
            y
        );

        y += 8;

        pdf.text(
            `Estado: ${
                tarea.archivada
                    ? "Archivada"
                    : "Activa"
            }`,
            25,
            y
        );

        y += 8;

        pdf.text(
            `Tiempo: ${tarea.tiempo || 0} segundos`,
            25,
            y
        );

        y += 15;

        if (y > 270) {

            pdf.addPage();

            y = 20;

        }

    });

    pdf.save("Reporte_Tareas.pdf");

};