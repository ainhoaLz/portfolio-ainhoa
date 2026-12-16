export type Idioma = 'es' | 'en';

interface Decision {
  titulo: string;
  texto: string;
}

interface Captura {
  alt: string;
  pie: string;
}

interface Puesto {
  puesto: string;
  empresa: string;
  fechas: string;
  tareas: string[];
}

interface GrupoHabilidades {
  nombre: string;
  elementos: string[];
}

interface IdiomaHablado {
  idioma: string;
  nivel: string;
  certificado: string;
}

export interface Contenido {
  meta: {
    titulo: string;
    descripcion: string;
  };
  navegacion: {
    etiqueta: string;
    proyecto: string;
    experiencia: string;
    habilidades: string;
    contacto: string;
    cambiarIdioma: string;
    saltarAlContenido: string;
    menu: string;
    cerrarMenu: string;
  };
  noEncontrada: {
    titulo: string;
    fraseLinea1: string;
    fraseLinea2: string;
    texto: string;
    volver: string;
  };
  cursor: {
    ver: string;
    ir: string;
    hola: string;
    pedir: string;
    ampliar: string;
  };
  portada: {
    disponibilidad: string;
    titular: string;
    resumen: string;
    verProyecto: string;
    contactar: string;
    desliza: string;
    sello: string;
    fotoAlt: string;
    fraseLinea1: string;
    fraseLinea2: string;
    fraseDetalle: string;
  };
  proyecto: {
    capitulo: string;
    tituloLinea1: string;
    tituloLinea2: string;
    entradilla: string;
    ficha: {
      nota: string;
      notaValor: string;
      notaSobre: string;
      contexto: string;
      contextoTexto: string[];
      anio: string;
      tecnologias: string;
    };
    privadoAntes: string;
    privadoEnlace: string;
    privadoDespues: string;
    presentacion: string;
    decisionesTitulo: string;
    decisiones: Decision[];
    diagrama: {
      alt: string;
      infraestructura: string;
      infraestructuraDetalle: string;
      aplicacion: string;
      aplicacionDetalle: string;
      dominio: string;
      modulos: string[];
      central: string;
      empresa: string;
      aislamiento: string;
      pie: string;
    };
    capturas: Captura[];
    figura: string;
    ampliar: string;
    cerrar: string;
  };
  experiencia: {
    capitulo: string;
    puestos: Puesto[];
    otraTitulo: string;
    otra: Puesto;
  };
  habilidades: {
    capitulo: string;
    grupos: GrupoHabilidades[];
  };
  formacion: {
    capitulo: string;
    estudios: {
      titulo: string;
      centro: string;
      fechas: string;
      detalle: string;
    };
    idiomasTitulo: string;
    idiomas: IdiomaHablado[];
  };
  contacto: {
    capitulo: string;
    fraseLinea1: string;
    fraseLinea2: string;
    email: string;
    copiar: string;
    copiado: string;
    linkedin: string;
    pie: string;
  };
}
