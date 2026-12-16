import { abrirVentana, prepararCierre } from './ventanas';

export const iniciarAmpliarCapturas = (): void => {
  document.querySelectorAll<HTMLButtonElement>('[data-ampliar]').forEach((boton) => {
    const ampliacion = document.getElementById(boton.dataset['ampliar'] ?? '');
    if (!(ampliacion instanceof HTMLDialogElement)) return;
    const imagenGrande = ampliacion.querySelector('img');

    const precargar = (): void => {
      if (imagenGrande) imagenGrande.loading = 'eager';
    };
    boton.addEventListener('pointerenter', precargar, { once: true });
    boton.addEventListener('focus', precargar, { once: true });

    boton.addEventListener('click', () => {
      precargar();
      abrirVentana(ampliacion);
    });
    prepararCierre(ampliacion);
    ampliacion.querySelector('[data-cerrar]')?.addEventListener('click', () => ampliacion.close());
  });
};
