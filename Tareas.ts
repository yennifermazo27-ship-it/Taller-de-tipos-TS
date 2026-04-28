type Tareas= {
  id: number;
  descrpcion : string;
  completada: boolean;
  estado: "pendiente" | "en_progreso" |"finalizada";
};

function listaTareas(tareas: Tareas[]) {
  return tareas.filter(
    (t) => t.estado === "pendiente" || t.estado === "en_progreso"

  );
}


