import apiClient from '../http/apiClient';
import { DRINK_CATEGORY_TYPES } from '../../domain/entities/drink';
import { getRandomItems } from '../../domain/utils/array';
import {
  mapDrinkDto,
  mapIngredientDto,
  mapOptionDto,
} from '../mappers/drinkMapper';

const FILTER_PARAM_BY_TYPE = {
  category: 'c',
  glass: 'g',
  ingredient: 'i',
  alcohol: 'a',
};

const safeDrinks = (res) =>
  Array.isArray(res?.data?.drinks) ? res.data.drinks : [];

export const cocktailDbRepository = {
  async getPopular(limit = 10) {
    const res = await apiClient.get('filter.php?c=Cocktail');
    const drinks = safeDrinks(res).map(mapDrinkDto);
    return getRandomItems(drinks, limit);
  },

  async getLatest(limit = 10) {
    const res = await apiClient.get('search.php?f=a');
    return safeDrinks(res)
      .sort((a, b) => Number(b.idDrink) - Number(a.idDrink))
      .slice(0, limit)
      .map(mapDrinkDto);
  },

  async getNonAlcoholic() {
    const res = await apiClient.get('filter.php?a=Non_Alcoholic');
    return safeDrinks(res).map(mapDrinkDto);
  },

  async getRandom(count = 6) {
    const responses = await Promise.all(
      Array.from({ length: count }, () => apiClient.get('random.php'))
    );
    const seen = new Set();
    const drinks = [];
    for (const res of responses) {
      for (const raw of safeDrinks(res)) {
        if (!seen.has(raw.idDrink)) {
          seen.add(raw.idDrink);
          drinks.push(mapDrinkDto(raw));
        }
      }
    }
    return drinks;
  },

  async getByCategory(categoryOrType) {
    if (!categoryOrType) return [];

    switch (categoryOrType) {
      case DRINK_CATEGORY_TYPES.POPULAR:
        return this.getPopular(12);
      case DRINK_CATEGORY_TYPES.LATEST:
        return this.getLatest(12);
      case DRINK_CATEGORY_TYPES.NON_ALCOHOLIC:
        return this.getNonAlcoholic();
      case DRINK_CATEGORY_TYPES.RANDOM:
        return this.getRandom(8);
      default: {
        const res = await apiClient.get(
          `filter.php?c=${encodeURIComponent(categoryOrType)}`
        );
        return safeDrinks(res).map(mapDrinkDto);
      }
    }
  },

  async getById(id) {
    if (!id) return null;
    const res = await apiClient.get(`lookup.php?i=${encodeURIComponent(id)}`);
    const raw = safeDrinks(res)[0];
    return raw ? mapDrinkDto(raw) : null;
  },

  async searchByName(query) {
    const trimmed = query?.trim();
    if (!trimmed) return [];
    const res = await apiClient.get(
      `search.php?s=${encodeURIComponent(trimmed)}`
    );
    return safeDrinks(res).map(mapDrinkDto);
  },

  async getSimilarDrinks(category, excludeId, limit = 6) {
    if (!category) return [];
    const res = await apiClient.get(
      `filter.php?c=${encodeURIComponent(category)}`
    );
    return safeDrinks(res)
      .map(mapDrinkDto)
      .filter((drink) => drink.id !== String(excludeId))
      .slice(0, limit);
  },

  async getIngredients() {
    const res = await apiClient.get('list.php?i=list');
    return safeDrinks(res)
      .filter((item) => Boolean(item.strIngredient1))
      .map(mapIngredientDto);
  },

  async getFilterOptions() {
    const [catRes, alcRes, glassRes, ingRes] = await Promise.all([
      apiClient.get('list.php?c=list'),
      apiClient.get('list.php?a=list'),
      apiClient.get('list.php?g=list'),
      apiClient.get('list.php?i=list'),
    ]);

    return {
      categories: safeDrinks(catRes).map((d) => mapOptionDto(d, 'strCategory')),
      alcoholics: safeDrinks(alcRes).map((d) =>
        mapOptionDto(d, 'strAlcoholic')
      ),
      glasses: safeDrinks(glassRes).map((d) => mapOptionDto(d, 'strGlass')),
      ingredients: safeDrinks(ingRes).map((d) =>
        mapOptionDto(d, 'strIngredient1')
      ),
    };
  },

  async filterByType(filterType, filterValue) {
    const param = FILTER_PARAM_BY_TYPE[filterType];
    if (!param || !filterValue) return [];
    const res = await apiClient.get(
      `filter.php?${param}=${encodeURIComponent(filterValue)}`
    );
    return safeDrinks(res).map(mapDrinkDto);
  },

  async filterByCriteria({ ingredients = [], category, alcoholic, glass }) {
    const requests = [];

    if (Array.isArray(ingredients) && ingredients.length > 0) {
      for (const ing of ingredients.slice(0, 3)) {
        requests.push(
          apiClient
            .get(`filter.php?i=${encodeURIComponent(ing)}`)
            .then((res) => safeDrinks(res).map(mapDrinkDto))
        );
      }
    }
    if (category) {
      requests.push(
        apiClient
          .get(`filter.php?c=${encodeURIComponent(category)}`)
          .then((res) => safeDrinks(res).map(mapDrinkDto))
      );
    }
    if (alcoholic) {
      requests.push(
        apiClient
          .get(`filter.php?a=${encodeURIComponent(alcoholic)}`)
          .then((res) => safeDrinks(res).map(mapDrinkDto))
      );
    }
    if (glass) {
      requests.push(
        apiClient
          .get(`filter.php?g=${encodeURIComponent(glass)}`)
          .then((res) => safeDrinks(res).map(mapDrinkDto))
      );
    }

    if (requests.length === 0) return [];

    const lists = await Promise.all(requests);
    const nonEmptyLists = lists.filter((list) => list.length > 0);
    if (nonEmptyLists.length === 0) return [];

    // Intersect across all active filter lists; fall back to the first list if strict intersection is empty
    let matched = nonEmptyLists[0];
    for (let i = 1; i < nonEmptyLists.length; i += 1) {
      const idSet = new Set(nonEmptyLists[i].map((d) => d.id));
      const intersection = matched.filter((d) => idSet.has(d.id));
      if (intersection.length > 0) {
        matched = intersection;
      }
    }

    // Hydrate top matched drink with full details so category/alcoholic/glass/instructions are populated
    const topDrink = await this.getById(matched[0].id);
    if (!topDrink) return matched;
    return [topDrink, ...matched.slice(1)];
  },
};
