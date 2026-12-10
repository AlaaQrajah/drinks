import { useQuery } from '@tanstack/react-query';
import { cocktailDbRepository } from '../../infrastructure/repositories/cocktailDbRepository';

const EMPTY_OPTIONS = {
  categories: [],
  alcoholics: [],
  glasses: [],
  ingredients: [],
};

const useDrinkOptions = () => {
  const query = useQuery({
    queryKey: ['drinkFilterOptions'],
    queryFn: () => cocktailDbRepository.getFilterOptions(),
    staleTime: 1000 * 60 * 60 * 24,
  });

  return {
    data: query.data || EMPTY_OPTIONS,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  };
};

export default useDrinkOptions;
