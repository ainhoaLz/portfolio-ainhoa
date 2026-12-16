import Lenis from 'lenis';
import { alFotograma } from './bucle';
import { conRaton } from './entorno';

const SUAVIDAD = 0.085;
const DURACION_SALTO_A_SECCION = 1.8;

export const iniciarInercia = (): void => {
  if (!conRaton) return;
  const desplazamientoSuave = new Lenis({ lerp: SUAVIDAD });
  alFotograma((instante) => desplazamientoSuave.raf(instante));

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((enlace) => {
    enlace.addEventListener('click', (evento) => {
      const ancla = enlace.getAttribute('href') ?? '';
      const destino = ancla.length > 1 ? document.querySelector<HTMLElement>(ancla) : null;
      if (!destino) return;
      evento.preventDefault();
      desplazamientoSuave.scrollTo(destino, { duration: DURACION_SALTO_A_SECCION });
      destino.focus({ preventScroll: true });
      history.replaceState(null, '', ancla);
    });
  });
};
