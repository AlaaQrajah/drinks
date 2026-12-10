import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import FormInput from '../components/FormInput';
import FormButton from '../components/FormButton';
import Background from '../components/Background';
import useRegisterForm from '../../application/hooks/useRegisterForm';
import styles from '../../styles/RegisterPage.module.css';

const RegisterPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { form, errors, submitted, loading, handleChange, handleSubmit } =
    useRegisterForm();

  return (
    <div className={styles.registerOuter}>
      <Background background={styles.background} shape={styles.shape} />

      <div className={styles.topAction}>
        <FormButton
          type="button"
          variant="outline"
          text={t('navbar.home')}
          onClick={() => navigate('/')}
        />
      </div>

      <form className={styles.registerForm} onSubmit={handleSubmit} noValidate>
        <h1 className={styles.registerTitle}>{t('register.title')}</h1>
        <p className={styles.registerMessage}>{t('register.message')}</p>

        {submitted && (
          <div className={styles.registerSuccess} role="status">
            {t('register.success')}
          </div>
        )}

        <div className={styles.registerFlex}>
          <FormInput
            type="text"
            name="firstname"
            label={t('register.firstname')}
            placeholder={t('register.firstname')}
            value={form.firstname}
            onChange={handleChange}
            error={errors.firstname ? t(errors.firstname) : ''}
            icon={FaUser}
            required
          />
          <FormInput
            type="text"
            name="lastname"
            label={t('register.lastname')}
            placeholder={t('register.lastname')}
            value={form.lastname}
            onChange={handleChange}
            error={errors.lastname ? t(errors.lastname) : ''}
            icon={FaUser}
            required
          />
        </div>

        <FormInput
          type="email"
          name="email"
          label={t('register.email')}
          placeholder={t('register.email')}
          value={form.email}
          onChange={handleChange}
          error={errors.email ? t(errors.email) : ''}
          icon={FaEnvelope}
          required
        />

        <FormInput
          type="password"
          name="password"
          label={t('register.password')}
          placeholder={t('register.password')}
          value={form.password}
          onChange={handleChange}
          error={errors.password ? t(errors.password) : ''}
          icon={FaLock}
          required
        />

        <FormInput
          type="password"
          name="confirmPassword"
          label={t('register.confirmPassword')}
          placeholder={t('register.confirmPassword')}
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword ? t(errors.confirmPassword) : ''}
          icon={FaLock}
          required
        />

        <FormButton
          type="submit"
          text={t('register.submit')}
          disabled={loading}
          className={styles.submitBtn}
        />

        <p className={styles.registerSignin}>
          {t('register.signinText')}{' '}
          <Link to="/login">{t('register.signinLink')}</Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
