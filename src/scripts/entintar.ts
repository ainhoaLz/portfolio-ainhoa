import { alFotograma } from './bucle';
import { estaEnPantalla, limitar, movimientoReducido } from './entorno';

interface ParrafoEntintado {
  elemento: HTMLElement;
  palabras: HTMLSpanElement[];
  palabrasEntintadas: number;
}

const separarEnPalabras = (elemento: HTMLElement): HTMLSpanElement[] => {
  const textos = (elemento.textContent ?? '').trim().split(/\s+/);
  elemento.textContent = '';
  return textos.map((texto, indice) => {
    if (indice > 0) elemento.append(' ');
    const palabra = document.createElement('span');
    palabra.className = 'palabra';
    palabra.textContent = texto;
    elemento.append(palabra);
    return palabra;
  });
};

export const iniciarEntintado = (): void => {
  if (movimientoReducido) return;
  const parrafos: ParrafoEntintado[] = [...document.querySelectorAll<HTMLElement>('[data-entinta]')].map(
    (elemento) => ({ elemento, palabras: separarEnPalabras(elemento), palabrasEntintadas: -1 }),
  );
  if (parrafos.length === 0) return;

  alFotograma(() => {
    for (const parrafo of parrafos) {
      const caja = parrafo.elemento.getBoundingClientRect();
      if (!estaEnPantalla(caja)) continue;
      const progreso = limitar((innerHeight * 0.92 - caja.top) / (caja.height + innerHeight * 0.4));
      const palabrasEntintadas = Math.ceil(progreso * parrafo.palabras.length);
      if (palabrasEntintadas === parrafo.palabrasEntintadas) continue;
      parrafo.palabras.forEach((palabra, indice) => palabra.classList.toggle('on', indice < palabrasEntintadas));
      parrafo.palabrasEntintadas = palabrasEntintadas;
    }
  });
};
