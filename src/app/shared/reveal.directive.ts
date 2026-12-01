import { Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/**
 * Hace aparecer el elemento con un fade-in al entrar en pantalla.
 * Solo actúa en el navegador: el HTML prerenderizado se ve completo aunque no cargue JS.
 *
 * Uso: `<div appReveal [revealDelay]="100">`
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective {
  /** Retraso en milisegundos antes de animar. */
  readonly revealDelay = input(0);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

    afterNextRender(() => {
      if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      el.classList.add('reveal');
      el.style.transitionDelay = `${this.revealDelay()}ms`;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            el.classList.add('revealed');
            observer.disconnect();
          }
        },
        { threshold: 0.15 },
      );
      observer.observe(el);
    });
  }
}
