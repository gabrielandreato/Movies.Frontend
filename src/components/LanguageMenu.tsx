import Paper from '@mui/material/Paper';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import { styled } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';

const LanguageMenuPaper = styled(Paper)({
  position: 'absolute',
  left: '100%',
  bottom: 0,
  minWidth: 160,
  zIndex: 10,
});

export function LanguageMenu() {
  const { t, i18n } = useTranslation();

  return (
    <LanguageMenuPaper elevation={3}>
      <List sx={{ py: 0.5 }}>
        <ListItemButton
          selected={i18n.language === 'en'}
          onClick={() => i18n.changeLanguage('en')}
        >
          <ListItemText primary={t('nav.english')} />
        </ListItemButton>
        <ListItemButton
          selected={i18n.language === 'es'}
          onClick={() => i18n.changeLanguage('es')}
        >
          <ListItemText primary={t('nav.spanish')} />
        </ListItemButton>
      </List>
    </LanguageMenuPaper>
  );
}
