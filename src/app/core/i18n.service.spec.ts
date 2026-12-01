import { TestBed } from '@angular/core/testing';
import { DOCUMENT } from '@angular/core';
import { I18nService } from './i18n.service';

describe('I18nService', () => {
  beforeEach(() => localStorage.clear());

  it('usa español por defecto y traduce', () => {
    const i18n = TestBed.inject(I18nService);
    expect(i18n.lang()).toBe('es');
    expect(i18n.t({ es: 'Hola', en: 'Hello' })).toBe('Hola');
  });

  it('alterna el idioma, lo guarda y actualiza <html lang>', () => {
    const i18n = TestBed.inject(I18nService);
    i18n.toggle();
    TestBed.tick();

    expect(i18n.t({ es: 'Hola', en: 'Hello' })).toBe('Hello');
    expect(localStorage.getItem('lang')).toBe('en');
    expect(TestBed.inject(DOCUMENT).documentElement.lang).toBe('en');
  });

  it('restaura el idioma guardado', () => {
    localStorage.setItem('lang', 'en');
    const i18n = TestBed.inject(I18nService);
    i18n.restore();
    expect(i18n.lang()).toBe('en');
  });
});
