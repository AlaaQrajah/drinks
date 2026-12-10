const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/**
 * Validates login credentials and returns a map of field names to i18n keys.
 *
 * @param {{ emailOrPhone: string, password: string }} formData
 * @returns {Record<string, string>}
 */
export const validateLoginForm = (formData) => {
  const errors = {};
  if (!formData.emailOrPhone?.trim()) {
    errors.emailOrPhone = 'login.errors.emailOrUsernameRequired';
  }
  if (!formData.password?.trim()) {
    errors.password = 'login.errors.passwordRequired';
  }
  return errors;
};

/**
 * Validates registration fields and returns a map of field names to i18n keys.
 *
 * @param {{ firstname: string, lastname: string, email: string, password: string, confirmPassword: string }} form
 * @returns {Record<string, string>}
 */
export const validateRegisterForm = (form) => {
  const errors = {};
  if (!form.firstname?.trim()) errors.firstname = 'register.errors.firstname';
  if (!form.lastname?.trim()) errors.lastname = 'register.errors.lastname';
  if (!form.email?.trim()) {
    errors.email = 'register.errors.email';
  } else if (!EMAIL_REGEX.test(form.email)) {
    errors.email = 'register.errors.emailInvalid';
  }
  if (!form.password) {
    errors.password = 'register.errors.password';
  } else if (form.password.length < 6) {
    errors.password = 'register.errors.passwordShort';
  }
  if (!form.confirmPassword) {
    errors.confirmPassword = 'register.errors.confirmPassword';
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'register.errors.passwordMatch';
  }
  return errors;
};
