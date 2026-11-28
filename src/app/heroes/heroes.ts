/** Personaje tal como lo regresa GET /api/characters */
export interface ICharacter {
  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
}

export interface IPlanet {
  id: number;
  name: string;
  isDestroyed: boolean;
  description: string;
  image: string;
}

export interface ITransformation {
  id: number;
  name: string;
  image: string;
  ki: string;
}

/** Personaje individual GET /api/characters/:id (trae planeta y transformaciones) */
export interface ICharacterDetail extends ICharacter {
  originPlanet: IPlanet | null;
  transformations: ITransformation[];
}

/** Respuesta paginada de la API */
export interface IPage<T> {
  items: T[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
}
