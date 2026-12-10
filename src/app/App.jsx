import Providers from './Providers';
import ErrorBoundary from './ErrorBoundary';
import MainLayout from '../presentation/layouts/MainLayout';
import Router from './Router';

function App() {
  return (
    <Providers>
      <ErrorBoundary>
        <MainLayout>
          <Router />
        </MainLayout>
      </ErrorBoundary>
    </Providers>
  );
}

export default App;
