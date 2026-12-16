const ALTURA_DE_LECTURA = 0.4;

export const iniciarSelectorIdioma = (): void => {
  const secciones = [...document.querySelectorAll<HTMLElement>('main section[id]')];

  const seccionQueSeEstaLeyendo = (): HTMLElement | undefined =>
    secciones.filter((seccion) => seccion.getBoundingClientRect().top <= innerHeight * ALTURA_DE_LECTURA).at(-1);

  document.querySelectorAll<HTMLAnchorElement>('[data-cambiar-idioma]').forEach((enlace) => {
    const paginaDelOtroIdioma = enlace.getAttribute('href') ?? '/';
    enlace.addEventListener('click', (evento) => {
      const seccion = seccionQueSeEstaLeyendo();
      if (!seccion) return;
      evento.preventDefault();
      location.href = `${paginaDelOtroIdioma}#${seccion.id}`;
    });
  });
};
