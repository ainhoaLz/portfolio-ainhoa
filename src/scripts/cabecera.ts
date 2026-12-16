const DESPLAZAMIENTO_PARA_FONDO = 40;

export const iniciarCabecera = (): void => {
  const cabecera = document.querySelector<HTMLElement>('[data-cabecera]');
  const portada = document.querySelector<HTMLElement>('[data-portada]');
  if (!cabecera || !portada) return;
  const seccionesOscuras = [...document.querySelectorAll<HTMLElement>('[data-oscuro]')];
  let desplazamientoAnterior = scrollY;

  const estaSobreSeccionOscura = (): boolean => {
    const centroCabecera = cabecera.offsetHeight / 2;
    return seccionesOscuras.some((seccion) => {
      const caja = seccion.getBoundingClientRect();
      return caja.top < centroCabecera && caja.bottom > centroCabecera;
    });
  };

  const actualizar = (): void => {
    const finDePortada = portada.offsetTop + portada.offsetHeight - innerHeight;
    const bajando = scrollY > desplazamientoAnterior;
    desplazamientoAnterior = scrollY;
    cabecera.classList.toggle('escondida', bajando && scrollY > Math.max(finDePortada, innerHeight / 2));
    cabecera.classList.toggle('con-fondo', scrollY > Math.max(finDePortada, DESPLAZAMIENTO_PARA_FONDO));
    cabecera.classList.toggle('sobre-oscuro', estaSobreSeccionOscura() || document.body.dataset['tinta'] === 'cubre');
  };

  addEventListener('scroll', actualizar, { passive: true });
  new MutationObserver(actualizar).observe(document.body, { attributes: true, attributeFilter: ['data-tinta'] });
  actualizar();
};
