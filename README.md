# Ainhoa Lara · Portfolio

Portfolio personal y currículum online.

## Tecnologías

- [Astro](https://astro.build) 7 con TypeScript en modo estricto
- WebGL para la transición de tinta de la portada
- [Lenis](https://lenis.darkroom.engineering) para el scroll con inercia
- Fraunces y Hanken Grotesk, servidas desde el propio proyecto con Fontsource
- [Vitest](https://vitest.dev) para las pruebas

## Requisitos

- Node.js 22.23 o superior
- npm 9.6 o superior

## Puesta en marcha

```bash
git clone <url-del-repositorio>
cd <nombre-del-repositorio>
npm install
npm run dev
```

La web queda disponible en `http://localhost:4321`.

## Comandos

| Comando           | Qué hace                                                    |
| ----------------- | ----------------------------------------------------------- |
| `npm run dev`     | Arranca el servidor de desarrollo con recarga automática    |
| `npm run build`   | Comprueba los tipos y genera la web final en `dist/`        |
| `npm run preview` | Sirve la versión generada en `dist/` tal como se publicaría |
| `npm run check`   | Comprueba los tipos de TypeScript y de los componentes      |
| `npm test`        | Ejecuta las pruebas                                         |

## Estructura

```
src/
  componentes/   Una pieza por sección: portada, proyecto, experiencia, habilidades,
                 formación, contacto, cabecera y cursor
  contenido/     Todos los textos de la web
    es.ts        Textos en español
    en.ts        Textos en inglés, con la misma estructura
    datos.ts     Datos que no cambian con el idioma (email, enlaces, tecnologías)
    tipos.ts     Forma que deben tener los textos de cada idioma
  estilos/       Variables de color y tipografía, y estilos compartidos
  imagenes/      Foto y capturas, que Astro optimiza al compilar
  layouts/       Plantilla base de todas las páginas
  pages/         Rutas: / (español), /en/ (inglés) y la página 404
  scripts/       Un archivo por efecto (tinta, entradas, cursor, inercia...)
public/          Archivos que se sirven tal cual (favicon y textura de papel)
tests/           Pruebas del contenido
```

## Cambiar los textos

Ningún texto visible está escrito en los componentes: todos salen de `src/contenido/`. Para cambiar uno, edítalo en `es.ts` y su traducción en `en.ts`.

Las pruebas comprueban que los dos idiomas tienen exactamente la misma estructura y que ningún texto queda vacío. Si añades un texto en un idioma y te olvidas del otro, `npm test` falla.

## Accesibilidad

- Si el sistema tiene activado "reducir movimiento", las animaciones se desactivan y el contenido aparece entero desde el principio.
- Sin JavaScript, la web se ve completa.
- Se puede recorrer entera con el teclado, con el foco siempre visible y un enlace para saltar al contenido.
- En pantallas táctiles se desactivan los efectos que dependen del ratón.

## Seguridad

- Política de seguridad de contenido (CSP) estricta, generada por Astro con la huella de cada script y estilo.
- Sin scripts ni estilos en línea en el HTML.
- Sin recursos de terceros, rastreadores ni cookies.
- No hay formularios ni se guardan datos de los visitantes.
