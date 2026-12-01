import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { I18nService } from './core/i18n.service';
import { ThemeService } from './core/theme.service';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Hero } from './sections/hero/hero';
import { Projects } from './sections/projects/projects';
import { Stack } from './sections/stack/stack';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, About, Stack, Projects, Contact, Footer],
  template: `
    <app-header />
    <main>
      <app-hero />
      <app-about />
      <app-stack />
      <app-projects />
      <app-contact />
    </main>
    <app-footer />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  constructor() {
    const i18n = inject(I18nService);
    const theme = inject(ThemeService);

    // Solo en el navegador, después de hidratar el HTML prerenderizado.
    afterNextRender(() => {
      i18n.restore();
      theme.restore();
    });
  }
}
