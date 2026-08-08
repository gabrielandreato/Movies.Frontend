import type { ChangeEvent } from 'react';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import type { MovieResponse } from '../../../shared/types/movie';

const PAGE_SIZE_OPTIONS = [5, 10];

export type MovieAction = 'delete' | 'edit' | 'add-actor' | 'remove-actor';

interface MovieTableProps {
  items: MovieResponse[];
  totalCount: number;
  page: number;
  size: number;
  onPageChange: (event: unknown, newPage: number) => void;
  onSizeChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onAction: (action: MovieAction, movie: MovieResponse) => void;
}

export function MovieTable({
  items,
  totalCount,
  page,
  size,
  onPageChange,
  onSizeChange,
  onAction,
}: Readonly<MovieTableProps>) {
  return (
    <TableContainer component={Paper}>
      <Table aria-label="movies table">
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Genre</TableCell>
            <TableCell>Actors</TableCell>
            <TableCell align="left">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map((movie) => (
            <TableRow key={movie.id}>
              <TableCell>{movie.title}</TableCell>
              <TableCell>
                <Chip label={movie.genre} size="small" />
              </TableCell>
              <TableCell>
                {movie.actors.length > 0
                  ? movie.actors.map((actor) => actor.name).join(', ')
                  : '—'}
              </TableCell>
              <TableCell align="left">
                <Stack direction="row" spacing={0.5}>
                  <Tooltip title="Edit film">
                    <IconButton
                      size="small"
                      aria-label="edit film"
                      onClick={() => onAction('edit', movie)}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Add an actor">
                    <IconButton
                      size="small"
                      aria-label="add an actor"
                      onClick={() => onAction('add-actor', movie)}
                    >
                      <PersonAddIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Remove an actor">
                    <IconButton
                      size="small"
                      aria-label="remove an actor"
                      onClick={() => onAction('remove-actor', movie)}
                    >
                      <PersonRemoveIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete film">
                    <IconButton
                      size="small"
                      aria-label="delete film"
                      onClick={() => onAction('delete', movie)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </TableCell>
            </TableRow>
          ))}
          {items.length === 0 && (
            <TableRow>
              <TableCell colSpan={4} align="center">
                No movies found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <TablePagination
        component="div"
        count={totalCount}
        page={page - 1}
        rowsPerPage={size}
        rowsPerPageOptions={PAGE_SIZE_OPTIONS}
        onPageChange={onPageChange}
        onRowsPerPageChange={onSizeChange}
      />
    </TableContainer>
  );
}
