import { useState, useCallback } from 'react';
import { validateApplicationStep } from '../../domain/validators/applicationValidator';
import { useCriteriaDrinkMutation } from './useFilteredDrinks';

const INITIAL_FORM = {
  name: '',
  surname: '',
  phone: '',
  email: '',
  category: '',
  alcoholic: '',
  glass: '',
  ingredients: [],
};

const useApplicationWizard = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const {
    mutateAsync: fetchRecommendedDrinks,
    isPending: isFetchingDrink,
    data: drinkResult,
    error: fetchError,
    reset: resetFetch,
  } = useCriteriaDrinkMutation();

  const validateCurrentStep = useCallback(() => {
    const stepErrors = validateApplicationStep(step, form);
    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  }, [step, form]);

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

  const handleMultiSelectChange = useCallback((e) => {
    const selected = Array.from(e.target.selectedOptions, (opt) => opt.value);
    setForm((prev) => ({ ...prev, ingredients: selected }));
    setErrors((prev) => {
      if (!prev.ingredients) return prev;
      const next = { ...prev };
      delete next.ingredients;
      return next;
    });
  }, []);

  const toggleIngredient = useCallback((ingredientName) => {
    setForm((prev) => {
      const exists = prev.ingredients.includes(ingredientName);
      const nextIngredients = exists
        ? prev.ingredients.filter((item) => item !== ingredientName)
        : [...prev.ingredients, ingredientName];
      return { ...prev, ingredients: nextIngredients };
    });
    setErrors((prev) => {
      if (!prev.ingredients) return prev;
      const next = { ...prev };
      delete next.ingredients;
      return next;
    });
  }, []);

  const resetForm = useCallback(() => {
    setForm(INITIAL_FORM);
    setErrors({});
    setStep(1);
    resetFetch();
  }, [resetFetch]);

  const handleNext = useCallback(
    async (e) => {
      if (e) e.preventDefault();
      if (!validateCurrentStep()) return;

      if (step === 3) {
        try {
          await fetchRecommendedDrinks({
            ingredients: form.ingredients,
            category: form.category,
            alcoholic: form.alcoholic,
            glass: form.glass,
          });
          setStep(4);
        } catch (err) {
          console.error('Error fetching recommended drinks:', err);
          setStep(4);
        }
      } else {
        setStep((prev) => prev + 1);
      }
    },
    [fetchRecommendedDrinks, form, step, validateCurrentStep]
  );

  const handleBack = useCallback(() => {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
  }, []);

  return {
    step,
    totalSteps: 4,
    form,
    errors,
    handleChange,
    handleMultiSelectChange,
    toggleIngredient,
    handleNext,
    handleBack,
    resetForm,
    isFetchingDrink,
    drinkResult,
    fetchError,
  };
};

export default useApplicationWizard;
