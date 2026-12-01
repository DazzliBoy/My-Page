import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { I18nService } from '../../core/i18n.service';
import { GITHUB_URL, LINKEDIN_URL } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  imports: [MatButtonModule, MatIconModule],
  template: `
    <footer>
      <div class="container inner">
        <p>
          © {{ year }} Sebastian Ramos </p>
        <div class="links">
          <a mat-icon-button [href]="githubUrl" target="_blank" rel="noopener" aria-label="GitHub">
            <mat-icon svgIcon="github" />
          </a>
          <a mat-icon-button [href]="linkedinUrl" target="_blank" rel="noopener" aria-label="LinkedIn">
            <mat-icon svgIcon="linkedin" />
          </a>
          <a mat-icon-button href="#inicio" [attr.aria-label]="i18n.t({ es: 'Volver arriba', en: 'Back to top' })">
            <mat-icon>arrow_upward</mat-icon>
          </a>
        </div>
      </div>
    </footer>
  `,
  styles: `
    footer {
      border-top: 1px solid var(--mat-sys-outline-variant);
      padding-block: 1.5rem;
      color: var(--mat-sys-on-surface-variant);
    }
    .inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
    p {
      margin: 0;
      font: var(--mat-sys-body-medium);
    }
    .links {
      display: flex;
      gap: 0.25rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly i18n = inject(I18nService);
  protected readonly year = new Date().getFullYear();
  protected readonly githubUrl = GITHUB_URL;
  protected readonly linkedinUrl = LINKEDIN_URL;
}
