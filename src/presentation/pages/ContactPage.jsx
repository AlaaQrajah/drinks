import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaUser, FaEnvelope, FaCheckCircle } from 'react-icons/fa';
import FormInput from '../components/FormInput';
import FormButton from '../components/FormButton';
import { validateContactForm } from '../../domain/validators/contactValidator';
import '../../styles/ContactPage.css';

const ContactPage = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    if (sent) setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSent(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-page">
      <h1 className="contact-page__title">{t('footer.links.contact')}</h1>
      <p className="contact-page__description">{t('contactPage.description')}</p>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        {sent && (
          <div className="contact-form__success" role="status">
            <FaCheckCircle aria-hidden="true" />
            <span>{t('contactPage.success')}</span>
          </div>
        )}

        <FormInput
          type="text"
          name="name"
          label={t('form.name')}
          placeholder={t('form.name')}
          value={formData.name}
          onChange={handleChange}
          error={errors.name ? t(errors.name) : ''}
          icon={FaUser}
          required
        />

        <FormInput
          type="email"
          name="email"
          label={t('form.email')}
          placeholder={t('form.email')}
          value={formData.email}
          onChange={handleChange}
          error={errors.email ? t(errors.email) : ''}
          icon={FaEnvelope}
          required
        />

        <div className="form-input-wrapper">
          <label htmlFor="contact-message" className="form-input-label">
            {t('contactPage.messagePlaceholder')}
            <span className="required-mark">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            placeholder={t('contactPage.messagePlaceholder')}
            value={formData.message}
            onChange={handleChange}
            className={`contact-form__textarea ${
              errors.message ? 'input-error' : ''
            }`.trim()}
            rows={5}
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message && (
            <div className="input-error-message" role="alert">
              {t(errors.message)}
            </div>
          )}
        </div>

        <FormButton type="submit" text={t('contactPage.send')} />
      </form>

      <div className="contact-info">
        <p>
          {t('contactPage.emailInfo')}: info@thecocktaildb.com
        </p>
      </div>
    </div>
  );
};

export default ContactPage;
