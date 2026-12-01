import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { I18nService } from '../../core/i18n.service';
import { TECH_GROUPS, TECH_STACK } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-stack',
  imports: [MatChipsModule, MatIconModule, RevealDirective],
  templateUrl: './stack.html',
  styleUrl: './stack.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Stack {
  protected readonly i18n = inject(I18nService);

  protected readonly groups = TECH_GROUPS.map((group) => ({
    ...group,
    techs: TECH_STACK.filter((tech) => tech.group === group.id),
  }));
}
