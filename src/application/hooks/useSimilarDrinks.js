import { useQuery } from '@tanstack/react-query';
import { cocktailDbRepository } from '../../infrastructure/repositories/cocktailDbRepository';

const useSimilarDrinks = (category, excludeId) =>
  useQuery({
    queryKey: ['similarDrinks', category, excludeId],
    queryFn: () =>
      cocktailDbRepository.getSimilarDrinks(category, excludeId, 6),
    enabled: Boolean(category && excludeId),
    staleTime: 1000 * 60 * 10,
  });

export default useSimilarDrinks;
