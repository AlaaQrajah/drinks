import { useQuery } from '@tanstack/react-query';
import { cocktailDbRepository } from '../../infrastructure/repositories/cocktailDbRepository';

const useIngredients = () =>
  useQuery({
    queryKey: ['ingredients', 'entities'],
    queryFn: () => cocktailDbRepository.getIngredients(),
    staleTime: 1000 * 60 * 60 * 24,
  });

export default useIngredients;
