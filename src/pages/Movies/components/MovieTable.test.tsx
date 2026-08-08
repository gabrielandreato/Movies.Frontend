import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MovieTable } from './MovieTable';
import type { MovieResponse } from '../../../shared/types/movie';

const movies: MovieResponse[] = [
  { id: '1', title: 'Inception', genre: 'SciFi', actors: [{ id: 'a1', name: 'Leonardo DiCaprio' }] },
  { id: '2', title: 'The Godfather', genre: 'Crime', actors: [] },
];

function renderTable(overrides: Partial<React.ComponentProps<typeof MovieTable>> = {}) {
  const onPageChange = jest.fn();
  const onSizeChange = jest.fn();
  const onAction = jest.fn();

  render(
    <MovieTable
      items={movies}
      totalCount={movies.length}
      page={1}
      size={10}
      onPageChange={onPageChange}
      onSizeChange={onSizeChange}
      onAction={onAction}
      {...overrides}
    />,
  );

  return { onPageChange, onSizeChange, onAction };
}

describe('MovieTable', () => {
  it('renders a row for each movie with title, genre and actors', () => {
    renderTable();

    expect(screen.getByText('Inception')).toBeInTheDocument();
    expect(screen.getByText('SciFi')).toBeInTheDocument();
    expect(screen.getByText('Leonardo DiCaprio')).toBeInTheDocument();

    expect(screen.getByText('The Godfather')).toBeInTheDocument();
    expect(screen.getByText('Crime')).toBeInTheDocument();
  });

  it('shows a dash when a movie has no actors', () => {
    renderTable();

    expect(screen.getByText('—')).toBeInTheDocument();
  });

  it('shows an empty state message when there are no movies', () => {
    renderTable({ items: [], totalCount: 0 });

    expect(screen.getByText('No movies found.')).toBeInTheDocument();
  });

  it('calls onPageChange when navigating to the next page', async () => {
    const user = userEvent.setup();
    const { onPageChange } = renderTable({ totalCount: 20, page: 1, size: 10 });

    await user.click(screen.getByRole('button', { name: /next page/i }));

    expect(onPageChange).toHaveBeenCalledTimes(1);
    expect(onPageChange.mock.calls[0][1]).toBe(1);
  });

  it('calls onSizeChange when changing rows per page', async () => {
    const user = userEvent.setup();
    const { onSizeChange } = renderTable({ totalCount: 20, page: 1, size: 5 });

    await user.click(screen.getByRole('combobox', { name: /rows per page/i }));
    await user.click(await screen.findByRole('option', { name: '10' }));

    expect(onSizeChange).toHaveBeenCalledTimes(1);
  });
});
