type TareaPorFotograma = (instante: number) => void;

const tareas = new Set<TareaPorFotograma>();
let bucleActivo = false;

const ejecutarFotograma = (instante: number): void => {
  for (const tarea of tareas) tarea(instante);
  requestAnimationFrame(ejecutarFotograma);
};

export const alFotograma = (tarea: TareaPorFotograma): void => {
  tareas.add(tarea);
  if (bucleActivo) return;
  bucleActivo = true;
  requestAnimationFrame(ejecutarFotograma);
};
