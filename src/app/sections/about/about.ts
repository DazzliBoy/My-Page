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
    es: 'Analista Programador y Desarrollador Full Stack',
    en: 'Programmer Analyst and Full Stack Developer',
  };
  // Perfil profesional del CV (public/Sebastian-Ramos-CV.pdf).
  protected readonly intro = {
    es: 'Estudiante de Ingeniería de Software de últimos ciclos (UPC, promedio 17.91) y Analista Programador con experiencia en desarrollo full stack de aplicaciones empresariales. Trabajo con C# y .NET, bases de datos relacionales e infraestructura de servidores, y tengo base en frontend con Angular y diseño de interfaces. Busco seguir aportando valor en proyectos de alto impacto aplicando arquitectura de software, buenas prácticas y metodologías ágiles.',
    en: "Final-year Software Engineering student (UPC, GPA 17.91/20) and Programmer Analyst with experience in full stack development of enterprise applications. I work with C# and .NET, relational databases and server infrastructure, and I have a foundation in frontend with Angular and interface design. I'm looking to keep adding value to high-impact projects by applying software architecture, best practices and agile methodologies.",
  };
}
