import React from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/ErrorBoundary.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}

const ErrorFallback = ({ error }) => {
  const { t } = useTranslation();

  return (
    <div className="error-boundary" role="alert">
      <div className="error-boundary__card">
        <h1 className="error-boundary__title">
          {t('errors.somethingWentWrong', 'Something went wrong')}
        </h1>
        <p className="error-boundary__text">
          {t('errors.tryAgainLater', 'Please try again later')}
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="error-boundary__button"
        >
          {t('errors.refresh', 'Refresh page')}
        </button>
        {error && (
          <details className="error-boundary__details">
            <summary>{t('errors.details', 'Error details')}</summary>
            <pre>{error.toString()}</pre>
          </details>
        )}
      </div>
    </div>
  );
};

export default ErrorBoundary;
