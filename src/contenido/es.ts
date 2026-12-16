import type { Contenido } from './tipos';

export const es: Contenido = {
  meta: {
    titulo: 'Ainhoa Lara · Ingeniera de software',
    descripcion:
      'Portfolio de Ainhoa Lara, ingeniera informática con experiencia en automatización de CRM y desarrollo web full stack con Laravel y React.',
  },
  navegacion: {
    etiqueta: 'Navegación principal',
    proyecto: 'Proyecto',
    experiencia: 'Experiencia',
    habilidades: 'Habilidades',
    contacto: 'Contacto',
    cambiarIdioma: 'Ver en inglés',
    saltarAlContenido: 'Saltar al contenido',
    menu: 'Menú',
    cerrarMenu: 'Cerrar',
  },
  noEncontrada: {
    titulo: 'Página no encontrada · Ainhoa Lara',
    fraseLinea1: 'Esta página se ha',
    fraseLinea2: 'quedado sin tinta.',
    texto: 'La dirección no existe o ha cambiado.',
    volver: 'Volver a la portada',
  },
  cursor: {
    ver: 'ver',
    ir: 'ir',
    hola: 'hola',
    pedir: 'pedir',
    ampliar: 'ampliar',
  },
  portada: {
    disponibilidad: 'Disponible para incorporarme · Pamplona o remoto',
    titular: 'Ingeniera de software',
    resumen:
      'Ingeniera Informática con experiencia en automatización de CRM y desarrollo web full stack con Laravel y React.',
    verProyecto: 'Ver proyecto',
    contactar: 'Contactar',
    desliza: 'Desliza',
    sello: 'Ingeniera de software · Pamplona · ',
    fotoAlt: 'Retrato de Ainhoa Lara',
    fraseLinea1: 'Un proyecto,',
    fraseLinea2: 'de principio a fin.',
    fraseDetalle: 'Trabajo de Fin de Grado · 2026',
  },
  proyecto: {
    capitulo: 'Proyecto destacado',
    tituloLinea1: 'Marketplace SaaS',
    tituloLinea2: 'de transporte',
    entradilla:
      'Mi Trabajo de Fin de Grado: una aplicación web multiempresa para publicar cargas y asignarlas a vehículos y conductores.',
    ficha: {
      nota: 'Nota',
      notaValor: '9,5',
      notaSobre: '/ 10',
      contexto: 'Contexto',
      contextoTexto: ['Trabajo de Fin de Grado', 'Ingeniería Informática, UPNA'],
      anio: 'Año',
      tecnologias: 'Tecnologías',
    },
    privadoAntes: 'Código disponible ',
    privadoEnlace: 'bajo petición',
    privadoDespues: '.',
    presentacion:
      'Las empresas de transporte necesitan publicar las cargas que tienen pendientes y decidir qué vehículo y qué conductor se encarga de cada una. La aplicación reúne ese trabajo en un único sitio, y cada empresa lo hace dentro de su propio espacio, sin ver los datos de las demás.',
    decisionesTitulo: 'Decisiones técnicas',
    decisiones: [
      {
        titulo: 'Una base de datos por empresa',
        texto:
          'Cada empresa trabaja en su propia base de datos. Una consulta mal escrita no puede mezclar los datos de dos clientes, y una base central solo guarda qué empresas existen.',
      },
      {
        titulo: 'Módulos con arquitectura hexagonal',
        texto:
          'El código se reparte en cinco módulos de negocio. En cada uno, las reglas viven en el dominio y no dependen de Laravel, así que se pueden probar sin base de datos.',
      },
      {
        titulo: 'Laravel y React sin API intermedia',
        texto:
          'Inertia.js conecta los controladores de Laravel con páginas de React. La interfaz funciona como una aplicación de una sola página sin mantener una API aparte.',
      },
    ],
    diagrama: {
      alt: 'Arquitectura: capas hexagonales y una base de datos por empresa',
      infraestructura: 'Infraestructura',
      infraestructuraDetalle: 'Laravel · Eloquent · Inertia.js',
      aplicacion: 'Aplicación',
      aplicacionDetalle: 'Casos de uso',
      dominio: 'Dominio',
      modulos: ['Cargas', 'Vehículos', 'Planificación', 'Marketplace', 'Geografía'],
      central: 'BD central',
      empresa: 'Empresa',
      aislamiento: 'Una base de datos aislada por empresa',
      pie: 'Las capas de cada módulo y cómo se reparten los datos entre empresas.',
    },
    capturas: [
      {
        alt: 'Pantalla de cargas de la aplicación: formulario para publicar una carga y tabla con las cargas pendientes, su peso, origen, destino, hora de recogida y duración.',
        pie: 'Publicación de cargas desde el panel de la empresa.',
      },
      {
        alt: 'Plan semanal de un vehículo: de lunes a miércoles tiene una carga asignada cada día, con su ruta, peso y duración.',
        pie: 'Plan semanal de un vehículo con las cargas asignadas a cada día.',
      },
    ],
    figura: 'Fig.',
    ampliar: 'Ampliar',
    cerrar: 'Cerrar',
  },
  experiencia: {
    capitulo: 'Experiencia',
    puestos: [
      {
        puesto: 'Programadora CRM en prácticas',
        empresa: 'Veridas',
        fechas: 'Ago 2025 – Feb 2026',
        tareas: [
          'Automatizaciones y flujos de trabajo en HubSpot y Zoho CRM.',
          'Automatización de hojas de cálculo con Google Apps Script.',
        ],
      },
    ],
    otraTitulo: 'Otra experiencia',
    otra: {
      puesto: 'Camarera',
      empresa: 'Bodas, eventos y restaurante',
      fechas: '2023 – 2026',
      tareas: ['Trabajo en equipo y trato con el cliente en momentos de mucha carga.'],
    },
  },
  habilidades: {
    capitulo: 'Habilidades',
    grupos: [
      { nombre: 'Lenguajes', elementos: ['PHP', 'JavaScript', 'Java', 'Python', 'C', 'SQL'] },
      { nombre: 'Frameworks', elementos: ['Laravel', 'React', 'Inertia.js', 'Tailwind CSS'] },
      { nombre: 'CRM y automatización', elementos: ['HubSpot', 'Zoho CRM', 'Apps Script'] },
      { nombre: 'Herramientas', elementos: ['Git', 'Docker', 'DDD'] },
    ],
  },
  formacion: {
    capitulo: 'Formación e idiomas',
    estudios: {
      titulo: 'Grado en Ingeniería Informática',
      centro: 'Universidad Pública de Navarra (UPNA)',
      fechas: '2022 – 2026',
      detalle: 'Mención en Ingeniería del Software',
    },
    idiomasTitulo: 'Idiomas',
    idiomas: [
      { idioma: 'Español', nivel: 'Nativo', certificado: 'Lengua materna' },
      { idioma: 'Inglés', nivel: 'C1', certificado: 'Cambridge' },
      { idioma: 'Euskera', nivel: 'C1', certificado: 'EOIDNA' },
    ],
  },
  contacto: {
    capitulo: 'Contacto',
    fraseLinea1: '¿Construimos algo',
    fraseLinea2: 'juntos?',
    email: 'Email',
    copiar: 'Copiar',
    copiado: 'Copiado',
    linkedin: 'LinkedIn',
    pie: 'Ainhoa Lara · Pamplona',
  },
};
