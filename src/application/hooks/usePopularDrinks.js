import { useQuery } from '@tanstack/react-query';
import { cocktailDbRepository } from '../../infrastructure/repositories/cocktailDbRepository';

const usePopularDrinks = () =>
  useQuery({
    queryKey: ['drinks', 'popular'],
    queryFn: () => cocktailDbRepository.getPopular(10),
    staleTime: 1000 * 60 * 30,
  });

export default usePopularDrinks;
