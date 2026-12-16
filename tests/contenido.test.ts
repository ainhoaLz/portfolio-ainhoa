import { describe, expect, it } from 'vitest';
import { contenidos, type Idioma } from '@/contenido';

const forma = (valor: unknown): unknown => {
  if (Array.isArray(valor)) return valor.map(forma);
  if (valor !== null && typeof valor === 'object') {
    return Object.fromEntries(
      Object.entries(valor)
        .sort(([claveA], [claveB]) => claveA.localeCompare(claveB))
        .map(([clave, contenido]) => [clave, forma(contenido)]),
    );
  }
  return typeof valor;
};

const textosConRuta = (valor: unknown, ruta = ''): [string, unknown][] => {
  if (Array.isArray(valor)) return valor.flatMap((elemento, posicion) => textosConRuta(elemento, `${ruta}[${posicion}]`));
  if (valor !== null && typeof valor === 'object') {
    return Object.entries(valor).flatMap(([clave, contenido]) =>
      textosConRuta(contenido, ruta ? `${ruta}.${clave}` : clave),
    );
  }
  return [[ruta, valor]];
};

const idiomas = Object.keys(contenidos) as Idioma[];

describe('contenido', () => {
  it('el inglés tiene la misma estructura que el español', () => {
    expect(forma(contenidos.en)).toEqual(forma(contenidos.es));
  });

  it.each(idiomas)('ningún texto está vacío en %s', (idioma) => {
    const rutasVacias = textosConRuta(contenidos[idioma])
      .filter(([, texto]) => typeof texto !== 'string' || texto.trim() === '')
      .map(([ruta]) => ruta);
    expect(rutasVacias).toEqual([]);
  });
});
