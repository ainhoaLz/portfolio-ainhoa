import { alFotograma } from './bucle';
import { acercar, densidadDePantalla, limitar, movimientoReducido, raton, suavizarCurva } from './entorno';

const SOMBREADOR_DE_VERTICES = 'attribute vec2 posicion;void main(){gl_Position=vec4(posicion,0.,1.);}';

const SOMBREADOR_DE_TINTA = `precision highp float;
uniform vec2 uResolucion;
uniform float uTiempo, uExpansion, uRadioInicial;
uniform vec2 uRaton, uCentro;
float azar(vec2 punto){return fract(sin(dot(punto,vec2(127.1,311.7)))*43758.5453);}
float ruido(vec2 punto){
  vec2 celda=floor(punto),fraccion=fract(punto);
  fraccion=fraccion*fraccion*(3.-2.*fraccion);
  return mix(mix(azar(celda),azar(celda+vec2(1.,0.)),fraccion.x),mix(azar(celda+vec2(0.,1.)),azar(celda+vec2(1.,1.)),fraccion.x),fraccion.y);
}
float ruidoFractal(vec2 punto){
  float suma=0.,amplitud=.5;
  for(int capa=0;capa<5;capa++){suma+=amplitud*ruido(punto);punto*=2.03;amplitud*=.5;}
  return suma;
}
void main(){
  float aspecto=uResolucion.x/uResolucion.y;
  vec2 punto=gl_FragCoord.xy/uResolucion.y;
  vec2 centro=uCentro+uRaton*vec2(.08,-.06);
  vec2 deformacion=vec2(ruidoFractal(punto*2.1+uTiempo*.05),ruidoFractal(punto*2.1+vec2(5.2,1.3)-uTiempo*.04));
  vec2 puntoDeformado=punto+.34*deformacion-.17;
  float distancia=length(puntoDeformado-centro);
  float radio=mix(uRadioInicial,aspecto*1.35+.6,uExpansion)+.018*sin(uTiempo*.7)+.01*sin(uTiempo*1.9);
  float borde=radio-distancia;
  float opacidad=smoothstep(0.,.01,borde);
  float halo=smoothstep(-.09,0.,borde)*(1.-opacidad)*.16;
  float vetas=ruidoFractal(puntoDeformado*5.+uTiempo*.02);
  vec3 granate=vec3(.478,.11,.172);
  vec3 granateOscuro=vec3(.29,.055,.1);
  vec3 color=mix(granate,granateOscuro,smoothstep(.3,.9,vetas)*.5);
  color=mix(color,granateOscuro,(1.-smoothstep(0.,.06,borde))*.55*opacidad);
  color+=(azar(gl_FragCoord.xy+uTiempo)-.5)*.025;
  gl_FragColor=vec4(color*opacidad+granate*halo,opacidad+halo);
}`;

const DENSIDAD_MAXIMA = 1.5;
const SUAVIZADO_SCROLL = 0.1;
const SUAVIZADO_RATON = 0.05;
const RADIO_INICIAL_RESPECTO_A_FOTO = 0.54;

interface EstadoTinta {
  expansion: number;
  segundos: number;
  ratonX: number;
  ratonY: number;
  centroX: number;
  centroY: number;
  radioInicial: number;
}

interface PintorTinta {
  ajustarTamano: () => void;
  pintar: (estado: EstadoTinta) => void;
}

const crearPintorTinta = (lienzo: HTMLCanvasElement): PintorTinta | null => {
  const webgl = lienzo.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (!webgl) return null;

  const compilar = (tipo: number, codigo: string): WebGLShader | null => {
    const sombreador = webgl.createShader(tipo);
    if (!sombreador) return null;
    webgl.shaderSource(sombreador, codigo);
    webgl.compileShader(sombreador);
    return webgl.getShaderParameter(sombreador, webgl.COMPILE_STATUS) ? sombreador : null;
  };

  const vertices = compilar(webgl.VERTEX_SHADER, SOMBREADOR_DE_VERTICES);
  const tinta = compilar(webgl.FRAGMENT_SHADER, SOMBREADOR_DE_TINTA);
  const programa = webgl.createProgram();
  if (!vertices || !tinta || !programa) return null;
  webgl.attachShader(programa, vertices);
  webgl.attachShader(programa, tinta);
  webgl.linkProgram(programa);
  if (!webgl.getProgramParameter(programa, webgl.LINK_STATUS)) return null;
  webgl.useProgram(programa);

  webgl.bindBuffer(webgl.ARRAY_BUFFER, webgl.createBuffer());
  webgl.bufferData(webgl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), webgl.STATIC_DRAW);
  const posicion = webgl.getAttribLocation(programa, 'posicion');
  webgl.enableVertexAttribArray(posicion);
  webgl.vertexAttribPointer(posicion, 2, webgl.FLOAT, false, 0, 0);
  webgl.clearColor(0, 0, 0, 0);

  const variable = (nombre: string) => webgl.getUniformLocation(programa, nombre);
  const uResolucion = variable('uResolucion');
  const uTiempo = variable('uTiempo');
  const uExpansion = variable('uExpansion');
  const uRadioInicial = variable('uRadioInicial');
  const uRaton = variable('uRaton');
  const uCentro = variable('uCentro');

  return {
    ajustarTamano() {
      const densidad = densidadDePantalla(DENSIDAD_MAXIMA);
      lienzo.width = Math.max(1, Math.floor(lienzo.clientWidth * densidad));
      lienzo.height = Math.max(1, Math.floor(lienzo.clientHeight * densidad));
      webgl.viewport(0, 0, lienzo.width, lienzo.height);
    },
    pintar(estado) {
      webgl.clear(webgl.COLOR_BUFFER_BIT);
      webgl.uniform2f(uResolucion, lienzo.width, lienzo.height);
      webgl.uniform1f(uTiempo, estado.segundos);
      webgl.uniform1f(uExpansion, estado.expansion);
      webgl.uniform1f(uRadioInicial, estado.radioInicial);
      webgl.uniform2f(uRaton, estado.ratonX, estado.ratonY);
      webgl.uniform2f(uCentro, estado.centroX, estado.centroY);
      webgl.drawArrays(webgl.TRIANGLE_STRIP, 0, 4);
    },
  };
};

export const iniciarTintaPortada = (): void => {
  if (movimientoReducido) return;
  const portada = document.querySelector<HTMLElement>('[data-portada]');
  const lienzo = portada?.querySelector<HTMLCanvasElement>('[data-tinta]');
  const tintaSinWebgl = portada?.querySelector<HTMLElement>('[data-tinta-css]');
  const contenido = portada?.querySelector<HTMLElement>('[data-contenido]');
  const frase = portada?.querySelector<HTMLElement>('[data-frase]');
  const indicador = portada?.querySelector<HTMLElement>('[data-indicador]');
  const retrato = portada?.querySelector<HTMLElement>('[data-retrato]');
  const arco = retrato?.querySelector<HTMLElement>('[data-arco]');
  if (!portada || !lienzo || !tintaSinWebgl || !contenido || !frase || !indicador || !retrato || !arco) return;

  const pintor = crearPintorTinta(lienzo);
  if (!pintor) {
    lienzo.hidden = true;
    tintaSinWebgl.hidden = false;
  }

  const estado: EstadoTinta = { expansion: 0, segundos: 0, ratonX: 0, ratonY: 0, centroX: 0.8, centroY: 0.5, radioInicial: 0.2 };
  let portadaFija = false;

  const medirCentroDeLaFoto = (): void => {
    const transformacionActual = retrato.style.transform;
    retrato.style.transform = '';
    const cajaFoto = arco.getBoundingClientRect();
    const cajaLienzo = (lienzo.hidden ? tintaSinWebgl : lienzo).getBoundingClientRect();
    retrato.style.transform = transformacionActual;
    const alto = Math.max(1, cajaLienzo.height);
    const centroXEnPixeles = cajaFoto.left + cajaFoto.width / 2 - cajaLienzo.left;
    const centroYEnPixeles = cajaFoto.top + cajaFoto.height / 2 - cajaLienzo.top;
    estado.centroX = centroXEnPixeles / alto;
    estado.centroY = 1 - centroYEnPixeles / alto;
    estado.radioInicial = (cajaFoto.height * RADIO_INICIAL_RESPECTO_A_FOTO) / alto;
    tintaSinWebgl.style.setProperty('--centro-x', `${(centroXEnPixeles / Math.max(1, cajaLienzo.width)) * 100}%`);
    tintaSinWebgl.style.setProperty('--centro-y', `${(centroYEnPixeles / alto) * 100}%`);
  };

  const elegirModo = (): void => {
    document.body.classList.remove('con-tinta');
    portadaFija = contenido.scrollHeight <= innerHeight + 1;
    document.body.classList.toggle('con-tinta', portadaFija);
    pintor?.ajustarTamano();
    medirCentroDeLaFoto();
  };

  let temporizadorRedimension = 0;
  let anchoMedido = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === anchoMedido) return;
    anchoMedido = innerWidth;
    clearTimeout(temporizadorRedimension);
    temporizadorRedimension = window.setTimeout(elegirModo, 150);
  });
  elegirModo();
  document.fonts.ready
    .then(() => {
      if (scrollY === 0) elegirModo();
    })
    .catch(() => undefined);

  let portadaVisible = true;
  new IntersectionObserver(([entrada]) => {
    portadaVisible = entrada?.isIntersecting ?? false;
    if (!portadaVisible) delete document.body.dataset['tinta'];
  }).observe(portada);

  let progreso = 0;

  const animarPortadaFija = (): void => {
    const salidaContenido = limitar((progreso - 0.1) / 0.24);
    contenido.style.opacity = String(1 - salidaContenido);
    contenido.style.transform = `translateY(${-salidaContenido * 60}px)`;
    const aparicionFrase = limitar((progreso - 0.66) / 0.16);
    frase.style.opacity = String(aparicionFrase);
    frase.style.setProperty('--subida', `${(1 - aparicionFrase) * 40}px`);
    retrato.style.transform = `translate(${estado.ratonX * -14}px, ${estado.ratonY * -10 - progreso * 120}px) rotate(${estado.ratonX * -2}deg)`;
    if (progreso > 0.62) document.body.dataset['tinta'] = 'cubre';
    else delete document.body.dataset['tinta'];
  };

  const animarPortadaLibre = (): void => {
    const salidaContenido = limitar((progreso - 0.12) / 0.4);
    contenido.style.opacity = String(1 - salidaContenido);
    contenido.style.transform = '';
    frase.style.opacity = '0';
    retrato.style.transform = `translate(${estado.ratonX * -14}px, ${estado.ratonY * -10}px)`;
  };

  alFotograma((instante) => {
    if (!portadaVisible) return;
    const caja = portada.getBoundingClientRect();
    const recorrido = portadaFija ? caja.height - innerHeight : caja.height;
    progreso = acercar(progreso, limitar(-caja.top / Math.max(1, recorrido)), SUAVIZADO_SCROLL);
    if (raton.detectado) {
      estado.ratonX = acercar(estado.ratonX, raton.x / innerWidth - 0.5, SUAVIZADO_RATON);
      estado.ratonY = acercar(estado.ratonY, raton.y / innerHeight - 0.5, SUAVIZADO_RATON);
    }

    estado.expansion = portadaFija
      ? suavizarCurva(limitar((progreso - 0.1) / 0.62))
      : suavizarCurva(limitar(progreso * 1.15));
    estado.segundos = instante / 1000;
    indicador.style.opacity = String(1 - limitar(progreso / 0.06));

    if (portadaFija) animarPortadaFija();
    else animarPortadaLibre();

    if (pintor) pintor.pintar(estado);
    else tintaSinWebgl.style.setProperty('--expansion', String(estado.expansion));
  });
};
