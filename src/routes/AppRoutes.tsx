import { Routes, Route, Navigate } from 'react-router-dom';
import { MoviesPage } from '../pages/Movies/MoviesPage';
import { ActorsPage } from '../pages/Actors/ActorsPage';

import { RequireAuth } from '../components/RequireAuth';
import { LoginPage } from '../pages/Login/LoginPage';


export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/movies" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/movies"
        element={
          <RequireAuth>
            <MoviesPage />
          </RequireAuth>
        }
      />
      <Route
        path="/actors"
        element={
          <RequireAuth>
            <ActorsPage />
          </RequireAuth>
        }
      />
    </Routes>
  );
}
