import { pausarInercia } from './inercia';

export const bloquearPagina = (bloquear: boolean): void => {
  document.documentElement.style.overflow = bloquear ? 'hidden' : '';
  document.body.classList.toggle('ventana-abierta', bloquear);
  pausarInercia(bloquear);
};

export const abrirVentana = (ventana: HTMLDialogElement): void => {
  ventana.showModal();
  bloquearPagina(true);
};

export const prepararCierre = (ventana: HTMLDialogElement): void => {
  ventana.addEventListener('close', () => bloquearPagina(false));
  ventana.addEventListener('click', (evento) => {
    if (evento.target === ventana) ventana.close();
  });
};
