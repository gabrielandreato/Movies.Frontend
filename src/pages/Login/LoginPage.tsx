import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { login } from '../../store/auth/authSlice';

export function LoginPage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { status, error } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) {
      const redirectTo = (location.state as { from?: string } | null)?.from ?? '/movies';
      navigate(redirectTo, { replace: true });
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1 }}>
      <Paper component="form" onSubmit={handleSubmit} sx={{ p: 4, width: 400 }}>
        <Stack spacing={2}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AutoAwesomeOutlinedIcon color="primary" />
            <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
              {t('app.name')}
            </Typography>
          </Box>


          <Alert severity="success">{t('login.notice')}</Alert>

          {status === 'failed' && <Alert severity="error">{error}</Alert>}

          <TextField
            label={t('login.email')}
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="username"
            required
            fullWidth
          />

          <TextField
            label={t('login.password')}
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
            fullWidth
          />

          <Button type="submit" variant="contained" disabled={status === 'loading'} fullWidth>
            {status === 'loading' ? <CircularProgress size={24} /> : t('login.signIn')}
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
