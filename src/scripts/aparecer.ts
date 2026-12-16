import { alEntrarEnPantalla, movimientoReducido } from './entorno';

const SELECTOR_ANIMADOS = '[data-aparece], [data-linea], [data-escribe], [data-dibuja]';

export const iniciarApariciones = (): void => {
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('cargado')));

  document.querySelectorAll<SVGGeometryElement>('[data-dibuja] .trazo').forEach((trazo) => {
    trazo.style.setProperty('--longitud', String(Math.ceil(trazo.getTotalLength())));
  });

  const elementos = document.querySelectorAll(SELECTOR_ANIMADOS);
  const mostrar = (elemento: Element): void => elemento.classList.add('visible');
  if (movimientoReducido) {
    elementos.forEach(mostrar);
    return;
  }
  alEntrarEnPantalla(elementos, mostrar);
};
