export const movimientoReducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

const pantallaTactil = matchMedia('(hover: none), (pointer: coarse)').matches;

export const conRaton = !movimientoReducido && !pantallaTactil;

export const densidadDePantalla = (maxima: number): number => Math.min(devicePixelRatio || 1, maxima);

export const limitar = (valor: number, minimo = 0, maximo = 1): number => Math.max(minimo, Math.min(maximo, valor));

export const suavizarCurva = (progreso: number): number => progreso * progreso * (3 - 2 * progreso);

export const acercar = (actual: number, objetivo: number, factor: number): number => actual + (objetivo - actual) * factor;

export const estaEnPantalla = (caja: DOMRect): boolean => caja.bottom > 0 && caja.top < innerHeight;

export const raton = { x: -9999, y: -9999, ultimoMovimiento: 0, detectado: false };

addEventListener(
  'pointermove',
  (evento) => {
    if (evento.pointerType !== 'mouse') return;
    raton.x = evento.clientX;
    raton.y = evento.clientY;
    raton.ultimoMovimiento = performance.now();
    raton.detectado = true;
  },
  { passive: true },
);

export const alEntrarEnPantalla = (
  elementos: Iterable<Element>,
  accion: (elemento: Element) => void,
  opciones: IntersectionObserverInit = { rootMargin: '0px 0px -12% 0px' },
): void => {
  const observador = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      accion(entrada.target);
      observador.unobserve(entrada.target);
    }
  }, opciones);
  for (const elemento of elementos) observador.observe(elemento);
};
