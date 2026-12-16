const TIEMPO_DE_CONFIRMACION = 2000;

export const iniciarCopiarEmail = (): void => {
  document.querySelectorAll<HTMLButtonElement>('[data-copiar-email]').forEach((boton) => {
    const etiqueta = boton.querySelector<HTMLElement>('[data-etiqueta-boton]');
    const aviso = boton.parentElement?.querySelector<HTMLElement>('[data-aviso-copiado]');
    const { copiarEmail = '', textoCopiar = '', textoCopiado = '' } = boton.dataset;
    let temporizador = 0;

    const mostrarEstado = (copiado: boolean): void => {
      if (etiqueta) etiqueta.textContent = copiado ? textoCopiado : textoCopiar;
      if (aviso) aviso.textContent = copiado ? textoCopiado : '';
      boton.classList.toggle('hecho', copiado);
    };

    boton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copiarEmail);
      } catch {
        return;
      }
      mostrarEstado(true);
      clearTimeout(temporizador);
      temporizador = window.setTimeout(() => mostrarEstado(false), TIEMPO_DE_CONFIRMACION);
    });
  });
};
