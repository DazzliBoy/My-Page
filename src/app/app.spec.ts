import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { App } from './app';
import { I18nService } from './core/i18n.service';
import { provideIcons } from './core/icons';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideIcons()],
    }).compileComponents();
  });

  it('renderiza todas las secciones', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    for (const id of ['inicio', 'sobre-mi', 'stack', 'proyectos', 'contacto']) {
      expect(el.querySelector(`section#${id}`)).not.toBeNull();
    }
  });

  it('cambia los textos al cambiar de idioma', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Hola, soy');

    TestBed.inject(I18nService).toggle();
    await fixture.whenStable();
    expect(el.querySelector('h1')?.textContent).toContain("Hi, I'm");
  });
});
