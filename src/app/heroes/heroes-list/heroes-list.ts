import { Component, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { DragonBallService } from '../dragonball.service';
import { ICharacter, ICharacterDetail } from '../heroes';

@Component({
  selector: 'app-heroes-list',
  standalone: false,
  templateUrl: './heroes-list.html',
})
export class HeroesList implements OnInit {
  private readonly api = inject(DragonBallService);

  // Estado (signals: la app es zoneless, así la vista se actualiza sola)
  readonly heroes = signal<ICharacter[]>([]);
  readonly loading = signal(true);
  readonly error = signal(false);

  readonly search = signal('');
  readonly raceFilter = signal('');
  readonly affiliationFilter = signal('');

  readonly selected = signal<ICharacterDetail | null>(null);
  readonly loadingDetail = signal(false);

  readonly races = computed(() => this.unique(this.heroes().map((h) => h.race)));
  readonly affiliations = computed(() => this.unique(this.heroes().map((h) => h.affiliation)));

  readonly filtered = computed(() => {
    const text = this.search().trim().toLowerCase();
    const race = this.raceFilter();
    const aff = this.affiliationFilter();
    return this.heroes().filter(
      (h) =>
        (!text || h.name.toLowerCase().includes(text)) &&
        (!race || h.race === race) &&
        (!aff || h.affiliation === aff)
    );
  });

  ngOnInit(): void {
    this.loadHeroes();
  }

  loadHeroes(): void {
    this.loading.set(true);
    this.error.set(false);
    this.api.getAllCharacters().subscribe({
      next: (list) => {
        this.heroes.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  openDetail(hero: ICharacter): void {
    // Mostramos de inmediato lo que ya tenemos y completamos con el detalle
    this.selected.set({ ...hero, originPlanet: null, transformations: [] });
    this.loadingDetail.set(true);
    this.api.getCharacter(hero.id).subscribe({
      next: (detail) => {
        this.selected.set(detail);
        this.loadingDetail.set(false);
      },
      error: () => this.loadingDetail.set(false),
    });
  }

  @HostListener('document:keydown.escape')
  closeDetail(): void {
    this.selected.set(null);
  }

  clearFilters(): void {
    this.search.set('');
    this.raceFilter.set('');
    this.affiliationFilter.set('');
  }

  private unique(values: string[]): string[] {
    return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
  }
}
