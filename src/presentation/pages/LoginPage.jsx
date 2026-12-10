import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaGoogle, FaFacebookF } from 'react-icons/fa';
import FormInput from '../components/FormInput';
import FormButton from '../components/FormButton';
import Background from '../components/Background';
import { useAuth } from '../../application/hooks/useAuth';
import { validateLoginForm } from '../../domain/validators/authValidator';
import styles from '../../styles/LoginPage.module.css';

const LoginPage = () => {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    emailOrPhone: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateLoginForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    login({ emailOrPhone: formData.emailOrPhone.trim() });
    const destination = location.state?.from?.pathname || '/application';
    navigate(destination, { replace: true });
  };

  const handleSocialDemo = (provider) => {
    login({ emailOrPhone: `${provider.toLowerCase()}@demo.local` });
    const destination = location.state?.from?.pathname || '/application';
    navigate(destination, { replace: true });
  };

  return (
    <div className={styles.loginContainer}>
      <Background background={styles.background} shape={styles.shape} />

      <form className={styles.loginForm} onSubmit={handleSubmit} noValidate>
        <h1 className={styles.title}>{t('login.title')}</h1>

        <FormInput
          label={t('login.emailOrUsername')}
          type="text"
          name="emailOrPhone"
          placeholder={t('login.emailOrUsername')}
          value={formData.emailOrPhone}
          onChange={handleChange}
          error={errors.emailOrPhone ? t(errors.emailOrPhone) : ''}
          required
          icon={FaUser}
        />

        <FormInput
          label={t('register.password')}
          type="password"
          name="password"
          placeholder={t('register.password')}
          value={formData.password}
          onChange={handleChange}
          error={errors.password ? t(errors.password) : ''}
          required
          icon={FaLock}
        />

        <FormButton
          type="submit"
          text={t('login.submit')}
          className={styles.submitBtn}
        />

        <div className={styles.social}>
          <button
            type="button"
            className={`${styles.socialBtn} ${styles.google}`}
            onClick={() => handleSocialDemo('Google')}
            aria-label="Google"
          >
            <FaGoogle aria-hidden="true" />
            <span>Google</span>
          </button>
          <button
            type="button"
            className={`${styles.socialBtn} ${styles.facebook}`}
            onClick={() => handleSocialDemo('Facebook')}
            aria-label="Facebook"
          >
            <FaFacebookF aria-hidden="true" />
            <span>Facebook</span>
          </button>
        </div>

        <p className={styles.switchAuth}>
          {t('login.noAccount', "Don't have an account?")}{' '}
          <Link to="/register">{t('register.title')}</Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
