const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const PHONE_REGEX = /^\+?[0-9\s\-()]{8,}$/;

/**
 * Validates the current step of the application wizard form.
 * Returns a map of field names to i18n error keys.
 *
 * @param {number} step
 * @param {Object} form
 * @returns {Record<string, string>}
 */
export const validateApplicationStep = (step, form) => {
  const errors = {};

  if (step === 1) {
    if (!form.name?.trim()) errors.name = 'form.errors.name';
    if (!form.surname?.trim()) errors.surname = 'form.errors.surname';
    if (!form.phone?.trim()) {
      errors.phone = 'form.errors.phone';
    } else if (!PHONE_REGEX.test(form.phone)) {
      errors.phone = 'form.errors.phoneInvalid';
    }
    if (!form.email?.trim()) {
      errors.email = 'form.errors.email';
    } else if (!EMAIL_REGEX.test(form.email)) {
      errors.email = 'form.errors.emailInvalid';
    }
  } else if (step === 2) {
    if (!form.category) errors.category = 'form.errors.category';
    if (!form.alcoholic) errors.alcoholic = 'form.errors.alcoholic';
    if (!form.glass) errors.glass = 'form.errors.glass';
    if (!Array.isArray(form.ingredients) || form.ingredients.length === 0) {
      errors.ingredients = 'form.errors.ingredients';
    }
  }

  return errors;
};
