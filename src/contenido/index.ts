import { en } from './en';
import { es } from './es';
import type { Contenido, Idioma } from './tipos';

export const contenidos: Record<Idioma, Contenido> = { es, en };

export const rutas: Record<Idioma, string> = { es: '/', en: '/en/' };

export const otroIdioma = (idioma: Idioma): Idioma => (idioma === 'es' ? 'en' : 'es');

export { datos } from './datos';
export type { Contenido, Idioma } from './tipos';
