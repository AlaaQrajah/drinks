import { useMutation, useQuery } from '@tanstack/react-query';
import { cocktailDbRepository } from '../../infrastructure/repositories/cocktailDbRepository';

export const useCriteriaDrinkMutation = () =>
  useMutation({
    mutationFn: (criteria) => cocktailDbRepository.filterByCriteria(criteria),
  });

export const useFilteredRecipes = (filterType, filterValue) =>
  useQuery({
    queryKey: ['recipes', 'filter', filterType, filterValue],
    queryFn: () => cocktailDbRepository.filterByType(filterType, filterValue),
    enabled: Boolean(filterType && filterValue),
    staleTime: 1000 * 60 * 10,
  });
