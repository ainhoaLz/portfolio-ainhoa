import { alFotograma } from './bucle';
import { acercar, conRaton, raton } from './entorno';

const RETRASO_DEL_ARO = 0.16;

export const iniciarCursor = (): void => {
  if (!conRaton) return;
  const aro = document.querySelector<HTMLElement>('[data-cursor-aro]');
  const punto = document.querySelector<HTMLElement>('[data-cursor-punto]');
  const etiqueta = document.querySelector<HTMLElement>('[data-cursor-texto]');
  if (!aro || !punto || !etiqueta) return;

  addEventListener('pointermove', (evento) => {
    if (evento.pointerType !== 'mouse') return;
    document.body.classList.add('con-cursor');
    const elementoBajoRaton = evento.target instanceof Element ? evento.target : null;
    const enlaceConTexto = elementoBajoRaton?.closest<HTMLElement>('[data-cursor]') ?? null;
    const sobreEnlace = enlaceConTexto !== null;
    aro.classList.toggle('grande', sobreEnlace);
    punto.classList.toggle('oculto', sobreEnlace);
    etiqueta.textContent = enlaceConTexto?.dataset['cursor'] ?? '';
    const sobreFondoOscuro =
      document.body.dataset['tinta'] === 'cubre' || elementoBajoRaton?.closest('[data-oscuro]') != null;
    document.body.classList.toggle('cursor-claro', sobreFondoOscuro);
  });
  document.documentElement.addEventListener('pointerleave', () => document.body.classList.remove('con-cursor'));

  let aroX = innerWidth / 2;
  let aroY = innerHeight / 2;
  alFotograma(() => {
    if (!raton.detectado) return;
    aroX = acercar(aroX, raton.x, RETRASO_DEL_ARO);
    aroY = acercar(aroY, raton.y, RETRASO_DEL_ARO);
    punto.style.transform = `translate(${raton.x}px, ${raton.y}px)`;
    aro.style.transform = `translate(${aroX}px, ${aroY}px)`;
  });
};
