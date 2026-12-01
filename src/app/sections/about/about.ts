import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { I18nService } from '../../core/i18n.service';
import { SKILLS } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [MatCardModule, MatIconModule, RevealDirective],
  template: `
    <section id="sobre-mi" class="section">
      <div class="container">
        <div appReveal>
          <span class="eyebrow">{{ i18n.t({ es: 'Sobre mí', en: 'About me' }) }}</span>
          <h2 class="section-title">{{ i18n.t(title) }}</h2>
          <p class="section-lead">{{ i18n.t(intro) }}</p>
        </div>

        <div class="skills">
          @for (skill of skills; track skill.icon; let i = $index) {
            <mat-card appearance="outlined" class="skill" appReveal [revealDelay]="i * 120">
              <mat-card-content>
                <div class="icon"><mat-icon>{{ skill.icon }}</mat-icon></div>
                <h3>{{ i18n.t(skill.title) }}</h3>
                <p>{{ i18n.t(skill.description) }}</p>
              </mat-card-content>
            </mat-card>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly i18n = inject(I18nService);
  protected readonly skills = SKILLS;
  protected readonly title = {
    es: 'Tecnología al servicio de problemas reales',
    en: 'Technology that solves real problems',
  };
  protected readonly intro = {
    es: 'Soy desarrollador full-stack con experiencia en ciencia de datos, DevOps y arquitectura modular. Me apasiona aplicar la tecnología para resolver desafíos sociales en educación, salud y justicia.',
    en: "I'm a full-stack developer with experience in data science, DevOps, and modular architecture. I'm passionate about applying technology to solve social challenges in education, healthcare, and justice.",
  };
}
