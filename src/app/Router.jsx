import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import LoadingSpinner from '../presentation/components/LoadingSpinner';
import ProtectedRoute from '../presentation/layouts/ProtectedRoute';

const HomePage = lazy(() => import('../presentation/pages/HomePage'));
const AboutPage = lazy(() => import('../presentation/pages/AboutPage'));
const RecipesPage = lazy(() => import('../presentation/pages/RecipesPage'));
const FavoritesPage = lazy(() => import('../presentation/pages/FavoritesPage'));
const ContactPage = lazy(() => import('../presentation/pages/ContactPage'));
const ApplicationPage = lazy(
  () => import('../presentation/pages/ApplicationPage')
);
const DrinkDetailsPage = lazy(
  () => import('../presentation/pages/DrinkDetailsPage')
);
const CategoryPage = lazy(() => import('../presentation/pages/CategoryPage'));
const LoginPage = lazy(() => import('../presentation/pages/LoginPage'));
const RegisterPage = lazy(() => import('../presentation/pages/RegisterPage'));
const PrivacyPage = lazy(() => import('../presentation/pages/PrivacyPage'));
const TermsPage = lazy(() => import('../presentation/pages/TermsPage'));
const ErrorPage = lazy(() => import('../presentation/components/ErrorPage'));

const Router = () => (
  <Suspense fallback={<LoadingSpinner fullScreen overlay />}>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/recipes" element={<RecipesPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/contact" element={<ContactPage />} />

      <Route
        path="/application"
        element={
          <ProtectedRoute>
            <ApplicationPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/drink/:id"
        element={
          <ProtectedRoute>
            <DrinkDetailsPage />
          </ProtectedRoute>
        }
      />

      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route path="/category/:categoryName" element={<CategoryPage />} />

      <Route path="*" element={<ErrorPage />} />
    </Routes>
  </Suspense>
);

export default Router;
