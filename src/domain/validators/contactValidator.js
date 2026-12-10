const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/**
 * Validates the contact form and returns a map of field names to i18n keys.
 *
 * @param {{ name: string, email: string, message: string }} formData
 * @returns {Record<string, string>}
 */
export const validateContactForm = (formData) => {
  const errors = {};
  if (!formData.name?.trim()) errors.name = 'form.errors.name';
  if (!formData.email?.trim()) {
    errors.email = 'form.errors.email';
  } else if (!EMAIL_REGEX.test(formData.email)) {
    errors.email = 'form.errors.emailInvalid';
  }
  if (!formData.message?.trim()) {
    errors.message = 'contactPage.errors.messageRequired';
  }
  return errors;
};
