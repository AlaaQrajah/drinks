import { useQuery } from '@tanstack/react-query';
import { cocktailDbRepository } from '../../infrastructure/repositories/cocktailDbRepository';

const useDrinkDetails = (id) =>
  useQuery({
    queryKey: ['drink', id],
    queryFn: () => cocktailDbRepository.getById(id),
    enabled: Boolean(id),
    staleTime: 1000 * 60 * 15,
  });

export default useDrinkDetails;
