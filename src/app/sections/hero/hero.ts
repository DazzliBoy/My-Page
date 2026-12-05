import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { I18nService } from '../../core/i18n.service';
import { CV_FILE, GITHUB_URL, LINKEDIN_URL, PROFILE_PHOTO } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-hero',
  imports: [MatButtonModule, MatIconModule, MatTooltipModule, RevealDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly i18n = inject(I18nService);
  protected readonly photo = PROFILE_PHOTO;
  protected readonly cvFile = CV_FILE;
  protected readonly githubUrl = GITHUB_URL;
  protected readonly linkedinUrl = LINKEDIN_URL;

  protected readonly subtitle = {
    es: 'Desarrollo aplicaciones empresariales con C# y .NET, bases de datos relacionales y frontend en Angular.',
    en: 'I build enterprise applications with C# and .NET, relational databases and Angular frontends.',
  };
}
