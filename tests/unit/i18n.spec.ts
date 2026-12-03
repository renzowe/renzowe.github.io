import { test, expect } from '@playwright/test';
import { textos, tr } from '../../src/i18n/utils';
import { proyectos } from '../../src/data/proyectos';

test('tr usa el español si falta el idioma pedido', () => {
  const sinIngles = { es: 'Hola' };
  expect(tr(sinIngles, 'es')).toBe('Hola');
  // Simula un idioma futuro sin traducción
  expect(tr(sinIngles, 'en' as never)).toBe('Hola');
});

test('ningún texto de la interfaz está vacío salvo la presentación pendiente', () => {
  const vacios: string[] = [];
  const recorrer = (valor: unknown, ruta: string) => {
    if (typeof valor === 'string') { if (!valor.trim()) vacios.push(ruta); return; }
    if (valor && typeof valor === 'object') for (const [k, v] of Object.entries(valor)) recorrer(v, `${ruta}.${k}`);
  };
  recorrer(textos('es'), 'es');
  expect(vacios).toEqual(['es.sobreMi.presentacion']);
});

test('todo proyecto tiene título y descripción en español', () => {
  for (const p of proyectos) {
    expect(p.titulo.es.trim(), p.id).not.toBe('');
    expect(p.descripcion.es.trim(), p.id).not.toBe('');
  }
});

test('los textos del gráfico no llevan datos ni clases', () => {
  for (const grupo of textos('es').graficoAB.grupos) {
    expect(Object.keys(grupo).sort()).toEqual(['detalle', 'etiqueta', 'nombre']);
  }
});
