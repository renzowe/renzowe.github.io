import { test, expect } from '@playwright/test';
import { textos, tr } from '../../src/i18n/utils';

test('tr devuelve el texto en español', () => {
  expect(tr({ es: 'Hola' }, 'es')).toBe('Hola');
});

test('textos de la portada', () => {
  expect(textos('es').portada.titulo).toBe('Datos que responden preguntas de negocio.');
});

test('los textos del gráfico no llevan datos ni clases', () => {
  for (const grupo of textos('es').graficoAB.grupos) {
    expect(Object.keys(grupo).sort()).toEqual(['detalle', 'etiqueta', 'nombre']);
  }
});
