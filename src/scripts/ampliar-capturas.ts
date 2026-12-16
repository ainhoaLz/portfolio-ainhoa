import { pausarInercia } from './inercia';

const bloquearDesplazamiento = (bloquear: boolean): void => {
  document.documentElement.style.overflow = bloquear ? 'hidden' : '';
  document.body.classList.toggle('ampliando', bloquear);
  pausarInercia(bloquear);
};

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
      ampliacion.showModal();
      bloquearDesplazamiento(true);
    });
    ampliacion.addEventListener('close', () => bloquearDesplazamiento(false));
    ampliacion.addEventListener('click', (evento) => {
      if (evento.target === ampliacion) ampliacion.close();
    });
    ampliacion.querySelector('[data-cerrar]')?.addEventListener('click', () => ampliacion.close());
  });
};
