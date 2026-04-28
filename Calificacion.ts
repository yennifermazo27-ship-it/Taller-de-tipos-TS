type Calificacion ={
    estudianteId: number;
    materia: string;
    categoria: "tareas" | "quices" | "examen";
    nota: number;
};

function calcularPromedio(
  calificaciones: Calificacion[], estudianteId: number ) {
  const resultado = {
    tareas: 0,
    quices: 0,
    examen: 0
  };

  const contador = {
    tareas: 0,
    quices: 0,
    examen: 0
  };

  for (let cal of calificaciones) {

    if (cal.estudianteId === estudianteId) {

      if (cal.categoria === "tareas") {
        resultado.tareas += cal.nota;
        contador.tareas++;
      }

      if (cal.categoria === "quices") {
        resultado.quices += cal.nota;
        contador.quices++;
      }

      if (cal.categoria === "examen") {
        resultado.examen += cal.nota;
        contador.examen++;
      }
    }
  }

  if (contador.tareas > 0) {
    resultado.tareas = resultado.tareas / contador.tareas;
  }

  if (contador.quices > 0) {
    resultado.quices = resultado.quices / contador.quices;
  }

  if (contador.examen > 0) {
    resultado.examen = resultado.examen / contador.examen;
  }

  return resultado;
}