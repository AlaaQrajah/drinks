import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateRegisterForm } from '../../domain/validators/authValidator';
import { useAuth } from './useAuth';

const INITIAL_STATE = {
  firstname: '',
  lastname: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const useRegisterForm = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      const validationErrors = validateRegisterForm(form);
      setErrors(validationErrors);
      if (Object.keys(validationErrors).length > 0) return;

      setLoading(true);
      try {
        login({
          emailOrPhone: form.email.trim(),
          name: `${form.firstname.trim()} ${form.lastname.trim()}`.trim(),
        });
        setSubmitted(true);
        navigate('/application');
      } finally {
        setLoading(false);
      }
    },
    [form, login, navigate]
  );

  return {
    form,
    errors,
    submitted,
    loading,
    handleChange,
    handleSubmit,
  };
};

export default useRegisterForm;
