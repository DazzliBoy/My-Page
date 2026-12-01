import { DOCUMENT, Injectable, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Lang = 'es' | 'en';

/** Texto disponible en todos los idiomas soportados. */
export type Translatable = Record<Lang, string>;

const STORAGE_KEY = 'lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /** Idioma activo. Los templates que lo leen se actualizan solos al cambiar. */
  readonly lang = signal<Lang>('es');

  constructor() {
    effect(() => {
      const lang = this.lang();
      this.document.documentElement.lang = lang;
      if (this.isBrowser) {
        localStorage.setItem(STORAGE_KEY, lang);
      }
    });
  }

  /** Carga el idioma guardado. Se llama tras la hidratación para no desincronizar el HTML prerenderizado. */
  restore(): void {
    if (!this.isBrowser) return;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') {
      this.lang.set(saved);
    }
  }

  toggle(): void {
    this.lang.update((lang) => (lang === 'es' ? 'en' : 'es'));
  }

  t(text: Translatable): string {
    return text[this.lang()];
  }
}
