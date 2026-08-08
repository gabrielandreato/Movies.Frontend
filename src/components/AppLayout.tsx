import type { ReactNode } from 'react';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import LocalMoviesOutlinedIcon from '@mui/icons-material/LocalMoviesOutlined';
import TheaterComedyOutlinedIcon from '@mui/icons-material/TheaterComedyOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { logout } from '../store/auth/authSlice';

const DRAWER_WIDTH = 300;

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: Readonly<AppLayoutProps>) {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);

  const NAV_ITEMS = [
    { label: t('nav.movies'), to: '/movies', icon: <LocalMoviesOutlinedIcon /> },
    { label: t('nav.actors'), to: '/actors', icon: <TheaterComedyOutlinedIcon /> },
  ];

  if (!token) {
    return (
      <Box
        component="main"
        sx={{
          minHeight: '100vh',
          bgcolor: 'grey.50',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {children}
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Box
        component="nav"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          borderRight: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 2.5 }}>
          <AutoAwesomeOutlinedIcon color="primary" />
          <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
            {t('app.name')}
          </Typography>
        </Box>
        <Divider />
        <Box sx={{ flex: 1, overflowY: 'auto', py: 1 }}>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ px: 2, textTransform: 'uppercase', fontWeight: 600 }}
          >
            {t('nav.mainItems')}
          </Typography>
          <List sx={{ px: 1 }}>
            {NAV_ITEMS.map((item) => (
              <ListItemButton
                key={item.to}
                component={NavLink}
                to={item.to}
                selected={location.pathname.startsWith(item.to)}
                sx={{
                  borderRadius: 1,
                  mb: 0.5,
                  '&.Mui-selected': {
                    bgcolor: 'action.selected',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
        <Divider />
        <List sx={{ px: 1, py: 1 }}>
          <Box
            sx={{ position: 'relative' }}
            onMouseEnter={() => setIsLanguageMenuOpen(true)}
            onMouseLeave={() => setIsLanguageMenuOpen(false)}
            onFocus={() => setIsLanguageMenuOpen(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setIsLanguageMenuOpen(false);
              }
            }}
          >
            <ListItemButton sx={{ borderRadius: 1, mb: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <LanguageOutlinedIcon />
              </ListItemIcon>
              <ListItemText primary={t('nav.language')} />
            </ListItemButton>
            {isLanguageMenuOpen && (
              <Paper
                elevation={3}
                sx={{
                  position: 'absolute',
                  left: '100%',
                  bottom: 0,
                  minWidth: 160,
                  zIndex: 10,
                }}
              >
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
              </Paper>
            )}
          </Box>
          <ListItemButton sx={{ borderRadius: 1 }} onClick={() => dispatch(logout())}>
            <ListItemIcon sx={{ minWidth: 36 }}>
              <LogoutOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary={t('nav.signOut')} />
          </ListItemButton>
        </List>
      </Box>
      <Box
        component="main"
        sx={{
          flex: 1,
          minHeight: '100vh',
          p: 4,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
