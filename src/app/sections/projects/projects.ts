import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipListboxChange, MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { I18nService } from '../../core/i18n.service';
import { PROJECT_CATEGORIES, PROJECTS, ProjectCategory } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';

type Filter = ProjectCategory | 'all';

@Component({
  selector: 'app-projects',
  imports: [MatButtonModule, MatCardModule, MatChipsModule, MatIconModule, RevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly i18n = inject(I18nService);
  protected readonly categories = PROJECT_CATEGORIES;

  protected readonly filters: Filter[] = ['all', ...new Set(PROJECTS.map((p) => p.category))];
  protected readonly activeFilter = signal<Filter>('all');

  protected readonly visibleProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  });

  protected filterLabel(filter: Filter): string {
    return this.i18n.t(
      filter === 'all' ? { es: 'Todos', en: 'All' } : PROJECT_CATEGORIES[filter].label,
    );
  }

  protected onFilterChange(event: MatChipListboxChange): void {
    // Si se deselecciona el chip activo, se vuelve a "Todos".
    this.activeFilter.set((event.value as Filter | undefined) ?? 'all');
  }
}
