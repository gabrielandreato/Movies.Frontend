import { apiClient } from '../shared/apiClient';
import { movieService } from './movieService';

jest.mock('../shared/apiClient', () => ({
  apiClient: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  },
}));

const mockedApiClient = apiClient as jest.Mocked<typeof apiClient>;

describe('movieService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('gets a paged list of movies', async () => {
    const pagedResponse = {
      page: 1,
      size: 10,
      totalCount: 1,
      items: [{ id: '1', title: 'Inception', genre: 'SciFi', actors: [] }],
    };
    mockedApiClient.get.mockResolvedValueOnce({ data: pagedResponse });

    const result = await movieService.getMovies({ page: 1, size: 10 });

    expect(mockedApiClient.get).toHaveBeenCalledWith('/movie', { params: { page: 1, size: 10 } });
    expect(result).toEqual(pagedResponse);
  });

  it('gets a movie by id', async () => {
    const movie = { id: '1', title: 'Inception', genre: 'SciFi', actors: [] };
    mockedApiClient.get.mockResolvedValueOnce({ data: movie });

    const result = await movieService.getMovieById('1');

    expect(mockedApiClient.get).toHaveBeenCalledWith('/movie/1');
    expect(result).toEqual(movie);
  });

  it('adds a movie', async () => {
    const request = { title: 'Inception', genre: 'SciFi' as const };
    const movie = { id: '1', ...request, actors: [] };
    mockedApiClient.post.mockResolvedValueOnce({ data: movie });

    const result = await movieService.addMovie(request);

    expect(mockedApiClient.post).toHaveBeenCalledWith('/movie', request);
    expect(result).toEqual(movie);
  });

  it('updates a movie', async () => {
    const request = { title: 'Inception 2', genre: 'SciFi' as const };
    const movie = { id: '1', ...request, actors: [] };
    mockedApiClient.put.mockResolvedValueOnce({ data: movie });

    const result = await movieService.updateMovie('1', request);

    expect(mockedApiClient.put).toHaveBeenCalledWith('/movie/1', request);
    expect(result).toEqual(movie);
  });

  it('removes a movie', async () => {
    mockedApiClient.delete.mockResolvedValueOnce({ data: undefined });

    await movieService.removeMovie('1');

    expect(mockedApiClient.delete).toHaveBeenCalledWith('/movie/1');
  });

  it('adds an actor to a movie', async () => {
    mockedApiClient.post.mockResolvedValueOnce({ data: undefined });

    await movieService.addActor('1', '2');

    expect(mockedApiClient.post).toHaveBeenCalledWith('/movie/1:add-actor', null, {
      params: { actorId: '2' },
    });
  });

  it('removes an actor from a movie', async () => {
    mockedApiClient.post.mockResolvedValueOnce({ data: undefined });

    await movieService.removeActor('1', '2');

    expect(mockedApiClient.post).toHaveBeenCalledWith('/movie/1:remove-actor', null, {
      params: { actorId: '2' },
    });
  });
});
