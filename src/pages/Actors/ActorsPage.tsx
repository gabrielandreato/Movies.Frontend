import { Alert, } from '@mui/material';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';

export function ActorsPage() {
  const { t } = useTranslation();

  return (
    <>
      <Typography variant="h4" component="h1" align="left">
        {t('nav.actors')}
      </Typography>
      <Alert severity="success">{t('actors.notice')}</Alert>
    </>
  );
}
