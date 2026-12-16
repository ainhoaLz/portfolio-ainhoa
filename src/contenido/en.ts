import type { Contenido } from './tipos';

export const en: Contenido = {
  meta: {
    titulo: 'Ainhoa Lara · Software Engineer',
    descripcion:
      'Portfolio of Ainhoa Lara, computer engineer with experience in CRM automation and full stack web development with Laravel and React.',
  },
  navegacion: {
    etiqueta: 'Main navigation',
    proyecto: 'Project',
    experiencia: 'Experience',
    habilidades: 'Skills',
    contacto: 'Contact',
    cambiarIdioma: 'Ver en español',
    saltarAlContenido: 'Skip to content',
    menu: 'Menu',
    cerrarMenu: 'Close',
  },
  noEncontrada: {
    titulo: 'Page not found · Ainhoa Lara',
    fraseLinea1: 'This page has',
    fraseLinea2: 'run out of ink.',
    texto: 'The address does not exist or has changed.',
    volver: 'Back to the home page',
  },
  cursor: {
    ver: 'view',
    ir: 'go',
    hola: 'hello',
    pedir: 'ask',
    ampliar: 'zoom',
  },
  portada: {
    disponibilidad: 'Open to work · Pamplona or remote',
    titular: 'Software engineer',
    resumen:
      'Computer engineer with experience in CRM automation and full stack web development with Laravel and React.',
    verProyecto: 'See project',
    contactar: 'Get in touch',
    desliza: 'Scroll',
    sello: 'Software engineer · Pamplona · ',
    fotoAlt: 'Portrait of Ainhoa Lara',
    fraseLinea1: 'One project,',
    fraseLinea2: 'start to finish.',
    fraseDetalle: 'Final Degree Project · 2026',
  },
  proyecto: {
    capitulo: 'Featured project',
    tituloLinea1: 'Transport SaaS',
    tituloLinea2: 'marketplace',
    entradilla:
      'My Final Degree Project: a multi-company web application to publish loads and assign them to vehicles and drivers.',
    ficha: {
      nota: 'Grade',
      notaValor: '9.5',
      notaSobre: '/ 10',
      contexto: 'Context',
      contextoTexto: ['Final Degree Project', 'Computer Engineering, UPNA'],
      anio: 'Year',
      tecnologias: 'Technologies',
    },
    privadoAntes: 'Code available ',
    privadoEnlace: 'on request',
    privadoDespues: '.',
    presentacion:
      'Transport companies need to publish their pending loads and decide which vehicle and which driver takes care of each one. The application brings that work together in a single place, and each company does it within its own space, without seeing anyone else’s data.',
    decisionesTitulo: 'Technical decisions',
    decisiones: [
      {
        titulo: 'One database per company',
        texto:
          'Each company works in its own database. A badly written query cannot mix the data of two clients, and a central database only stores which companies exist.',
      },
      {
        titulo: 'Modules with hexagonal architecture',
        texto:
          'The code is split into five business modules. In each one, the rules live in the domain and do not depend on Laravel, so they can be tested without a database.',
      },
      {
        titulo: 'Laravel and React with no API in between',
        texto:
          'Inertia.js connects Laravel controllers with React pages. The interface works as a single page application without maintaining a separate API.',
      },
    ],
    diagrama: {
      alt: 'Architecture: hexagonal layers and one database per company',
      infraestructura: 'Infrastructure',
      infraestructuraDetalle: 'Laravel · Eloquent · Inertia.js',
      aplicacion: 'Application',
      aplicacionDetalle: 'Use cases',
      dominio: 'Domain',
      modulos: ['Loads', 'Vehicles', 'Planning', 'Marketplace', 'Geography'],
      central: 'Central DB',
      empresa: 'Company',
      aislamiento: 'One isolated database per company',
      pie: 'The layers of each module and how data is split between companies.',
    },
    capturas: [
      {
        alt: 'Loads screen of the application: form to publish a load and a table with pending loads, their weight, origin, destination, pickup time and duration.',
        pie: 'Publishing loads from the company dashboard.',
      },
      {
        alt: 'Weekly plan for a vehicle: from Monday to Wednesday it has one load assigned each day, with its route, weight and duration.',
        pie: 'Weekly plan for a vehicle with the loads assigned to each day.',
      },
    ],
    figura: 'Fig.',
    ampliar: 'Enlarge',
    cerrar: 'Close',
  },
  experiencia: {
    capitulo: 'Experience',
    puestos: [
      {
        puesto: 'CRM Developer Intern',
        empresa: 'Veridas',
        fechas: 'Aug 2025 – Feb 2026',
        tareas: [
          'Automations and workflows in HubSpot and Zoho CRM.',
          'Spreadsheet automation with Google Apps Script.',
        ],
      },
    ],
    otraTitulo: 'Other experience',
    otra: {
      puesto: 'Waitress',
      empresa: 'Weddings, events and restaurant',
      fechas: '2023 – 2026',
      tareas: ['Teamwork and customer service under heavy workload.'],
    },
  },
  habilidades: {
    capitulo: 'Skills',
    grupos: [
      { nombre: 'Languages', elementos: ['PHP', 'JavaScript', 'Java', 'Python', 'C', 'SQL'] },
      { nombre: 'Frameworks', elementos: ['Laravel', 'React', 'Inertia.js', 'Tailwind CSS'] },
      { nombre: 'CRM and automation', elementos: ['HubSpot', 'Zoho CRM', 'Apps Script'] },
      { nombre: 'Tools', elementos: ['Git', 'Docker', 'DDD'] },
    ],
  },
  formacion: {
    capitulo: 'Education and languages',
    estudios: {
      titulo: 'Bachelor’s Degree in Computer Engineering',
      centro: 'Public University of Navarre (UPNA)',
      fechas: '2022 – 2026',
      detalle: 'Software Engineering specialisation',
    },
    idiomasTitulo: 'Languages',
    idiomas: [
      { idioma: 'Spanish', nivel: 'Native', certificado: 'Mother tongue' },
      { idioma: 'English', nivel: 'C1', certificado: 'Cambridge' },
      { idioma: 'Basque', nivel: 'C1', certificado: 'EOIDNA' },
    ],
  },
  contacto: {
    capitulo: 'Contact',
    fraseLinea1: 'Shall we build',
    fraseLinea2: 'something together?',
    email: 'Email',
    copiar: 'Copy',
    copiado: 'Copied',
    linkedin: 'LinkedIn',
    pie: 'Ainhoa Lara · Pamplona',
  },
};
