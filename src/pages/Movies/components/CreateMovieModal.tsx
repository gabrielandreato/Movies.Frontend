import { useEffect, useState } from 'react';
import type { SubmitEvent } from 'react';
import Alert from '@mui/material/Alert';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import CloseIcon from '@mui/icons-material/Close';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { createMovie, fetchMovies, resetCreateStatus } from '../../../store/movies/moviesSlice';
import { MovieGenre } from '../../../shared/types/movie';
import type { MovieGenre as MovieGenreType } from '../../../shared/types/movie';

const GENRE_OPTIONS = Object.values(MovieGenre);

interface CreateMovieModalProps {
  open: boolean;
  onClose: () => void;
}

export function CreateMovieModal({ open, onClose }: Readonly<CreateMovieModalProps>) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { createStatus, createError, page, size } = useAppSelector((state) => state.movies);

  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState<MovieGenreType | null>(null);

  useEffect(() => {
    if (open) {
      setTitle('');
      setGenre(null);
      dispatch(resetCreateStatus());
    }
  }, [open, dispatch]);

  useEffect(() => {
    if (createStatus === 'succeeded') {
      dispatch(fetchMovies({ page, size }));
      dispatch(resetCreateStatus());
      onClose();
    }
  }, [createStatus]);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!genre) return;
    dispatch(createMovie({ title, genre }));
  };

  const isSubmitting = createStatus === 'loading';

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {t('movies.modal.newMovie')}
          <IconButton onClick={onClose} size="small" aria-label="close">
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {createStatus === 'failed' && <Alert severity="error">{createError}</Alert>}
            <TextField
              label={t('movies.modal.title')}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
              autoFocus
              fullWidth
            />
            <Autocomplete
              options={GENRE_OPTIONS}
              value={genre}
              onChange={(_event, value) => setGenre(value)}
              renderInput={(params) => (
                <TextField {...params} label={t('movies.modal.genre')} required />
              )}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={onClose} type="button">
            {t('movies.modal.cancel')}
          </Button>
          <Button type="submit" variant="contained" disabled={isSubmitting || !genre || !title}>
            {isSubmitting ? <CircularProgress size={20} /> : t('movies.modal.create')}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
