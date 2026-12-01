import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Contact } from './contact';
import { FORMSPREE_URL } from '../../data/portfolio.data';
import { provideIcons } from '../../core/icons';

const snackText = () => document.querySelector('mat-snack-bar-container')?.textContent ?? '';

describe('Contact', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Contact],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideIcons()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  function setup() {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const type = (selector: string, value: string) => {
      const input = el.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    };
    const submit = () => {
      el.querySelector('form')!.dispatchEvent(new Event('submit'));
      fixture.detectChanges();
    };
    return { fixture, el, type, submit };
  }

  it('no envía si el formulario es inválido y muestra errores', () => {
    const { el, submit } = setup();
    submit();

    http.expectNone(FORMSPREE_URL);
    expect(el.querySelectorAll('mat-error').length).toBe(3);
  });

  it('envía los datos a Formspree y muestra el mensaje de éxito', () => {
    const { fixture, el, type, submit } = setup();
    type('#nombre', 'Ana');
    type('#email', 'ana@example.com');
    type('#mensaje', 'Hola, me interesa tu perfil.');
    submit();

    const req = http.expectOne(FORMSPREE_URL);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ nombre: 'Ana', email: 'ana@example.com', mensaje: 'Hola, me interesa tu perfil.' });

    req.flush({ ok: true });
    fixture.detectChanges();
    expect(snackText()).toContain('¡Mensaje enviado con éxito!');
  });

  it('muestra un error si el envío falla', () => {
    const { fixture, type, submit } = setup();
    type('#nombre', 'Ana');
    type('#email', 'ana@example.com');
    type('#mensaje', 'Hola, me interesa tu perfil.');
    submit();

    http.expectOne(FORMSPREE_URL).flush(null, { status: 500, statusText: 'Server Error' });
    fixture.detectChanges();
    expect(snackText()).toContain('No se pudo enviar el mensaje');
  });
});
