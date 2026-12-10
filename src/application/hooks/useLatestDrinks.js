import { useQuery } from '@tanstack/react-query';
import { cocktailDbRepository } from '../../infrastructure/repositories/cocktailDbRepository';

const useLatestDrinks = () =>
  useQuery({
    queryKey: ['drinks', 'latest'],
    queryFn: () => cocktailDbRepository.getLatest(10),
    staleTime: 1000 * 60 * 30,
  });

export default useLatestDrinks;
