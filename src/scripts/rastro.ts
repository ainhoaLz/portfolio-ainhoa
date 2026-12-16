import { alFotograma } from './bucle';
import { conRaton, densidadDePantalla, raton } from './entorno';

const DENSIDAD_MAXIMA = 2;
const COLOR_TINTA = 'rgba(122, 28, 44, 0.17)';
const COLOR_GOTA = 'rgba(122, 28, 44, 0.15)';
const BORRADO_POR_FOTOGRAMA = 'rgba(0, 0, 0, 0.07)';
const PAUSA_PARA_LIMPIAR = 1600;

export const iniciarRastro = (): void => {
  if (!conRaton) return;
  const lienzo = document.querySelector<HTMLCanvasElement>('[data-rastro]');
  const pincel = lienzo?.getContext('2d');
  if (!lienzo || !pincel) return;

  const ajustarTamano = (): void => {
    const densidad = densidadDePantalla(DENSIDAD_MAXIMA);
    lienzo.width = Math.floor(innerWidth * densidad);
    lienzo.height = Math.floor(innerHeight * densidad);
    pincel.setTransform(densidad, 0, 0, densidad, 0, 0);
    pincel.lineCap = 'round';
    pincel.lineJoin = 'round';
  };
  ajustarTamano();
  addEventListener('resize', ajustarTamano);

  const salpicarGota = (): void => {
    pincel.fillStyle = COLOR_GOTA;
    pincel.beginPath();
    pincel.arc(
      raton.x + (Math.random() - 0.5) * 26,
      raton.y + (Math.random() - 0.5) * 26,
      1 + Math.random() * 2.6,
      0,
      Math.PI * 2,
    );
    pincel.fill();
  };

  let anteriorX: number | null = null;
  let anteriorY: number | null = null;
  let lienzoLimpio = true;

  alFotograma((instante) => {
    const quieto = instante - raton.ultimoMovimiento > PAUSA_PARA_LIMPIAR;
    if (lienzoLimpio && quieto) return;

    pincel.globalCompositeOperation = 'destination-out';
    pincel.fillStyle = BORRADO_POR_FOTOGRAMA;
    pincel.fillRect(0, 0, innerWidth, innerHeight);
    pincel.globalCompositeOperation = 'source-over';

    if (raton.detectado) {
      if (anteriorX !== null && anteriorY !== null) {
        const velocidad = Math.hypot(raton.x - anteriorX, raton.y - anteriorY);
        if (velocidad > 0.5) {
          lienzoLimpio = false;
          pincel.strokeStyle = COLOR_TINTA;
          pincel.lineWidth = Math.max(1.2, 8 - velocidad * 0.14);
          pincel.beginPath();
          pincel.moveTo(anteriorX, anteriorY);
          pincel.lineTo(raton.x, raton.y);
          pincel.stroke();
          if (velocidad > 26 && Math.random() < 0.3) salpicarGota();
        }
      }
      anteriorX = raton.x;
      anteriorY = raton.y;
    }

    if (!lienzoLimpio && quieto) {
      pincel.clearRect(0, 0, innerWidth, innerHeight);
      lienzoLimpio = true;
    }
  });
};
