import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import { PageHeader } from '../../components/PageHeader';

export function ActorsPage() {
  return (
    <Stack spacing={2}>
      <PageHeader title="Actors" />
      <Alert severity="success">It was a mocked page, only for exercise porpouses.</Alert>
    </Stack>
  );
}
