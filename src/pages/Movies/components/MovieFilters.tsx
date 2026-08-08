import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { useTranslation } from 'react-i18next';
import type { SubmitEvent } from 'react';
import type { MovieGenre as MovieGenreType } from '../../../shared/types/movie';
import { GENRE_OPTIONS } from '../constants';

interface MovieFiltersProps {
  title: string;
  onTitleChange: (title: string) => void;
  genre: MovieGenreType | null;
  onGenreChange: (genre: MovieGenreType | null) => void;
  actorName: string;
  onActorNameChange: (actorName: string) => void;
  onFilter: (event: SubmitEvent<HTMLFormElement>) => void;
  onClear: () => void;
}

export function MovieFilters({
  title,
  onTitleChange,
  genre,
  onGenreChange,
  actorName,
  onActorNameChange,
  onFilter,
  onClear,
}: Readonly<MovieFiltersProps>) {
  const { t } = useTranslation();

  return (
    <Box component="form" onSubmit={onFilter} sx={{ pb: 3 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ alignItems: { sm: 'center' } }}
      >
        <TextField
          label={t('movies.filters.title')}
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          size="small"
          sx={{ minWidth: 200 }}
        />
        <Autocomplete
          options={GENRE_OPTIONS}
          value={genre}
          onChange={(_event, value) => onGenreChange(value)}
          renderInput={(params) => <TextField {...params} label={t('movies.filters.genre')} />}
          size="small"
          sx={{ minWidth: 200 }}
        />
        <TextField
          label={t('movies.filters.actorName')}
          value={actorName}
          onChange={(event) => onActorNameChange(event.target.value)}
          size="small"
          sx={{ minWidth: 200 }}
        />
        <Stack direction="row" spacing={1}>
          <Button type="submit" variant="contained">
            {t('movies.filters.filter')}
          </Button>
          <Button type="button" onClick={onClear}>
            {t('movies.filters.clear')}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
