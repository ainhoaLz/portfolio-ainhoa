import { abrirVentana, bloquearPagina, prepararCierre } from './ventanas';

export const iniciarMenuMovil = (): void => {
  const boton = document.querySelector<HTMLButtonElement>('[data-abrir-menu]');
  const menu = document.getElementById(boton?.dataset['abrirMenu'] ?? '');
  if (!boton || !(menu instanceof HTMLDialogElement)) return;

  const marcarAbierto = (abierto: boolean): void => boton.setAttribute('aria-expanded', String(abierto));

  boton.addEventListener('click', () => {
    abrirVentana(menu);
    marcarAbierto(true);
  });
  prepararCierre(menu);
  menu.addEventListener('close', () => marcarAbierto(false));
  menu.querySelector('[data-cerrar-menu]')?.addEventListener('click', () => menu.close());
  menu.querySelectorAll('[data-enlace-menu]').forEach((enlace) => {
    enlace.addEventListener('click', () => {
      bloquearPagina(false);
      menu.close();
    });
  });
};
