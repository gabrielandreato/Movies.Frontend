import { apiClient } from '../shared/apiClient';
import type {
  GetMoviesParams,
  MovieResponse,
  PagedResponse,
  PersistMovieRequest,
} from '../shared/types/movie';

const BASE_PATH = '/movie';

export const movieService = {
  async getMovies(params: GetMoviesParams = {}): Promise<PagedResponse<MovieResponse>> {
    const { data } = await apiClient.get<PagedResponse<MovieResponse>>(BASE_PATH, { params });
    return data;
  },

  async getMovieById(id: string): Promise<MovieResponse> {
    const { data } = await apiClient.get<MovieResponse>(`${BASE_PATH}/${id}`);
    return data;
  },

  async addMovie(request: PersistMovieRequest): Promise<MovieResponse> {
    const { data } = await apiClient.post<MovieResponse>(BASE_PATH, request);
    return data;
  },

  async updateMovie(id: string, request: PersistMovieRequest): Promise<MovieResponse> {
    const { data } = await apiClient.put<MovieResponse>(`${BASE_PATH}/${id}`, request);
    return data;
  },

  async removeMovie(id: string): Promise<void> {
    await apiClient.delete(`${BASE_PATH}/${id}`);
  },

  async addActor(movieId: string, actorId: string): Promise<void> {
    await apiClient.post(`${BASE_PATH}/${movieId}:add-actor`, null, { params: { actorId } });
  },

  async removeActor(movieId: string, actorId: string): Promise<void> {
    await apiClient.post(`${BASE_PATH}/${movieId}:remove-actor`, null, { params: { actorId } });
  },
};
