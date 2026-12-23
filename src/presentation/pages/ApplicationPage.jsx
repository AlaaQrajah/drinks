import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaWineGlassAlt,
  FaCocktail,
  FaBars,
  FaRedo,
  FaArrowRight,
  FaCheck,
} from 'react-icons/fa';
import FormButton from '../components/FormButton';
import FormInput from '../components/FormInput';
import FormSelect from '../components/FormSelect';
import IngredientPicker from '../components/IngredientPicker';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorPage from '../components/ErrorPage';
import Background from '../components/Background';
import CardList from '../components/CardList';
import useDrinkOptions from '../../application/hooks/useDrinkOptions';
import useApplicationWizard from '../../application/hooks/useApplicationWizard';
import useSimilarDrinks from '../../application/hooks/useSimilarDrinks';
import '../../styles/ApplicationPage.css';

const ApplicationPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const {
    step,
    form,
    errors,
    handleChange,
    toggleIngredient,
    handleNext,
    handleBack,
    resetForm,
    isFetchingDrink,
    drinkResult,
  } = useApplicationWizard();

  const {
    data: options,
    isLoading: loadingOptions,
    isError: errorOptions,
  } = useDrinkOptions();

  const topDrink = drinkResult?.[0] || null;
  const { data: similarDrinks = [], isLoading: isLoadingSimilar } =
    useSimilarDrinks(topDrink?.category, topDrink?.id);

  if (loadingOptions) return <LoadingSpinner />;
  if (errorOptions) return <ErrorPage />;

  const stepLabels = [
    t('form.stepLabels.personal', 'Personal'),
    t('form.stepLabels.preferences', 'Preferences'),
    t('form.stepLabels.review', 'Review'),
    t('form.stepLabels.result', 'Result'),
  ];

  return (
    <div className="application-form-outer">
      <ol className="application-steps" aria-label="Form progress">
        {stepLabels.map((label, idx) => {
          const num = idx + 1;
          const stateClass =
            num === step ? 'is-active' : num < step ? 'is-done' : '';
          return (
            <li key={num} className={`application-step ${stateClass}`.trim()}>
              <span className="application-step__badge">
                {num < step ? <FaCheck aria-hidden="true" /> : num}
              </span>
              <span className="application-step__label">{label}</span>
            </li>
          );
        })}
      </ol>

      {step === 1 && (
        <form
          className="form-card application-form-card"
          onSubmit={handleNext}
          noValidate
        >
          <Background background="background1" shape="shape1" />
          <h1 className="form-title">{t('form.personalInfo')}</h1>

          <div className="form-row">
            <div className="form-group">
              <FormInput
                type="text"
                name="name"
                label={t('form.name')}
                placeholder={t('form.name')}
                value={form.name}
                onChange={handleChange}
                error={errors.name ? t(errors.name) : ''}
                icon={FaUser}
                required
              />
            </div>
            <div className="form-group">
              <FormInput
                type="text"
                name="surname"
                label={t('form.surname')}
                placeholder={t('form.surname')}
                value={form.surname}
                onChange={handleChange}
                error={errors.surname ? t(errors.surname) : ''}
                icon={FaUser}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <FormInput
                type="tel"
                name="phone"
                label={t('form.phone')}
                placeholder={t('form.phone')}
                value={form.phone}
                onChange={handleChange}
                error={errors.phone ? t(errors.phone) : ''}
                icon={FaPhone}
                required
              />
            </div>
            <div className="form-group">
              <FormInput
                type="email"
                name="email"
                label={t('form.email')}
                placeholder={t('form.email')}
                value={form.email}
                onChange={handleChange}
                error={errors.email ? t(errors.email) : ''}
                icon={FaEnvelope}
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <FormButton text={t('form.next')} type="submit" />
          </div>
        </form>
      )}

      {step === 2 && (
        <form
          className="form-card application-form-card"
          onSubmit={handleNext}
          noValidate
        >
          <Background background="background2" shape="shape2" />
          <h1 className="form-title">{t('form.drinkPreferences')}</h1>

          <div className="form-row">
            <div className="form-group">
              <FormSelect
                name="category"
                label={t('form.category')}
                value={form.category}
                onChange={handleChange}
                options={options.categories}
                placeholder={t('form.category')}
                error={errors.category ? t(errors.category) : ''}
                icon={FaBars}
                required
              />
            </div>
            <div className="form-group">
              <FormSelect
                name="alcoholic"
                label={t('form.alcoholic')}
                value={form.alcoholic}
                onChange={handleChange}
                options={options.alcoholics}
                placeholder={t('form.alcoholic')}
                error={errors.alcoholic ? t(errors.alcoholic) : ''}
                icon={FaCocktail}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <FormSelect
                name="glass"
                label={t('form.glass')}
                value={form.glass}
                onChange={handleChange}
                options={options.glasses}
                placeholder={t('form.glass')}
                error={errors.glass ? t(errors.glass) : ''}
                icon={FaWineGlassAlt}
                required
              />
            </div>
            <div className="form-group">
              <IngredientPicker
                label={t('form.ingredients')}
                options={options.ingredients}
                selected={form.ingredients}
                onToggle={toggleIngredient}
                error={errors.ingredients ? t(errors.ingredients) : ''}
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <FormButton
              text={t('form.back')}
              type="button"
              variant="outline"
              onClick={handleBack}
            />
            <FormButton text={t('form.next')} type="submit" />
          </div>
        </form>
      )}

      {step === 3 && (
        <div className="form-card application-form-card">
          <Background background="background3" shape="shape3" />
          <h1 className="form-title">{t('form.review')}</h1>

          <div className="form-review review-box">
            <div>
              <b>{t('form.name')}:</b> {form.name}
            </div>
            <div>
              <b>{t('form.surname')}:</b> {form.surname}
            </div>
            <div>
              <b>{t('form.phone')}:</b> {form.phone}
            </div>
            <div>
              <b>{t('form.email')}:</b> {form.email}
            </div>
            <div>
              <b>{t('form.category')}:</b> {form.category}
            </div>
            <div>
              <b>{t('form.alcoholic')}:</b> {form.alcoholic}
            </div>
            <div>
              <b>{t('form.glass')}:</b> {form.glass}
            </div>
            <div>
              <b>{t('form.ingredients')}:</b> {form.ingredients.join(', ')}
            </div>
          </div>

          <div className="form-actions">
            <FormButton
              text={t('form.back')}
              type="button"
              variant="outline"
              onClick={handleBack}
            />
            <FormButton
              text={t('form.confirm')}
              type="button"
              onClick={handleNext}
              disabled={isFetchingDrink}
            />
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="form-card application-form-card application-form-card--wide">
          <Background background="background4" shape="shape4" />
          <h1 className="form-title">{t('form.result')}</h1>

          {isFetchingDrink ? (
            <LoadingSpinner />
          ) : topDrink ? (
            <div className="form-drink-result">
              <div className="result-spotlight">
                <img
                  src={topDrink.thumbnail}
                  alt={topDrink.name}
                  className="result-spotlight__image"
                />
                <div className="result-spotlight__info">
                  <h2 className="result-spotlight__title">{topDrink.name}</h2>
                  <div className="result-spotlight__tags">
                    {topDrink.category && <span>{topDrink.category}</span>}
                    {topDrink.alcoholic && <span>{topDrink.alcoholic}</span>}
                    {topDrink.glass && <span>{topDrink.glass}</span>}
                  </div>
                  {topDrink.ingredients?.length > 0 && (
                    <ul className="result-spotlight__ingredients">
                      {topDrink.ingredients.slice(0, 6).map((item, i) => (
                        <li key={`${item.name}-${i}`}>
                          {item.measure ? `${item.measure} ` : ''}
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  )}
                  {topDrink.instructions && (
                    <p className="result-spotlight__instructions">
                      {topDrink.instructions}
                    </p>
                  )}
                  <div>
                    <FormButton
                      type="button"
                      text={t('form.viewDetails', 'View Full Details')}
                      icon={<FaArrowRight />}
                      onClick={() => navigate(`/drink/${topDrink.id}`)}
                    />
                  </div>
                </div>
              </div>

              {isLoadingSimilar ? (
                <LoadingSpinner size="small" />
              ) : (
                similarDrinks.length > 0 && (
                  <div className="form-similar-drinks">
                    <h2 className="form-similar-drinks-title">
                      {t('Similar Drinks')}
                    </h2>
                    <CardList items={similarDrinks} type="drink" />
                  </div>
                )
              )}
            </div>
          ) : (
            <div className="form-no-result">{t('form.noResult')}</div>
          )}

          <div className="form-actions">
            <FormButton
              text={t('form.back')}
              type="button"
              variant="outline"
              onClick={handleBack}
            />
            <FormButton
              text={t('form.startOver', 'Start Over')}
              type="button"
              icon={<FaRedo />}
              onClick={resetForm}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationPage;
