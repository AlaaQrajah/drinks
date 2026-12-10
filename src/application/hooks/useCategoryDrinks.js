import { useQuery } from '@tanstack/react-query';
import { cocktailDbRepository } from '../../infrastructure/repositories/cocktailDbRepository';

const useCategoryDrinks = (categoryOrType, options = {}) =>
  useQuery({
    queryKey: ['drinks', 'category', categoryOrType],
    queryFn: () => cocktailDbRepository.getByCategory(categoryOrType),
    enabled: Boolean(categoryOrType),
    staleTime: 1000 * 60 * 10,
    ...options,
  });

export default useCategoryDrinks;
