import { alEntrarEnPantalla, densidadDePantalla, limitar, movimientoReducido } from './entorno';

const DURACION = 2100;
const DENSIDAD_MAXIMA = 2;
const PAPEL_POR_DEFECTO = '#f5efe4';

interface Velo {
  lienzo: HTMLCanvasElement;
  pincel: CanvasRenderingContext2D;
  ancho: number;
  alto: number;
}

interface Mancha {
  posicionX: number;
  posicionY: number;
  semilla: number;
}

const MANCHAS: Mancha[] = [
  { posicionX: 0.26, posicionY: 0.64, semilla: 0 },
  { posicionX: 0.72, posicionY: 0.32, semilla: 1.7 },
  { posicionX: 0.55, posicionY: 0.86, semilla: 3.1 },
];

const trazarMancha = (
  pincel: CanvasRenderingContext2D,
  centroX: number,
  centroY: number,
  radio: number,
  semilla: number,
  segundos: number,
): void => {
  pincel.beginPath();
  for (let paso = 0; paso <= 120; paso++) {
    const angulo = (paso / 120) * Math.PI * 2;
    const ondulacion =
      0.16 * Math.sin(3 * angulo + semilla + segundos * 0.8) +
      0.09 * Math.sin(7 * angulo + 2 * semilla - segundos) +
      0.05 * Math.sin(13 * angulo + 3 * semilla + segundos * 1.3);
    const x = centroX + Math.cos(angulo) * radio * (1 + ondulacion);
    const y = centroY + Math.sin(angulo) * radio * (1 + ondulacion);
    if (paso === 0) pincel.moveTo(x, y);
    else pincel.lineTo(x, y);
  }
  pincel.closePath();
};

const revelar = ({ lienzo, pincel, ancho, alto }: Velo, papel: string): void => {
  const diagonal = Math.hypot(ancho, alto);
  const inicio = performance.now();

  const pintarFotograma = (instante: number): void => {
    const progreso = limitar((instante - inicio) / DURACION);
    const expansion = 1 - Math.pow(1 - progreso, 3);
    const segundos = instante / 1000;
    const radios = MANCHAS.map((_, indice) => diagonal * (expansion * 1.3 - indice * 0.1));

    pincel.globalCompositeOperation = 'source-over';
    pincel.clearRect(0, 0, ancho, alto);
    pincel.fillStyle = papel;
    pincel.fillRect(0, 0, ancho, alto);

    pincel.fillStyle = `rgba(122, 28, 44, ${0.9 * (1 - progreso * 0.7)})`;
    MANCHAS.forEach((mancha, indice) => {
      const radio = radios[indice] ?? 0;
      if (radio <= 0) return;
      trazarMancha(pincel, mancha.posicionX * ancho, mancha.posicionY * alto, radio * 1.05 + 7, mancha.semilla, segundos);
      pincel.fill();
    });

    pincel.globalCompositeOperation = 'destination-out';
    MANCHAS.forEach((mancha, indice) => {
      const radio = radios[indice] ?? 0;
      if (radio <= 0) return;
      trazarMancha(pincel, mancha.posicionX * ancho, mancha.posicionY * alto, radio, mancha.semilla, segundos);
      pincel.fill();
    });

    if (progreso < 1) requestAnimationFrame(pintarFotograma);
    else lienzo.remove();
  };
  requestAnimationFrame(pintarFotograma);
};

const crearVelo = (marco: HTMLElement, papel: string): Velo | null => {
  const lienzo = document.createElement('canvas');
  lienzo.className = 'velo';
  lienzo.setAttribute('aria-hidden', 'true');
  const pincel = lienzo.getContext('2d');
  if (!pincel) return null;
  marco.appendChild(lienzo);
  const densidad = densidadDePantalla(DENSIDAD_MAXIMA);
  const ancho = marco.clientWidth + 4;
  const alto = marco.clientHeight + 4;
  lienzo.width = Math.ceil(ancho * densidad);
  lienzo.height = Math.ceil(alto * densidad);
  pincel.scale(densidad, densidad);
  pincel.fillStyle = papel;
  pincel.fillRect(0, 0, ancho, alto);
  return { lienzo, pincel, ancho, alto };
};

export const iniciarRevelarTinta = (): void => {
  if (movimientoReducido) return;
  const papel = getComputedStyle(document.documentElement).getPropertyValue('--crema').trim() || PAPEL_POR_DEFECTO;
  const velos = new Map<Element, Velo>();

  document.querySelectorAll<HTMLElement>('[data-revela-tinta]').forEach((figura) => {
    const marco = figura.querySelector<HTMLElement>('[data-marco]');
    const velo = marco ? crearVelo(marco, papel) : null;
    if (velo) velos.set(figura, velo);
  });

  alEntrarEnPantalla(
    velos.keys(),
    (figura) => {
      const velo = velos.get(figura);
      if (velo) revelar(velo, papel);
    },
    { threshold: 0.4 },
  );
};
