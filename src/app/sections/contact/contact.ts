import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { I18nService } from '../../core/i18n.service';
import { CONTACT_EMAIL, FORMSPREE_URL, GITHUB_URL, LINKEDIN_URL } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    RevealDirective,
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly i18n = inject(I18nService);
  private readonly http = inject(HttpClient);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly email = CONTACT_EMAIL;
  protected readonly githubUrl = GITHUB_URL;
  protected readonly linkedinUrl = LINKEDIN_URL;
  protected readonly sending = signal(false);

  // Los nombres de los campos son los que recibe Formspree.
  protected readonly form = inject(NonNullableFormBuilder).group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    mensaje: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
  });

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.sending.set(true);

    this.http
      .post(FORMSPREE_URL, this.form.getRawValue(), {
        headers: new HttpHeaders({ Accept: 'application/json' }),
      })
      .subscribe({
        next: () => {
          this.sending.set(false);
          this.form.reset();
          this.notify(
            { es: '✅ ¡Mensaje enviado con éxito!', en: '✅ Message sent successfully!' },
            'snack-success',
          );
        },
        error: () => {
          this.sending.set(false);
          this.notify(
            {
              es: '❌ No se pudo enviar el mensaje. Intenta más tarde.',
              en: '❌ The message could not be sent. Please try again later.',
            },
            'snack-error',
          );
        },
      });
  }

  private notify(message: { es: string; en: string }, panelClass: string): void {
    this.snackBar.open(this.i18n.t(message), this.i18n.t({ es: 'Cerrar', en: 'Close' }), {
      duration: 5000,
      panelClass,
    });
  }
}
