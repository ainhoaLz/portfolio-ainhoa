import { alFotograma } from './bucle';
import { acercar, conRaton, estaEnPantalla, raton } from './entorno';

const FUERZA_DE_ATRACCION = 0.35;
const SUAVIZADO = 0.14;
const MARGEN_DE_ALCANCE = 50;

interface ElementoMagnetico {
  elemento: HTMLElement;
  desplazamientoX: number;
  desplazamientoY: number;
}

export const iniciarMagneticos = (): void => {
  if (!conRaton) return;
  const magneticos: ElementoMagnetico[] = [...document.querySelectorAll<HTMLElement>('[data-magnetico]')].map(
    (elemento) => ({ elemento, desplazamientoX: 0, desplazamientoY: 0 }),
  );
  if (magneticos.length === 0) return;

  alFotograma(() => {
    for (const magnetico of magneticos) {
      const caja = magnetico.elemento.getBoundingClientRect();
      if (!estaEnPantalla(caja)) continue;
      const distanciaX = raton.x - (caja.left + caja.width / 2 - magnetico.desplazamientoX);
      const distanciaY = raton.y - (caja.top + caja.height / 2 - magnetico.desplazamientoY);
      const alcance = Math.max(caja.width, caja.height) * 0.7 + MARGEN_DE_ALCANCE;
      const atraido = Math.hypot(distanciaX, distanciaY) < alcance;
      const siguienteX = acercar(magnetico.desplazamientoX, atraido ? distanciaX * FUERZA_DE_ATRACCION : 0, SUAVIZADO);
      const siguienteY = acercar(magnetico.desplazamientoY, atraido ? distanciaY * FUERZA_DE_ATRACCION : 0, SUAVIZADO);
      const sinCambios =
        Math.abs(siguienteX - magnetico.desplazamientoX) < 0.01 && Math.abs(siguienteY - magnetico.desplazamientoY) < 0.01;
      if (sinCambios) continue;
      magnetico.desplazamientoX = siguienteX;
      magnetico.desplazamientoY = siguienteY;
      magnetico.elemento.style.transform = `translate(${siguienteX.toFixed(2)}px, ${siguienteY.toFixed(2)}px)`;
    }
  });
};
