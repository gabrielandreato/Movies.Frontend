import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import Alert from '@mui/material/Alert';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchMovies } from '../../store/movies/moviesSlice';
import { MovieGenre } from '../../shared/types/movie';
import type { MovieGenre as MovieGenreType } from '../../shared/types/movie';
import type { MovieAction } from './components/MovieTable';
import { MovieTable } from './components/MovieTable';
import { CreateMovieModal } from './components/CreateMovieModal';
import { PageHeader } from '../../components/PageHeader';

const ACTION_LABELS: Record<MovieAction, string> = {
  delete: 'Delete film',
  edit: 'Edit film',
  'add-actor': 'Add an actor',
  'remove-actor': 'Remove an actor',
};

const GENRE_OPTIONS = Object.values(MovieGenre);

export function MoviesPage() {
  const dispatch = useAppDispatch();
  const { items, status, error, totalCount, page, size, createStatus } = useAppSelector(
    (state) => state.movies,
  );

  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState<MovieGenreType | null>(null);
  const [actorName, setActorName] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [toast, setToast] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'warning';
  }>({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    dispatch(fetchMovies({}));
  }, [dispatch]);

  useEffect(() => {
    if (createStatus === 'succeeded') {
      setToast({ open: true, message: 'Movie created successfully.', severity: 'success' });
    }
  }, [createStatus]);

  const closeToast = () => setToast((prev) => ({ ...prev, open: false }));

  const handleTableAction: (action: MovieAction, movie: { title: string }) => void = (
    action,
    movie,
  ) => {
    setToast({
      open: true,
      message: `${ACTION_LABELS[action]}: "${movie.title}" (not implemented).`,
      severity: 'warning',
    });
  };

  const currentFilters = {
    title: title || undefined,
    genre: genre ?? undefined,
    actorName: actorName || undefined,
  };

  const handleFilter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(fetchMovies({ ...currentFilters, page: 1, size }));
  };

  const handleClear = () => {
    setTitle('');
    setGenre(null);
    setActorName('');
    dispatch(fetchMovies({ page: 1, size }));
  };

  const handlePageChange = (_event: unknown, newPage: number) => {
    dispatch(fetchMovies({ ...currentFilters, page: newPage + 1, size }));
  };

  const handleSizeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const newSize = parseInt(event.target.value, 10);
    dispatch(fetchMovies({ ...currentFilters, page: 1, size: newSize }));
  };

  return (
    <Stack spacing={2}>
      <PageHeader
        title="Movies"
        actions={
          <>
            <IconButton
              aria-label="refresh"
              onClick={() => dispatch(fetchMovies({ ...currentFilters, page, size }))}
            >
              <RefreshIcon />
            </IconButton>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setIsCreateOpen(true)}
            >
              Create
            </Button>
          </>
        }
      />

      <Box component="form" onSubmit={handleFilter} sx={{pb: 3}}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ alignItems: { sm: 'center' }}}
        >
          <TextField
            label="Title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            size="small"
            sx={{ minWidth: 200 }}
          />
          <Autocomplete
            options={GENRE_OPTIONS}
            value={genre}
            onChange={(_event, value) => setGenre(value)}
            renderInput={(params) => <TextField {...params} label="Genre" />}
            size="small"
            sx={{ minWidth: 200 }}
          />
          <TextField
            label="Actor name"
            value={actorName}
            onChange={(event) => setActorName(event.target.value)}
            size="small"
            sx={{ minWidth: 200 }}
          />
          <Stack direction="row" spacing={1}>
            <Button type="submit" variant="contained">
              Filter
            </Button>
            <Button type="button" onClick={handleClear}>
              Clear
            </Button>
          </Stack>
        </Stack>
      </Box>

      {status === 'loading' && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {status === 'failed' && <Alert severity="error">{error}</Alert>}

      {status === 'succeeded' && (
        <MovieTable
          items={items}
          totalCount={totalCount}
          page={page}
          size={size}
          onPageChange={handlePageChange}
          onSizeChange={handleSizeChange}
          onAction={handleTableAction}
        />
      )}

      <CreateMovieModal open={isCreateOpen} onClose={() => setIsCreateOpen(false)} />

      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={closeToast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={closeToast} severity={toast.severity} variant="filled" sx={{ width: '100%' }}>
          {toast.message}
        </Alert>
      </Snackbar>
    </Stack>
  );
}
