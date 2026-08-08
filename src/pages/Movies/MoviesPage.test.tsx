import { render, screen, waitFor } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { movieService } from '../../services/movieService';
import moviesReducer from '../../store/movies/moviesSlice';
import { MoviesPage } from './MoviesPage';

jest.mock('../../services/movieService');

const mockedMovieService = movieService as jest.Mocked<typeof movieService>;

function renderWithStore() {
  const store = configureStore({ reducer: { movies: moviesReducer } });
  return render(
    <Provider store={store}>
      <MoviesPage />
    </Provider>,
  );
}

describe('MoviesPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders movies fetched from the service in a table', async () => {
    mockedMovieService.getMovies.mockResolvedValueOnce({
      page: 1,
      size: 10,
      totalCount: 1,
      items: [
        { id: '1', title: 'Inception', genre: 'SciFi', actors: [{ id: 'a1', name: 'Leonardo DiCaprio' }] },
      ],
    });

    renderWithStore();

    expect(await screen.findByText('Inception')).toBeInTheDocument();
    expect(screen.getByText('SciFi')).toBeInTheDocument();
    expect(screen.getByText('Leonardo DiCaprio')).toBeInTheDocument();
  });

  it('shows an error message when the request fails', async () => {
    mockedMovieService.getMovies.mockRejectedValueOnce(new Error('Network error'));

    renderWithStore();

    await waitFor(() => expect(screen.getByRole('alert')).toBeInTheDocument());
    expect(screen.getByRole('alert')).toHaveTextContent('Network error');
  });
});
