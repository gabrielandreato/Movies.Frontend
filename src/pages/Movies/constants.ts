import type { TFunction } from 'i18next';
import { MovieGenre } from '../../shared/types/movie';
import type { MovieAction } from './components/MovieTable';

export const GENRE_OPTIONS = Object.values(MovieGenre);

export const getActionLabels = (t: TFunction): Record<MovieAction, string> => ({
  delete: t('movies.actions.delete'),
  edit: t('movies.actions.edit'),
  'add-actor': t('movies.actions.addActor'),
  'remove-actor': t('movies.actions.removeActor'),
});
