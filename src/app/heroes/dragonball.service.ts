import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, map, of, switchMap } from 'rxjs';
import { ICharacter, ICharacterDetail, IPage } from './heroes';

@Injectable({ providedIn: 'root' })
export class DragonBallService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://dragonball-api.com/api';

  /**
   * Trae TODOS los personajes. La API pagina de 10 en 10 por defecto,
   * así que pedimos páginas grandes y, si aún faltan, pedimos las restantes.
   */
  getAllCharacters(): Observable<ICharacter[]> {
    const limit = 100;
    return this.getPage(1, limit).pipe(
      switchMap((first) => {
        const totalPages = first.meta.totalPages;
        if (totalPages <= 1) {
          return of(first.items);
        }
        const rest = Array.from({ length: totalPages - 1 }, (_, i) =>
          this.getPage(i + 2, limit)
        );
        return forkJoin(rest).pipe(
          map((pages) => [first, ...pages].flatMap((p) => p.items))
        );
      })
    );
  }

  /** Un personaje con su planeta de origen y sus transformaciones. */
  getCharacter(id: number): Observable<ICharacterDetail> {
    return this.http.get<ICharacterDetail>(`${this.baseUrl}/characters/${id}`);
  }

  private getPage(page: number, limit: number): Observable<IPage<ICharacter>> {
    return this.http.get<IPage<ICharacter>>(`${this.baseUrl}/characters`, {
      params: { page, limit },
    });
  }
}
