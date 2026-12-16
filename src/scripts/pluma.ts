const ESPACIO_DE_NOMBRES_SVG = 'http://www.w3.org/2000/svg';
const ALTO_DEL_TRAZO = 8;
const ANCHO_DE_REFERENCIA = 100;
const EXCESO_LATERAL = 1.06;

const TRAZOS_A_MANO = [
  'M1 5 C 18 2.5, 34 6.5, 52 4 S 82 2.5, 99 5',
  'M1 4 C 22 6, 40 2, 60 4.5 S 88 6, 99 3.5',
  'M1 5.5 C 15 3, 45 6, 65 3.5 S 90 4, 99 5',
];

const ajustarTrazoAlAncho = (trazo: string, ancho: number): string => {
  const escala = ancho / ANCHO_DE_REFERENCIA;
  return trazo.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x: string, y: string) => `${(Number(x) * escala).toFixed(2)} ${y}`);
};

const crearSubrayado = (enlace: HTMLElement, trazo: string): void => {
  const lienzo = document.createElementNS(ESPACIO_DE_NOMBRES_SVG, 'svg');
  lienzo.setAttribute('class', 'pluma');
  lienzo.setAttribute('aria-hidden', 'true');
  const linea = document.createElementNS(ESPACIO_DE_NOMBRES_SVG, 'path');
  linea.setAttribute('pathLength', '1');
  lienzo.appendChild(linea);
  enlace.appendChild(lienzo);

  const redibujar = (): void => {
    const ancho = Math.max(1, enlace.offsetWidth * EXCESO_LATERAL);
    lienzo.setAttribute('viewBox', `0 0 ${ancho.toFixed(2)} ${ALTO_DEL_TRAZO}`);
    linea.setAttribute('d', ajustarTrazoAlAncho(trazo, ancho));
  };
  redibujar();
  new ResizeObserver(redibujar).observe(enlace);
};

export const iniciarPluma = (): void => {
  document.querySelectorAll<HTMLElement>('[data-pluma]').forEach((enlace, indice) => {
    crearSubrayado(enlace, TRAZOS_A_MANO[indice % TRAZOS_A_MANO.length] ?? '');
  });
};
