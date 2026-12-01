import { DOCUMENT, Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const STORAGE_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly isDark = signal(false);

  /** Sincroniza el estado con la clase que ya aplicó el script inline de index.html. */
  restore(): void {
    if (!this.isBrowser) return;
    this.isDark.set(this.root.classList.contains('dark'));
  }

  toggle(): void {
    const dark = !this.isDark();
    this.isDark.set(dark);
    this.root.classList.toggle('dark', dark);
    if (this.isBrowser) {
      localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
    }
  }
}
