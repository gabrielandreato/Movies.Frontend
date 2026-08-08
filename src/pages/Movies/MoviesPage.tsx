import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ChangeEvent, SubmitEvent } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchMovies } from '../../store/movies/moviesSlice';
import type { MovieGenre as MovieGenreType } from '../../shared/types/movie';
import type { MovieAction } from './components/MovieTable';
import { MovieTable } from './components/MovieTable';
import { MovieFilters } from './components/MovieFilters';
import { CreateMovieModal } from './components/CreateMovieModal';
import { PageHeader } from '../../components/PageHeader';
import { getActionLabels } from './constants';

export function MoviesPage() {
  const { t } = useTranslation();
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
      setToast({ open: true, message: t('movies.toast.created'), severity: 'success' });
    }
  }, [createStatus, t]);

  const closeToast = useCallback(() => setToast((prev) => ({ ...prev, open: false })), []);

  const ACTION_LABELS = useMemo(() => getActionLabels(t), [t]);

  const handleTableAction = useCallback(
    (action: MovieAction, movie: { title: string }) => {
      setToast({
        open: true,
        message: t('movies.actions.notImplemented', {
          action: ACTION_LABELS[action],
          title: movie.title,
        }),
        severity: 'warning',
      });
    },
    [ACTION_LABELS, t],
  );

  const currentFilters = useMemo(
    () => ({
      title: title || undefined,
      genre: genre ?? undefined,
      actorName: actorName || undefined,
    }),
    [title, genre, actorName],
  );

  const handleFilter = useCallback(
    (event: SubmitEvent<HTMLFormElement>) => {
      event.preventDefault();
      dispatch(fetchMovies({ ...currentFilters, page: 1, size }));
    },
    [dispatch, currentFilters, size],
  );

  const handleClear = useCallback(() => {
    setTitle('');
    setGenre(null);
    setActorName('');
    dispatch(fetchMovies({ page: 1, size }));
  }, [dispatch, size]);

  const handlePageChange = useCallback(
    (_event: unknown, newPage: number) => {
      dispatch(fetchMovies({ ...currentFilters, page: newPage + 1, size }));
    },
    [dispatch, currentFilters, size],
  );

  const handleSizeChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const newSize = Number.parseInt(event.target.value, 10);
      dispatch(fetchMovies({ ...currentFilters, page: 1, size: newSize }));
    },
    [dispatch, currentFilters],
  );

  const handleRefresh = useCallback(
    () => dispatch(fetchMovies({ ...currentFilters, page, size })),
    [dispatch, currentFilters, page, size],
  );

  const openCreateModal = useCallback(() => setIsCreateOpen(true), []);
  const closeCreateModal = useCallback(() => setIsCreateOpen(false), []);

  return (
    <Stack spacing={2}>
      <PageHeader
        title={t('movies.title')}
        actions={
          <>
            <IconButton aria-label="refresh" onClick={handleRefresh}>
              <RefreshIcon />
            </IconButton>
            <Button variant="contained" startIcon={<AddIcon />} onClick={openCreateModal}>
              {t('movies.create')}
            </Button>
          </>
        }
      />

      <MovieFilters
        title={title}
        onTitleChange={setTitle}
        genre={genre}
        onGenreChange={setGenre}
        actorName={actorName}
        onActorNameChange={setActorName}
        onFilter={handleFilter}
        onClear={handleClear}
      />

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

      <CreateMovieModal open={isCreateOpen} onClose={closeCreateModal} />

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
