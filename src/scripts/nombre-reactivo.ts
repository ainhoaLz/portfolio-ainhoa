import { alFotograma } from './bucle';
import { acercar, conRaton, limitar, raton } from './entorno';

const RADIO_DE_INFLUENCIA = 300;
const SUAVIZADO = 0.12;

interface Letra {
  elemento: HTMLSpanElement;
  cursiva: boolean;
  intensidad: number;
  intensidadPintada: number;
}

const separarEnLetras = (nombre: HTMLElement): Letra[] => {
  const letras: Letra[] = [];
  nombre.querySelectorAll<HTMLElement>('.linea > span').forEach((linea) => {
    const contenedor = linea.querySelector('em') ?? linea;
    const cursiva = contenedor.tagName === 'EM';
    const texto = contenedor.textContent ?? '';
    contenedor.textContent = '';
    for (const caracter of texto) {
      const elemento = document.createElement('span');
      elemento.className = 'letra';
      elemento.setAttribute('aria-hidden', 'true');
      elemento.textContent = caracter;
      contenedor.appendChild(elemento);
      letras.push({ elemento, cursiva, intensidad: 0, intensidadPintada: -1 });
    }
  });
  return letras;
};

const ejesDeLetra = (cursiva: boolean, intensidad: number): string =>
  cursiva
    ? `'opsz' 144, 'SOFT' 100, 'WONK' 1, 'wght' ${300 + 340 * intensidad}`
    : `'opsz' 144, 'SOFT' ${60 + 40 * intensidad}, 'WONK' ${intensidad > 0.45 ? 1 : 0}, 'wght' ${340 + 320 * intensidad}`;

export const iniciarNombreReactivo = (): void => {
  if (!conRaton) return;
  const nombre = document.querySelector<HTMLElement>('[data-nombre-reactivo]');
  const portada = document.querySelector<HTMLElement>('[data-portada]');
  if (!nombre || !portada) return;
  const letras = separarEnLetras(nombre);

  alFotograma(() => {
    if (portada.getBoundingClientRect().bottom <= 0) return;
    for (const letra of letras) {
      const caja = letra.elemento.getBoundingClientRect();
      const distancia = Math.hypot(raton.x - (caja.left + caja.width / 2), raton.y - (caja.top + caja.height / 2));
      const objetivo = Math.pow(limitar(1 - distancia / RADIO_DE_INFLUENCIA), 1.6);
      letra.intensidad = acercar(letra.intensidad, objetivo, SUAVIZADO);
      if (Math.abs(letra.intensidad - letra.intensidadPintada) < 0.003) continue;
      letra.intensidadPintada = letra.intensidad;
      letra.elemento.style.fontVariationSettings = ejesDeLetra(letra.cursiva, letra.intensidad);
    }
  });
};
