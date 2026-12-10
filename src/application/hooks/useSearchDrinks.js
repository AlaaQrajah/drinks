import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { cocktailDbRepository } from '../../infrastructure/repositories/cocktailDbRepository';

const useSearchDrinks = (query) => {
  const trimmed = query?.trim() || '';
  return useQuery({
    queryKey: ['searchDrinks', trimmed],
    queryFn: () => cocktailDbRepository.searchByName(trimmed),
    enabled: Boolean(trimmed),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 5,
  });
};

export default useSearchDrinks;
