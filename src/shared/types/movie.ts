export const MovieGenre = {
  Action: 'Action',
  Adventure: 'Adventure',
  Animation: 'Animation',
  Comedy: 'Comedy',
  Crime: 'Crime',
  Documentary: 'Documentary',
  Drama: 'Drama',
  Fantasy: 'Fantasy',
  Horror: 'Horror',
  Musical: 'Musical',
  Mystery: 'Mystery',
  Romance: 'Romance',
  SciFi: 'SciFi',
  Thriller: 'Thriller',
  War: 'War',
  Western: 'Western',
} as const;

export type MovieGenre = (typeof MovieGenre)[keyof typeof MovieGenre];

export interface ActorResponse {
  id: string;
  name: string;
}

export interface MovieResponse {
  id: string;
  title: string;
  genre: string;
  actors: ActorResponse[];
}

export interface PagedResponse<T> {
  size: number;
  page: number;
  totalCount: number;
  items: T[];
}

export interface PersistMovieRequest {
  title: string;
  genre: MovieGenre;
}

export interface GetMoviesParams {
  page?: number;
  size?: number;
  title?: string;
  genre?: MovieGenre;
  actorName?: string;
}
